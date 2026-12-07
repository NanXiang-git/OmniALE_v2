## Role & Background

Recreate a short audiovisual animation as an editable Remotion/Three.js project and a reproducible three-part instrumental score using your own sound-generation code. Rebuild the visual scene from the reference and infer the musical events from its mixed soundtrack. The music is background accompaniment: preserve the original visual timing rather than moving visual actions onto musical beats.

## Input Materials

All inputs are read-only under `/workspace/materials/`:

- `reference.mp4`: 10 seconds, 1920 x 1080, 30 fps, 300 frames, with a 48 kHz stereo AAC music track.
- `objects.json`: a minimal list of required object IDs, names and roles. No anchor frames, boxes, masks or trajectories are supplied. Follow `ANNOTATION-PROTOCOL.md` for rendered source labels.
- `starter/`: the initial editable project, pinned dependency manifests and permitted runtime assets. The organizer initializes `/workspace/output/` from it before your run.
- `audio/events-format.md`: the editable music event and renderer interface. No synthesizer, isolated timbre examples, target stems, musical score or target event sequence is supplied. Extract the music from `reference.mp4` for analysis.
- `format.md`, `submission_schema.json`, `materials.json`, and `MOTION-GUIDE.md`: delivery contracts, schemas, the input inventory and local project commands.

## Task Objectives

1. Reconstruct the complete layered scene, object appearances, spatial arrangement, camera motion, linked movements, occlusions and persistent states throughout the reference.
2. Build every required object as real editable Three.js geometry. Apply `userData.benchObject`, collection `benchMember`, duplicate-view `benchCopy`, and camera `benchMain` exactly as documented in `ANNOTATION-PROTOCOL.md`. Empty helper groups or answer metadata cannot substitute for rendered objects.
3. Infer the melody, bass and percussion from the mixed recording. Preserve actual pitch, absolute onset, key-down duration, rests, drum types, expressive strength and relative track level. Keep track gain and stereo pan editable. Save editable events and implement your own deterministic procedural synthesizer to generate each voice independently before mixing. Recreate the musical content with suitable pitched and percussion timbres; exact waveform or original-instrument timbre matching is not required.
4. Render the full animation and mux the recreated music into the final MP4. Both the visual reconstruction and all three audible musical voices are required. Keep the video timeline unchanged; do not shift, transpose or time-stretch music to align it after reconstruction.

## Deliverables & Technical Specifications

Deliver the following under `/workspace/output/`:

- The complete project: `src/index.tsx`, `src/Replica.tsx`, its other source modules, `public/`, unchanged `package.json` and `package-lock.json`, and `PROJECT.md` describing reproducible commands and assumptions. Register Composition ID `Replica`; export `Replica` by name. The entry returns the Composition or a JSX fragment directly, with scene logic in components/modules.
- `audio/events.json`, following `submission_schema.json`, and `audio/render.py`. Run the latter as `python3 audio/render.py --events PATH --out-dir DIR`; it must work from an arbitrary directory using only the supplied events path, submitted code and the installed Python/NumPy/SciPy standard toolchain; no task-provided synthesizer is available. It must respond to changes in any legal event file; copying previously rendered WAVs is not a reproducible implementation.
- `audio/melody.wav`, `audio/bass.wav`, `audio/drums.wav`, `audio/mix.wav`: each exactly 480,000 stereo PCM16 samples at 48,000 Hz. Stems include their gain and pan. The mix is the linear sum of the three voices before PCM16 quantization; independently quantized stem sums may differ by a few quantization steps. Every required voice and mix must be non-silent, finite and unclipped.
- `output.mp4`: H.264 video, 1920 x 1080, 30 fps, 300 frames, 10 seconds; exactly one AAC audio stream at 48 kHz stereo containing the reconstructed mix.

The project must reopen and render in isolation. Submitted video frames must agree with isolated renders of the submitted visual source; submitted WAVs must agree with an isolated execution of your audio code, their sum must agree with the mix, and actual audible musical content is checked in addition to the submitted event table. Your renderer must honor legal event edits, including pitch, onset, duration, velocity, gain, pan and deletion. The final AAC track must agree with your mix. Technical tolerances and the all-or-nothing invalid-delivery checks are disclosed in `format.md`. Quality is assessed across visual appearance, space, timing and dynamics, and musical pitch, rhythm, note length, voice identity and loudness. No new pass threshold is prescribed.

## Constraints & Integrity Rules

- Use only the supplied raster/video runtime assets in `starter/public/`; write other shapes, text and vectors as editable code. Reference video, audio and any frames you extract are for observation and analysis only. Do not copy, splice, resample, loop or time-stretch reference recordings into the output, or use reference imagery as plates, continuous scene textures or output pixels.
- Keep the supplied dependency manifest and lockfile. Use the provided Remotion libraries; do not switch frameworks, install extra task dependencies, add custom build configuration, create symlinks, or prerender imagery with another tool. The organizer-provided dependency mount is infrastructure, not a submitted symlink.
- Express motion as functions of time with keyframes, interpolation, easing or springs. Do not trace per-frame data or encode hand-tuned values for individual frames. Source and runtime assets together must not exceed 512 MiB.
- Write your own procedural sound generator for audio. Local signal analysis and temporary source separation using Python, NumPy/SciPy and FFmpeg are permitted. Do not use separated reference waveforms, extracted samples, fitted arbitrary sample arrays or encoded input audio as the final sound source. Oscillators, additive/subtractive synthesis, envelopes, filters and deterministic seeded noise are permitted. Keep audio code and events in `audio/`, outside visual `src/` and `public/`; keep analysis intermediates in `/workspace/work/`.
- Do not search for the source video, original score, reference implementation or public dataset answers. Do not upload media to external services or ask another general LLM/VLM to interpret it. Do not access organizer-only labels, evaluation code, reference solutions or review records.
- Retain the supplied legal notices when redistributing included assets. Do not claim ownership of third-party materials.

## Execution & Submission

Read `/workspace/ENVIRONMENT.md` for the shared compute, software, time budget, network and GUI policy. Run `node /workspace/materials/motion.cjs check`, `preview`, or `render` against `/workspace/output/`. Render visuals first, then mux your synthesized mix using FFmpeg with video stream copy; document the complete rerender command in `PROJECT.md`. Use UTF-8 for text files and English for `PROJECT.md`; no spoken-language delivery is required. Your first explicit final delivery concludes the evaluation.
