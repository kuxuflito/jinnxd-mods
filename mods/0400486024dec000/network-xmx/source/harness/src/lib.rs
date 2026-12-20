//! The Vulkan device, memory and compute pipelines the harness's two programs share.

use ash::vk;
use std::ffi::CStr;

/// The translation's warps are subgroups of 32 lanes.
const SUBGROUP_SIZE: u32 = 32;

pub struct Gpu {
    /// Keeps the Vulkan library loaded.
    _entry: ash::Entry,
    pub instance: ash::Instance,
    pub physical: vk::PhysicalDevice,
    pub device: ash::Device,
    pub queue: vk::Queue,
    command_pool: vk::CommandPool,
    memory_properties: vk::PhysicalDeviceMemoryProperties,
}

/// A host-visible buffer, mapped for the whole run.
pub struct Buffer {
    pub buffer: vk::Buffer,
    pub address: u64,
    pub size: usize,
    mapped: *mut u8,
}

impl Buffer {
    pub fn bytes(&self) -> &[u8] {
        // SAFETY: `mapped` points at `size` bytes of coherent memory mapped until the process
        // exits; the harness reads it only while the queue is idle.
        unsafe { std::slice::from_raw_parts(self.mapped, self.size) }
    }

    pub fn bytes_mut(&mut self) -> &mut [u8] {
        // SAFETY: as in `bytes`, and `&mut self` keeps the slice the only one.
        unsafe { std::slice::from_raw_parts_mut(self.mapped, self.size) }
    }
}

impl Gpu {
    /// The first device, with the features translated stages and their rewrites use.
    pub fn open() -> Gpu {
        // SAFETY: plain Vulkan setup; every object lives until the process exits.
        unsafe {
            let entry = ash::Entry::load().expect("load Vulkan");
            let application = vk::ApplicationInfo::default().api_version(vk::API_VERSION_1_3);
            let instance = entry
                .create_instance(
                    &vk::InstanceCreateInfo::default().application_info(&application),
                    None,
                )
                .unwrap();
            let physical = instance.enumerate_physical_devices().unwrap()[0];
            let properties = instance.get_physical_device_properties(physical);
            println!(
                "device: {}",
                CStr::from_ptr(properties.device_name.as_ptr()).to_string_lossy()
            );
            let family = instance
                .get_physical_device_queue_family_properties(physical)
                .iter()
                .position(|family| family.queue_flags.contains(vk::QueueFlags::COMPUTE))
                .unwrap() as u32;
            let mut matrix =
                vk::PhysicalDeviceCooperativeMatrixFeaturesKHR::default().cooperative_matrix(true);
            let mut features12 = vk::PhysicalDeviceVulkan12Features::default()
                .shader_float16(true)
                .vulkan_memory_model(true)
                .vulkan_memory_model_device_scope(true)
                .buffer_device_address(true)
                .descriptor_indexing(true)
                .shader_sampled_image_array_non_uniform_indexing(true)
                .shader_storage_image_array_non_uniform_indexing(true)
                .descriptor_binding_partially_bound(true)
                .descriptor_binding_sampled_image_update_after_bind(true)
                .descriptor_binding_storage_image_update_after_bind(true)
                .runtime_descriptor_array(true);
            let mut features13 = vk::PhysicalDeviceVulkan13Features::default()
                .subgroup_size_control(true)
                .compute_full_subgroups(true)
                .robust_image_access(true);
            let features = vk::PhysicalDeviceFeatures::default()
                .shader_int64(true)
                .shader_storage_image_write_without_format(true);
            let priorities = [1.0];
            let queues = [vk::DeviceQueueCreateInfo::default()
                .queue_family_index(family)
                .queue_priorities(&priorities)];
            let extensions = [ash::khr::cooperative_matrix::NAME.as_ptr()];
            let device = instance
                .create_device(
                    physical,
                    &vk::DeviceCreateInfo::default()
                        .queue_create_infos(&queues)
                        .enabled_extension_names(&extensions)
                        .enabled_features(&features)
                        .push_next(&mut matrix)
                        .push_next(&mut features12)
                        .push_next(&mut features13),
                    None,
                )
                .unwrap();
            let queue = device.get_device_queue(family, 0);
            let command_pool = device
                .create_command_pool(
                    &vk::CommandPoolCreateInfo::default().queue_family_index(family),
                    None,
                )
                .unwrap();
            let memory_properties = instance.get_physical_device_memory_properties(physical);
            Gpu {
                _entry: entry,
                instance,
                physical,
                device,
                queue,
                command_pool,
                memory_properties,
            }
        }
    }

    fn memory_type(&self, bits: u32, wanted: vk::MemoryPropertyFlags) -> u32 {
        (0..self.memory_properties.memory_type_count)
            .find(|&index| {
                bits & (1 << index) != 0
                    && self.memory_properties.memory_types[index as usize]
                        .property_flags
                        .contains(wanted)
            })
            .unwrap()
    }

    /// A zeroed host-visible buffer of `size` bytes with a device address.
    pub fn buffer(&self, size: usize, usage: vk::BufferUsageFlags) -> Buffer {
        // SAFETY: the buffer and its memory live until the process exits.
        unsafe {
            let buffer = self
                .device
                .create_buffer(
                    &vk::BufferCreateInfo::default().size(size as u64).usage(
                        usage
                            | vk::BufferUsageFlags::SHADER_DEVICE_ADDRESS
                            | vk::BufferUsageFlags::TRANSFER_SRC
                            | vk::BufferUsageFlags::TRANSFER_DST,
                    ),
                    None,
                )
                .unwrap();
            let requirements = self.device.get_buffer_memory_requirements(buffer);
            let wanted =
                vk::MemoryPropertyFlags::HOST_VISIBLE | vk::MemoryPropertyFlags::HOST_COHERENT;
            let mut flags = vk::MemoryAllocateFlagsInfo::default()
                .flags(vk::MemoryAllocateFlags::DEVICE_ADDRESS);
            let memory = self
                .device
                .allocate_memory(
                    &vk::MemoryAllocateInfo::default()
                        .allocation_size(requirements.size)
                        .memory_type_index(self.memory_type(requirements.memory_type_bits, wanted))
                        .push_next(&mut flags),
                    None,
                )
                .unwrap();
            self.device.bind_buffer_memory(buffer, memory, 0).unwrap();
            let mapped = self
                .device
                .map_memory(memory, 0, size as u64, vk::MemoryMapFlags::empty())
                .unwrap() as *mut u8;
            std::ptr::write_bytes(mapped, 0, size);
            let address = self
                .device
                .get_buffer_device_address(&vk::BufferDeviceAddressInfo::default().buffer(buffer));
            Buffer {
                buffer,
                address,
                size,
                mapped,
            }
        }
    }

    /// Device-local memory bound to `image`.
    pub fn bind_image(&self, image: vk::Image) {
        // SAFETY: the memory lives until the process exits.
        unsafe {
            let requirements = self.device.get_image_memory_requirements(image);
            let memory = self
                .device
                .allocate_memory(
                    &vk::MemoryAllocateInfo::default()
                        .allocation_size(requirements.size)
                        .memory_type_index(self.memory_type(
                            requirements.memory_type_bits,
                            vk::MemoryPropertyFlags::DEVICE_LOCAL,
                        )),
                    None,
                )
                .unwrap();
            self.device.bind_image_memory(image, memory, 0).unwrap();
        }
    }

    /// A compute pipeline for SPIR-V `code` that runs in 32-lane subgroups.
    pub fn pipeline(&self, code: &[u8], layout: vk::PipelineLayout) -> vk::Pipeline {
        let words: Vec<u32> = code
            .chunks_exact(4)
            .map(|chunk| u32::from_le_bytes(chunk.try_into().unwrap()))
            .collect();
        // SAFETY: the module and pipeline live until the process exits.
        unsafe {
            let module = self
                .device
                .create_shader_module(&vk::ShaderModuleCreateInfo::default().code(&words), None)
                .unwrap();
            let mut subgroup = vk::PipelineShaderStageRequiredSubgroupSizeCreateInfo::default()
                .required_subgroup_size(SUBGROUP_SIZE);
            let stage = vk::PipelineShaderStageCreateInfo::default()
                .stage(vk::ShaderStageFlags::COMPUTE)
                .module(module)
                .name(c"main")
                .flags(vk::PipelineShaderStageCreateFlags::REQUIRE_FULL_SUBGROUPS)
                .push_next(&mut subgroup);
            self.device
                .create_compute_pipelines(
                    vk::PipelineCache::null(),
                    &[vk::ComputePipelineCreateInfo::default()
                        .stage(stage)
                        .layout(layout)],
                    None,
                )
                .unwrap()[0]
        }
    }

    /// Records commands with `record` and runs them to the end.
    pub fn run(&self, record: impl FnOnce(vk::CommandBuffer)) {
        // SAFETY: the command buffer is used once and freed after the queue is idle.
        unsafe {
            let command = self
                .device
                .allocate_command_buffers(
                    &vk::CommandBufferAllocateInfo::default()
                        .command_pool(self.command_pool)
                        .command_buffer_count(1),
                )
                .unwrap()[0];
            self.device
                .begin_command_buffer(command, &vk::CommandBufferBeginInfo::default())
                .unwrap();
            record(command);
            self.device.end_command_buffer(command).unwrap();
            let commands = [command];
            self.device
                .queue_submit(
                    self.queue,
                    &[vk::SubmitInfo::default().command_buffers(&commands)],
                    vk::Fence::null(),
                )
                .unwrap();
            self.device.queue_wait_idle(self.queue).unwrap();
            self.device
                .free_command_buffers(self.command_pool, &commands);
        }
    }
}

/// Reads a SPIR-V module.
pub fn module(path: &str) -> Vec<u8> {
    std::fs::read(path).unwrap_or_else(|error| panic!("read {path}: {error}"))
}
