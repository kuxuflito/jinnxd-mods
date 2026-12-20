//! Runs the stage make_test.py builds: chains of the title network's lengths through the
//! translation's HMMA helper and on cooperative matrices, and prints how far the results are
//! apart.
//!
//! usage: hmma-harness TEST.spv

use ash::vk;

const GROUPS: u32 = 1024;
const LANES_PER_GROUP: usize = 128;
/// The chain lengths of the title network's stages.
const CHAIN_LENGTHS: [u32; 9] = [1, 2, 3, 4, 5, 8, 9, 18, 36];
/// largest, squared, largest value, differing, compared.
const LANE_WORDS: usize = 5;

fn main() {
    let path = std::env::args()
        .nth(1)
        .expect("usage: hmma-harness TEST.spv");
    let gpu = hmma_harness::Gpu::open();
    let lanes = GROUPS as usize * LANES_PER_GROUP;
    let buffer = gpu.buffer(lanes * LANE_WORDS * 4, vk::BufferUsageFlags::STORAGE_BUFFER);
    // SAFETY: plain Vulkan setup and one dispatch per chain length; every object lives until the
    // process exits.
    unsafe {
        let device = &gpu.device;
        let bindings = [vk::DescriptorSetLayoutBinding::default()
            .binding(0)
            .descriptor_type(vk::DescriptorType::STORAGE_BUFFER)
            .descriptor_count(1)
            .stage_flags(vk::ShaderStageFlags::COMPUTE)];
        let set_layout = device
            .create_descriptor_set_layout(
                &vk::DescriptorSetLayoutCreateInfo::default().bindings(&bindings),
                None,
            )
            .unwrap();
        let pool_sizes = [vk::DescriptorPoolSize::default()
            .ty(vk::DescriptorType::STORAGE_BUFFER)
            .descriptor_count(1)];
        let descriptor_pool = device
            .create_descriptor_pool(
                &vk::DescriptorPoolCreateInfo::default()
                    .max_sets(1)
                    .pool_sizes(&pool_sizes),
                None,
            )
            .unwrap();
        let set_layouts = [set_layout];
        let set = device
            .allocate_descriptor_sets(
                &vk::DescriptorSetAllocateInfo::default()
                    .descriptor_pool(descriptor_pool)
                    .set_layouts(&set_layouts),
            )
            .unwrap()[0];
        let infos = [vk::DescriptorBufferInfo::default()
            .buffer(buffer.buffer)
            .range(vk::WHOLE_SIZE)];
        device.update_descriptor_sets(
            &[vk::WriteDescriptorSet::default()
                .dst_set(set)
                .descriptor_type(vk::DescriptorType::STORAGE_BUFFER)
                .buffer_info(&infos)],
            &[],
        );
        let ranges = [vk::PushConstantRange::default()
            .stage_flags(vk::ShaderStageFlags::COMPUTE)
            .size(8)];
        let layout = device
            .create_pipeline_layout(
                &vk::PipelineLayoutCreateInfo::default()
                    .set_layouts(&set_layouts)
                    .push_constant_ranges(&ranges),
                None,
            )
            .unwrap();
        let pipeline = gpu.pipeline(&hmma_harness::module(&path), layout);

        for chain_length in CHAIN_LENGTHS {
            gpu.run(|command| {
                device.cmd_bind_pipeline(command, vk::PipelineBindPoint::COMPUTE, pipeline);
                device.cmd_bind_descriptor_sets(
                    command,
                    vk::PipelineBindPoint::COMPUTE,
                    layout,
                    0,
                    &[set],
                    &[],
                );
                let parameters: Vec<u8> = [1u32, chain_length]
                    .iter()
                    .flat_map(|word| word.to_le_bytes())
                    .collect();
                device.cmd_push_constants(
                    command,
                    layout,
                    vk::ShaderStageFlags::COMPUTE,
                    0,
                    &parameters,
                );
                device.cmd_dispatch(command, GROUPS, 1, 1);
            });
            let results: Vec<u32> = buffer
                .bytes()
                .chunks_exact(4)
                .map(|chunk| u32::from_le_bytes(chunk.try_into().unwrap()))
                .collect();
            let (mut largest, mut squared, mut peak) = (0f32, 0f64, 0f32);
            let (mut differing, mut compared) = (0u64, 0u64);
            for lane in results.chunks_exact(LANE_WORDS) {
                largest = largest.max(f32::from_bits(lane[0]));
                squared += f64::from(f32::from_bits(lane[1]));
                peak = peak.max(f32::from_bits(lane[2]));
                differing += u64::from(lane[3]);
                compared += u64::from(lane[4]);
            }
            let mean_squared = squared / compared as f64;
            let psnr = 10.0 * (f64::from(peak).powi(2) / mean_squared).log10();
            println!(
                "chain of {chain_length:2}: {compared} results, {:.2}% differ, largest difference \
                 {largest:.5} of values up to {peak:.1}, PSNR {psnr:.1} dB",
                100.0 * differing as f64 / compared as f64
            );
        }
    }
}
