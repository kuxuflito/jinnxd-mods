//! Runs a dumped title stage and its rewrite on the same inputs and prints how far their outputs
//! are apart, and how far two runs of the dumped stage are apart.
//!
//! usage: stage TRANSLATED.spv REWRITTEN.spv [GROUPS_X GROUPS_Y] [SLOT.WORD=VALUE...]
//!
//! The stages read the guest's memory through a table of 1 GiB segments that the constants at
//! index 108 of their driver constants point at, and their parameters from constant buffer 0;
//! they write constant buffer 1, the guest's memory or a storage image. The harness points every
//! segment at one buffer of random halves from -1 to 1, gives each 16-byte slot of constant
//! buffer 0 the guest address of its own 16 MiB region of that buffer (an address, a parameter
//! or a texture handle, as the stage reads it) and 1.0 in its third and fourth words, and binds
//! one texture of random halves from 0 to 1 at index 0. SLOT.WORD=VALUE sets a word of constant
//! buffer 0 instead, for a stage whose parameters those defaults do not fit. Both stages see the
//! same memory; what either writes is compared as halves.

use ash::vk;
use hmma_harness::{Buffer, Gpu};

const SEGMENTS: usize = 1024;
const REGION_BYTES: usize = 16 << 20;
/// Constant buffer 0's slots of 16 bytes that get their own region.
const SLOTS: usize = 16;
const MEMORY_BYTES: usize = (SLOTS + 4) * REGION_BYTES;
const OUTPUT_BYTES: usize = 64 << 20;
const CONSTANT_BUFFER_BYTES: usize = 64 << 10;
/// The driver constants' slot that holds the segment table's address.
const SEGMENT_TABLE_SLOT: usize = 108;
const PUSH_CONSTANT_BYTES: usize = 256;
const POINTERS_OFFSET: usize = 64;
const POINTERS: usize = 24;
const OUTPUT_POINTER: usize = 1;
const TEXTURES: u32 = 1 << 20;
const SAMPLERS: u32 = 4096;
const TEXTURE_SIZE: u32 = 2048;
const IMAGE_WIDTH: u32 = 2560;
const IMAGE_HEIGHT: u32 = 1440;
const FLOAT_ONE_BITS: u32 = 0x3f80_0000;

struct Random(u64);

impl Random {
    fn next(&mut self) -> u32 {
        self.0 ^= self.0 << 13;
        self.0 ^= self.0 >> 7;
        self.0 ^= self.0 << 17;
        (self.0 >> 32) as u32
    }

    /// A half from `low` to `high`, as bits.
    fn half(&mut self, low: f32, high: f32) -> u16 {
        let unit = (self.next() & 0xffff) as f32 / 65536.0;
        half_bits(low + (high - low) * unit)
    }
}

fn half_bits(value: f32) -> u16 {
    let bits = value.to_bits();
    let sign = ((bits >> 16) & 0x8000) as u16;
    let exponent = ((bits >> 23) & 0xff) as i32 - 127 + 15;
    if value == 0.0 || exponent <= 0 {
        return sign;
    }
    sign | ((exponent as u16) << 10) | ((bits >> 13) & 0x3ff) as u16
}

fn half_value(bits: u16) -> f32 {
    let sign = if bits & 0x8000 != 0 { -1.0 } else { 1.0 };
    let exponent = i32::from((bits >> 10) & 0x1f);
    let mantissa = f32::from(bits & 0x3ff);
    match exponent {
        0 => sign * mantissa * 2f32.powi(-24),
        31 if mantissa == 0.0 => sign * f32::INFINITY,
        31 => f32::NAN,
        _ => sign * (1.0 + mantissa / 1024.0) * 2f32.powi(exponent - 15),
    }
}

fn put_u64(bytes: &mut [u8], offset: usize, value: u64) {
    bytes[offset..offset + 8].copy_from_slice(&value.to_le_bytes());
}

fn put_u32(bytes: &mut [u8], offset: usize, value: u32) {
    bytes[offset..offset + 4].copy_from_slice(&value.to_le_bytes());
}

/// How far a run's writes are from the reference run's, over the halves either wrote.
#[derive(Default)]
struct Difference {
    written: u64,
    differing: u64,
    not_finite: u64,
    largest: f32,
    squared: f64,
    peak: f32,
}

impl Difference {
    fn add(&mut self, initial: &[u8], reference: &[u8], candidate: &[u8]) {
        for ((start, r), c) in initial
            .chunks_exact(2)
            .zip(reference.chunks_exact(2))
            .zip(candidate.chunks_exact(2))
        {
            if r == start && c == start {
                continue;
            }
            self.written += 1;
            let r = half_value(u16::from_le_bytes([r[0], r[1]]));
            let c = half_value(u16::from_le_bytes([c[0], c[1]]));
            if !(r.is_finite() && c.is_finite()) {
                self.not_finite += u64::from(r.to_bits() != c.to_bits());
                continue;
            }
            let error = (r - c).abs();
            self.differing += u64::from(error != 0.0);
            self.largest = self.largest.max(error);
            self.squared += f64::from(error) * f64::from(error);
            self.peak = self.peak.max(r.abs());
        }
    }

    fn print(&self, what: &str) {
        let psnr = 10.0
            * (f64::from(self.peak).powi(2) / (self.squared / self.written.max(1) as f64)).log10();
        println!(
            "{what}: {} halves written, {} differ ({:.3}%), largest difference {:.5} of values up to \
             {:.2}, PSNR {psnr:.1} dB, {} differ in NaN or infinity",
            self.written,
            self.differing,
            100.0 * self.differing as f64 / self.written.max(1) as f64,
            self.largest,
            self.peak,
            self.not_finite
        );
    }
}

/// The memory a stage reads and writes, and what a run leaves in it.
struct Scene {
    memory: Buffer,
    output: Buffer,
    image: vk::Image,
    image_readback: Buffer,
    initial_memory: Vec<u8>,
}

struct Outputs {
    memory: Vec<u8>,
    output: Vec<u8>,
    image: Vec<u8>,
}

fn image_range() -> vk::ImageSubresourceRange {
    vk::ImageSubresourceRange::default()
        .aspect_mask(vk::ImageAspectFlags::COLOR)
        .level_count(1)
        .layer_count(1)
}

fn barrier(
    gpu: &Gpu,
    command: vk::CommandBuffer,
    image: vk::Image,
    from: vk::ImageLayout,
    to: vk::ImageLayout,
) {
    let barriers = [vk::ImageMemoryBarrier::default()
        .src_access_mask(vk::AccessFlags::MEMORY_WRITE)
        .dst_access_mask(vk::AccessFlags::MEMORY_READ | vk::AccessFlags::MEMORY_WRITE)
        .old_layout(from)
        .new_layout(to)
        .image(image)
        .subresource_range(image_range())];
    // SAFETY: `command` is recording.
    unsafe {
        gpu.device.cmd_pipeline_barrier(
            command,
            vk::PipelineStageFlags::ALL_COMMANDS,
            vk::PipelineStageFlags::ALL_COMMANDS,
            vk::DependencyFlags::empty(),
            &[],
            &[],
            &barriers,
        );
    }
}

fn image(gpu: &Gpu, width: u32, height: u32, usage: vk::ImageUsageFlags) -> vk::Image {
    // SAFETY: the image lives until the process exits.
    unsafe {
        let image = gpu
            .device
            .create_image(
                &vk::ImageCreateInfo::default()
                    .image_type(vk::ImageType::TYPE_2D)
                    .format(vk::Format::R16G16B16A16_SFLOAT)
                    .extent(vk::Extent3D {
                        width,
                        height,
                        depth: 1,
                    })
                    .mip_levels(1)
                    .array_layers(1)
                    .samples(vk::SampleCountFlags::TYPE_1)
                    .usage(
                        usage
                            | vk::ImageUsageFlags::TRANSFER_DST
                            | vk::ImageUsageFlags::TRANSFER_SRC,
                    ),
                None,
            )
            .unwrap();
        gpu.bind_image(image);
        image
    }
}

fn view(gpu: &Gpu, image: vk::Image) -> vk::ImageView {
    // SAFETY: the view lives until the process exits.
    unsafe {
        gpu.device
            .create_image_view(
                &vk::ImageViewCreateInfo::default()
                    .image(image)
                    .view_type(vk::ImageViewType::TYPE_2D)
                    .format(vk::Format::R16G16B16A16_SFLOAT)
                    .subresource_range(image_range()),
                None,
            )
            .unwrap()
    }
}

fn copy_region(width: u32, height: u32) -> [vk::BufferImageCopy; 1] {
    [vk::BufferImageCopy::default()
        .image_subresource(
            vk::ImageSubresourceLayers::default()
                .aspect_mask(vk::ImageAspectFlags::COLOR)
                .layer_count(1),
        )
        .image_extent(vk::Extent3D {
            width,
            height,
            depth: 1,
        })]
}

/// Descriptor sets 0 to 3 as translated stages declare them: sampled images, samplers, none and
/// one storage image.
fn descriptors(
    gpu: &Gpu,
    texture: vk::ImageView,
    storage: vk::ImageView,
) -> (Vec<vk::DescriptorSetLayout>, Vec<vk::DescriptorSet>) {
    let device = &gpu.device;
    let kinds = [
        Some((vk::DescriptorType::SAMPLED_IMAGE, TEXTURES)),
        Some((vk::DescriptorType::SAMPLER, SAMPLERS)),
        None,
        Some((vk::DescriptorType::STORAGE_IMAGE, 1)),
    ];
    // SAFETY: the layouts, pool and sets live until the process exits.
    unsafe {
        let layouts: Vec<_> = kinds
            .iter()
            .map(|kind| {
                let bindings: Vec<_> = kind
                    .iter()
                    .map(|&(ty, count)| {
                        vk::DescriptorSetLayoutBinding::default()
                            .descriptor_type(ty)
                            .descriptor_count(count)
                            .stage_flags(vk::ShaderStageFlags::COMPUTE)
                    })
                    .collect();
                let flags = vec![
                    vk::DescriptorBindingFlags::PARTIALLY_BOUND
                        | vk::DescriptorBindingFlags::UPDATE_AFTER_BIND;
                    bindings.len()
                ];
                let mut binding_flags =
                    vk::DescriptorSetLayoutBindingFlagsCreateInfo::default().binding_flags(&flags);
                device
                    .create_descriptor_set_layout(
                        &vk::DescriptorSetLayoutCreateInfo::default()
                            .flags(vk::DescriptorSetLayoutCreateFlags::UPDATE_AFTER_BIND_POOL)
                            .bindings(&bindings)
                            .push_next(&mut binding_flags),
                        None,
                    )
                    .unwrap()
            })
            .collect();
        let sizes: Vec<_> = kinds
            .iter()
            .flatten()
            .map(|&(ty, count)| {
                vk::DescriptorPoolSize::default()
                    .ty(ty)
                    .descriptor_count(count)
            })
            .collect();
        let pool = device
            .create_descriptor_pool(
                &vk::DescriptorPoolCreateInfo::default()
                    .flags(vk::DescriptorPoolCreateFlags::UPDATE_AFTER_BIND)
                    .max_sets(layouts.len() as u32)
                    .pool_sizes(&sizes),
                None,
            )
            .unwrap();
        let sets = device
            .allocate_descriptor_sets(
                &vk::DescriptorSetAllocateInfo::default()
                    .descriptor_pool(pool)
                    .set_layouts(&layouts),
            )
            .unwrap();
        let sampler = device
            .create_sampler(
                &vk::SamplerCreateInfo::default()
                    .address_mode_u(vk::SamplerAddressMode::CLAMP_TO_EDGE)
                    .address_mode_v(vk::SamplerAddressMode::CLAMP_TO_EDGE),
                None,
            )
            .unwrap();
        let textures = [vk::DescriptorImageInfo::default()
            .image_view(texture)
            .image_layout(vk::ImageLayout::SHADER_READ_ONLY_OPTIMAL)];
        let samplers = vec![vk::DescriptorImageInfo::default().sampler(sampler); SAMPLERS as usize];
        let storages = [vk::DescriptorImageInfo::default()
            .image_view(storage)
            .image_layout(vk::ImageLayout::GENERAL)];
        device.update_descriptor_sets(
            &[
                vk::WriteDescriptorSet::default()
                    .dst_set(sets[0])
                    .descriptor_type(vk::DescriptorType::SAMPLED_IMAGE)
                    .image_info(&textures),
                vk::WriteDescriptorSet::default()
                    .dst_set(sets[1])
                    .descriptor_type(vk::DescriptorType::SAMPLER)
                    .image_info(&samplers),
                vk::WriteDescriptorSet::default()
                    .dst_set(sets[3])
                    .descriptor_type(vk::DescriptorType::STORAGE_IMAGE)
                    .image_info(&storages),
            ],
            &[],
        );
        (layouts, sets)
    }
}

fn main() {
    let arguments: Vec<String> = std::env::args().collect();
    let help = "usage: stage TRANSLATED.spv REWRITTEN.spv [GROUPS_X GROUPS_Y] [SLOT.WORD=VALUE...]";
    assert!(arguments.len() >= 3, "{help}");
    let (settings, counts): (Vec<&String>, Vec<&String>) =
        arguments[3..].iter().partition(|a| a.contains('='));
    let groups = match counts.as_slice() {
        [] => (8, 4),
        [x, y] => (x.parse().expect(help), y.parse().expect(help)),
        _ => panic!("{help}"),
    };
    let gpu = Gpu::open();
    let device = &gpu.device;
    let usage = vk::BufferUsageFlags::STORAGE_BUFFER;
    let mut random = Random(0x9e37_79b9_7f4a_7c15);

    let mut memory = gpu.buffer(MEMORY_BYTES, usage);
    for pair in memory.bytes_mut().chunks_exact_mut(2) {
        pair.copy_from_slice(&random.half(-1.0, 1.0).to_le_bytes());
    }
    let mut segments = gpu.buffer(SEGMENTS * 16, usage);
    for segment in 0..SEGMENTS {
        put_u64(segments.bytes_mut(), segment * 16, memory.address);
    }
    let mut driver = gpu.buffer(4096, usage);
    put_u64(
        driver.bytes_mut(),
        SEGMENT_TABLE_SLOT * 16,
        segments.address,
    );
    let mut constants = gpu.buffer(CONSTANT_BUFFER_BYTES, usage);
    for slot in 0..SLOTS {
        let bytes = constants.bytes_mut();
        put_u32(bytes, slot * 16, ((slot + 2) * REGION_BYTES) as u32);
        put_u32(bytes, slot * 16 + 8, FLOAT_ONE_BITS);
        put_u32(bytes, slot * 16 + 12, FLOAT_ONE_BITS);
    }
    for setting in settings {
        let (place, value) = setting.split_once('=').expect(help);
        let (slot, word) = place.split_once('.').expect(help);
        let offset =
            slot.parse::<usize>().expect(help) * 16 + word.parse::<usize>().expect(help) * 4;
        let value = value.parse::<u32>().expect(help);
        put_u32(constants.bytes_mut(), offset, value);
    }
    let output = gpu.buffer(OUTPUT_BYTES, usage);
    let mut push = vec![0u8; PUSH_CONSTANT_BYTES];
    put_u64(&mut push, 0, driver.address);
    for pointer in 0..POINTERS {
        let address = if pointer == OUTPUT_POINTER {
            output.address
        } else {
            constants.address
        };
        put_u64(&mut push, POINTERS_OFFSET + pointer * 8, address);
    }

    let texture = image(
        &gpu,
        TEXTURE_SIZE,
        TEXTURE_SIZE,
        vk::ImageUsageFlags::SAMPLED,
    );
    let mut texels = gpu.buffer((TEXTURE_SIZE * TEXTURE_SIZE * 8) as usize, usage);
    for pair in texels.bytes_mut().chunks_exact_mut(2) {
        pair.copy_from_slice(&random.half(0.0, 1.0).to_le_bytes());
    }
    let storage = image(
        &gpu,
        IMAGE_WIDTH,
        IMAGE_HEIGHT,
        vk::ImageUsageFlags::STORAGE,
    );
    let image_readback = gpu.buffer((IMAGE_WIDTH * IMAGE_HEIGHT * 8) as usize, usage);
    gpu.run(|command| {
        barrier(
            &gpu,
            command,
            texture,
            vk::ImageLayout::UNDEFINED,
            vk::ImageLayout::TRANSFER_DST_OPTIMAL,
        );
        // SAFETY: `command` is recording; the buffer and image hold the copied extent.
        unsafe {
            device.cmd_copy_buffer_to_image(
                command,
                texels.buffer,
                texture,
                vk::ImageLayout::TRANSFER_DST_OPTIMAL,
                &copy_region(TEXTURE_SIZE, TEXTURE_SIZE),
            );
        }
        barrier(
            &gpu,
            command,
            texture,
            vk::ImageLayout::TRANSFER_DST_OPTIMAL,
            vk::ImageLayout::SHADER_READ_ONLY_OPTIMAL,
        );
        barrier(
            &gpu,
            command,
            storage,
            vk::ImageLayout::UNDEFINED,
            vk::ImageLayout::GENERAL,
        );
    });
    let (layouts, sets) = descriptors(&gpu, view(&gpu, texture), view(&gpu, storage));
    let ranges = [vk::PushConstantRange::default()
        .stage_flags(vk::ShaderStageFlags::COMPUTE)
        .size(PUSH_CONSTANT_BYTES as u32)];
    // SAFETY: the layout lives until the process exits.
    let layout = unsafe {
        device
            .create_pipeline_layout(
                &vk::PipelineLayoutCreateInfo::default()
                    .set_layouts(&layouts)
                    .push_constant_ranges(&ranges),
                None,
            )
            .unwrap()
    };
    let initial_memory = memory.bytes().to_vec();
    let mut scene = Scene {
        memory,
        output,
        image: storage,
        image_readback,
        initial_memory,
    };
    let translated = hmma_harness::module(&arguments[1]);
    let rewritten = hmma_harness::module(&arguments[2]);
    let mut run = |code: &[u8]| -> Outputs {
        let pipeline = gpu.pipeline(code, layout);
        scene
            .memory
            .bytes_mut()
            .copy_from_slice(&scene.initial_memory);
        scene.output.bytes_mut().fill(0);
        gpu.run(|command| {
            // SAFETY: `command` is recording; every bound object outlives the run.
            unsafe {
                device.cmd_clear_color_image(
                    command,
                    scene.image,
                    vk::ImageLayout::GENERAL,
                    &vk::ClearColorValue::default(),
                    &[image_range()],
                );
                barrier(
                    &gpu,
                    command,
                    scene.image,
                    vk::ImageLayout::GENERAL,
                    vk::ImageLayout::GENERAL,
                );
                device.cmd_bind_pipeline(command, vk::PipelineBindPoint::COMPUTE, pipeline);
                device.cmd_bind_descriptor_sets(
                    command,
                    vk::PipelineBindPoint::COMPUTE,
                    layout,
                    0,
                    &sets,
                    &[],
                );
                device.cmd_push_constants(command, layout, vk::ShaderStageFlags::COMPUTE, 0, &push);
                device.cmd_dispatch(command, groups.0, groups.1, 1);
                barrier(
                    &gpu,
                    command,
                    scene.image,
                    vk::ImageLayout::GENERAL,
                    vk::ImageLayout::GENERAL,
                );
                device.cmd_copy_image_to_buffer(
                    command,
                    scene.image,
                    vk::ImageLayout::GENERAL,
                    scene.image_readback.buffer,
                    &copy_region(IMAGE_WIDTH, IMAGE_HEIGHT),
                );
            }
        });
        Outputs {
            memory: scene.memory.bytes().to_vec(),
            output: scene.output.bytes().to_vec(),
            image: scene.image_readback.bytes().to_vec(),
        }
    };
    let reference = run(&translated);
    let again = run(&translated);
    let candidate = run(&rewritten);
    let zero_output = vec![0u8; OUTPUT_BYTES];
    let zero_image = vec![0u8; (IMAGE_WIDTH * IMAGE_HEIGHT * 8) as usize];
    for (what, other) in [("translation run again", &again), ("rewrite", &candidate)] {
        let mut difference = Difference::default();
        difference.add(&scene.initial_memory, &reference.memory, &other.memory);
        difference.add(&zero_output, &reference.output, &other.output);
        difference.add(&zero_image, &reference.image, &other.image);
        difference.print(what);
    }
}
