# How the rewrites are made

## Sources

- `glsl/NAME.frag` is `tools/rewrite.py` applied to the spirv-cross GLSL
  (`spirv-cross --vulkan-semantics`) of jinnxd's translation of the stage,
  shader interface 1, dumped on the laptop (RX 6800M) in December 2026.
  Declarations and execution modes stay as the translation has them; only `main`
  changes, plus the float controls and terminate-invocation extension the
  translation already has in SPIR-V.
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

## The grass and leaf stages

`glsl/grass-*.mesh` and `glsl/leaves-*.mesh` are written by hand from the
translations and share `glsl/plants.glsl`. A lane of these stages grows one
blade (half a blade in `grass-567b3e7c`) or one leaf and lights it with the
eight light probes around it.

- **Light probes.** The translation reads all 56 coefficient vectors before it
  uses them, which spills, and looks up the memory segment of each read. The
  rewrite sums the coefficients probe by probe, in the translation's order, and
  looks the probes up once. A plant whose probes run into another 1 GiB segment
  takes a slower path that looks up each probe. The loop of that path is
  unrolled: a loop would index the probes in registers, which costs a leaf 32
  of them.
- **Other records.** The blade or leaf, the probe grid and the ambient light are
  looked up once each, not once per value.
- **Triangles.** Lane numbers give the vertices and triangles directly. The
  translation passes them through workgroup memory behind two barriers, counts
  lanes with chains of shuffles in `grass-tasked-7aaf9611`, and emits the
  largest count with the unused triangles culled; the rewrite emits the count.
- **Wind records.** The twelve words of a grass stage's record are three stores.
- **Leaves.** Only the flags of a leaf are read before the leaves are counted.
  The rest of its record, its outline and its shape's entry are read as whole
  vectors where they are used, and the statements are ordered corner by corner,
  so fewer values are live at once.

Every operation stays exact, `fma` included: the positions must match the
game's other passes, and version 0.1.0, whose `fma`s were not marked, drew
single grass blades white for one frame on the Apex Air (Mesa ANV). The night
view of Hyrule Field's tall grass, standing still, showed white blades in 349 of
773 recorded frames with only the grass stages of 0.1.0, in none with the marks
put back, and in none without the mod.

The rewrites were compared with the 0.1.1 stages as compute shaders on the
RX 6800M: over 300 random guest memories per stage, with segment borders inside
each kind of record, every vertex, triangle and wind record had the same bits.
The leaf stages were compared with the translations in the same way over 600
memories each.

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
| grass-62dbb07b | 0.66–0.72 with its fragment stage (Hyrule Field) | 5379 → 1793 | 251 → 157 | 122 → 0 | 256 | – |
| grass-tasked-7aaf9611 | 1.05–1.08 with its task and fragment stages (Hyrule Field) | 5278 → 1936 | 269 → 184 | 120 → 0 | 256 → 192 | – |
| grass-567b3e7c | 0.42–0.45 with its fragment stage (Hyrule Field) | 5428 → 1972 | 258 → 162 | 112 → 0 | 256 → 192 | – |
| leaves-77ba6c72 | 0.68–0.72 with its fragment stage (Kokiri Forest) | 4842 → 1961 | 279 → 171 | 11 → 0 | 256 → 160 | – |
| leaves-e1794d38 | – | 4841 → 1960 | 279 → 171 | 11 → 0 | 256 → 160 | – |
| fog-2ffe4354 | 0.30 (both) | 1135 → 703 | 30 → 25 | 0 | 64 | 8 `sample_d`, 7 `sample_l` → 13 `sample`, 2 `sample_d` |
| terrain-clustered-f28a7f93 | 0.51 (Hyrule Field) | 4753 → 4538 | 107 → 105 | 0 | 160 | 8 `sample_d`, 11 `sample_l` → 8 `sample`, 3 `sample_d`, 8 `sample_l` |
| lit-1e825988 | 0.31 (Hyrule Field) | 1662 → 1379 | 65 → 62 | 0 | 96 | 5 `sample_d`, 5 `sample_l` → 6 `sample`, 2 `sample_d`, 2 `sample_l` |
| lit-clustered-e52019fe | 0.33 (Kokiri Forest) | 3181 → 2851 | 91 → 87 | 0 | 160 | 5 `sample_d`, 6 `sample_l` → 7 `sample`, 2 `sample_d`, 2 `sample_l` |
| shadow-mask-064e8d15 | 0.49 (Kokiri Forest) | 1109 → 958 | 40 → 39 | 0 | 64 → 96 | 3 `sample_d` → 3 `sample` |
| shadow-mask-d321936a | 0.35 (Hyrule Field) | 835 → 719 | 27 → 26 | 0 | 64 → 96 | 3 `sample_d` → 2 `sample`, 1 `sample_d` |
| terrain-clustered-0f2745f6 | 0.26 (Hyrule Field) | 3859 → 3621 | 102 → 100 | 0 | 160 → 128 | 7 `sample_d`, 9 `sample_l` → 4 `sample`, 4 `sample_d`, 8 `sample_l` |

The instructions and sends of the rewritten grass and leaf stages leave out the
slower probe path, which hardly ever runs; with it they are 3946–4494 and
237–264. Their cycles without it are 16298, 19750, 19060, 18163 and 18152 in the
table's order, against 37055, 37448 and 40933 for the grass stages of version
0.1.1 and 30049 for the leaf translations. A register count of 96 still runs 10
threads per EU at SIMD16, as 64 does.

A frame-time measurement on the Apex Air decides the saving. The fragment
rewrites' estimate from the earlier translation was 0.6–1.0 ms of the 17.5 ms
GPU frame in Hyrule Field and 0.4–0.7 ms of 15.4 ms in Kokiri Forest; the
grass stages come on top in Hyrule Field.

The grass stages gave about 0.3 ms a frame there: in Hyrule Field's grass by
day, Link standing still, handheld mode, 24 W, the other rewrites on in every
run, four runs with them averaged 57.6 FPS, three with the grass stages of
version 0.1.1 56.6 and two with the game's own 55.5. After these runs the slower
probe path was unrolled, with the same results bit for bit; the stages were not
timed again.

The leaf stages alone gave no measurable gain: Kokiri Forest, Link standing
still, docked, 24 W, the other rewrites on in every run. Five runs with them
gave 37.4 to 37.7 FPS and four without 37.2 to 37.5. In the two runs of each
that recorded it, the GPU was busy for 21.47 and 21.48 ms a frame with them and
21.50 and 21.69 ms without. It was busy 81 % of the time, so it did not limit
the frame rate.

## Pushed words on AMD

Mesa's RADV driver can load up to 28 bytes past the pushed words a stage reads,
and lose the device where they end at an unmapped page. It does so only for a
stage whose pushed words do not fit in its registers. In Hyrule Field and Kokiri
Forest on the RX 6800M (Mesa 26.3.1) every module gets its words in registers,
with three or more to spare, so the modules read the pushed copies. A fragment
or mesh stage has 32 such registers, a task or compute stage 16: look at this
again before adding a stage of those kinds or more words to one of these.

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
   `spirv-cross --vulkan-semantics`, store it as `DIR/NAME.frag` and set the
   stage's `hash` in `stages.toml`. Carry changes of a mesh stage's
   translation over to its `glsl/NAME.mesh` by hand.
3. `python3 build.py rewrite DIR`, then `python3 build.py`. The rewriter matches
   the code shapes of the December dumps, such as the light loop's counter; a
   pass whose shape a new dump lacks stops with an assertion and is adapted to
   the new code.
