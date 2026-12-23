# How the rewrites are made

## Sources

- `glsl/NAME.frag` and `glsl/NAME.mesh` are `tools/rewrite.py` applied to the
  spirv-cross GLSL (`spirv-cross --vulkan-semantics`) of jinnxd's translation
  of the stage, shader interface 1, dumped on the laptop (RX 6800M) in
  December 2026. Declarations and execution modes stay as the translation has
  them; only `main` changes, plus the float controls and
  terminate-invocation extension the translation already has in SPIR-V.
- The way through GLSL drops two kinds of marks. glslc does not write
  `NoContraction` for a `precise` `fma`, so `build.py` puts it back in the mesh
  modules. `Volatile` on guest reads and writes stays dropped. No stage waits
  in a loop for a value to change, so a read done later, or once for two, gives
  a value the translation could have read too. Each write goes to its own word
  of a record the stage reserved with an atomic add. Drivers are not expected
  to repeat a read.
- `stages.toml` lists the stages with their stage hashes, in order of
  expected saving. The stages were chosen from GPU captures of the
  OneXPlayer Apex Air (Arc B390, Mesa ANV), docked at 1080p in Hyrule Field
  and Kokiri Forest, and found in the new dumps by their code.

## What the rewriter changes

The passes are listed at the top of `tools/rewrite.py`. Each keeps the result
within float rounding.

Fragment stages:

1. **Implicit-LOD samples.** The translation samples with `textureGrad` and
   the coarse derivatives of the coordinate. ANV computes the level of detail
   of a gradient sample of an array, cube or 3D texture in the shader and
   samples with an explicit level (`sample_l`); a 2D one is a `sample_d`. With
   `texture` the sampler takes the same per-quad differences itself.
2. **The sun out of the light loop.** The clustered light loop's first
   iteration lights with the sun; it runs before the loop, so the compiler
   specialises both the sun's iteration and the loop of local lights.
3. `(a * w) * (1 / w)` with `w = gl_FragCoord.w` becomes `a`, and no value is
   `precise`, so multiplies and adds contract into `fma`.

Mesh stages: the grass stages read guest memory early, as the guest compiler
issued the reads, and hold about 60 returned vectors through the whole stage,
which spills. Each read moves down to the first statement that uses its value,
past no store to guest memory, atomic or barrier, so the stage's own writes
cannot change what it returns. Every operation stays exact, `fma` included: the
positions must match the game's other passes, and version 0.1.0, whose `fma`s
were not marked, drew single grass blades white for one frame on the Apex Air
(Mesa ANV). The night view of Hyrule Field's tall grass, standing still, showed
white blades in 349 of 773 recorded frames with only the grass stages of 0.1.0,
in none with the marks put back, and in none without the mod.

## Measured on the Intel compiler

Statistics of Mesa's Intel compiler (`INTEL_DEBUG=fs,mesh`, Panther Lake
target, no-op DRM shim) for the translation and the rewrite: fragment stages at
SIMD16, mesh stages at SIMD32, the width the driver uses for them. Cycles are
the compiler's static estimate; it weights a loop body ten times, so the
clustered stages, whose rewrite has a copy of the loop body for the sun, read
higher there although a pixel runs fewer instructions.

| Stage | Apex Air ms (scene) | Instructions | Sends | Spills | Registers | Samples before → after |
|---|---|---|---|---|---|---|
| lit-clustered-fd999698 | 1.27 (Hyrule Field) | 2841 → 2478 | 76 → 72 | 0 | 160 | 5 `sample_d`, 6 `sample_l` → 9 `sample`, 2 `sample_l` |
| lit-clustered-98403c48 | 0.54 (Kokiri Forest) | 2637 → 2443 | 75 → 71 | 0 | 128 | 5 `sample_d`, 6 `sample_l` → 9 `sample`, 2 `sample_l` |
| lit-clustered-e4eb3229 | 1.02 (Hyrule Field) | 2630 → 2404 | 71 → 69 | 0 | 128 | 5 `sample_d`, 4 `sample_l` → 7 `sample`, 2 `sample_l` |
| lit-clustered-a7ebf3e6 | 0.69 (Kokiri Forest) | 3211 → 2776 | 91 → 87 | 0 | 160 | 5 `sample_d`, 6 `sample_l` → 7 `sample`, 2 `sample_d`, 2 `sample_l` |
| grass-62dbb07b | 0.66–0.72 with its fragment stage (Hyrule Field) | 5379 → 4260 | 251 | 122 → 60 | 256 | – |
| grass-tasked-7aaf9611 | 1.05–1.08 with its task and fragment stages (Hyrule Field) | 5278 → 4424 | 269 | 120 → 43 | 256 | – |
| grass-567b3e7c | 0.42–0.45 with its fragment stage (Hyrule Field) | 5428 → 4409 | 258 | 112 → 57 | 256 | – |
| fog-2ffe4354 | 0.30 (both) | 1135 → 703 | 30 → 25 | 0 | 64 | 8 `sample_d`, 7 `sample_l` → 13 `sample`, 2 `sample_d` |
| terrain-clustered-f28a7f93 | 0.51 (Hyrule Field) | 4753 → 4538 | 107 → 105 | 0 | 160 | 8 `sample_d`, 11 `sample_l` → 8 `sample`, 3 `sample_d`, 8 `sample_l` |
| lit-1e825988 | 0.31 (Hyrule Field) | 1662 → 1379 | 65 → 62 | 0 | 96 | 5 `sample_d`, 5 `sample_l` → 6 `sample`, 2 `sample_d`, 2 `sample_l` |
| lit-clustered-e52019fe | 0.33 (Kokiri Forest) | 3181 → 2851 | 91 → 87 | 0 | 160 | 5 `sample_d`, 6 `sample_l` → 7 `sample`, 2 `sample_d`, 2 `sample_l` |
| shadow-mask-064e8d15 | 0.49 (Kokiri Forest) | 1109 → 958 | 40 → 39 | 0 | 64 → 96 | 3 `sample_d` → 3 `sample` |
| shadow-mask-d321936a | 0.35 (Hyrule Field) | 835 → 719 | 27 → 26 | 0 | 64 → 96 | 3 `sample_d` → 2 `sample`, 1 `sample_d` |
| terrain-clustered-0f2745f6 | 0.26 (Hyrule Field) | 3859 → 3621 | 102 → 100 | 0 | 160 → 128 | 7 `sample_d`, 9 `sample_l` → 4 `sample`, 4 `sample_d`, 8 `sample_l` |

The mesh rows are version 0.1.0's, whose `fma`s were not exact. Their cycles
fall by 20–29% (53294 → 37885, 51686 → 37676, 49291 → 39386); their spill reads
and writes are what the sends do not show. A register count of 96 still runs 10
threads per EU at SIMD16, as 64 does.

A frame-time measurement on the Apex Air decides the saving. The fragment
rewrites' estimate from the earlier translation was 0.6–1.0 ms of the 17.5 ms
GPU frame in Hyrule Field and 0.4–0.7 ms of 15.4 ms in Kokiri Forest; the
grass stages come on top in Hyrule Field.

## Where a rewrite can differ

- A sample in a branch some lanes of a quad skip, or after a discard that ended
  some of them, takes differences with lanes that did not compute the
  coordinate. That is undefined in the translation as in the rewrite; a sample
  after a discard whose derivatives were taken before it keeps them.
- With an anisotropic sampler, ANV ignores the anisotropy of a gradient sample
  of an array, cube or 3D texture it turned into an explicit-level sample; the
  implicit-LOD sample filters anisotropically, as other drivers already do for
  the translation.
- Contracted `fma` and the folded `w` change the last bits of a fragment
  stage's results.

## Rebuilding

When jinnxd's shader interface changes:

1. Dump the stages: run the game with `Debug` logging and
   `graphics.shader_dump_directory` (jinnxd's `docs/shader-interface.md`),
   without a shader cache, so every stage is translated. Each translated stage
   logs `<kind> stage <stage hash>: translated module <module hash>`.
2. Find each stage's new dump by its code, convert it with
   `spirv-cross --vulkan-semantics`, store it as `DIR/NAME.frag` or
   `DIR/NAME.mesh` and set the stage's `hash` in `stages.toml`.
3. `python3 build.py rewrite DIR`, then `python3 build.py`. The rewriter matches
   the code shapes of the December dumps, such as the light loop's counter; a
   pass whose shape a new dump lacks stops with an assertion and is adapted to
   the new code.
