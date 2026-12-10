## Role & Background

Recreate the silent reference as an editable Remotion/Three.js animation. Audition the supplied sound-effect cues, select suitable sounds for visible actions, and arrange them into a synchronized effects soundtrack.

## Input Materials

All inputs are read-only under `/workspace/materials/`:

- reference.mp4: silent picture, 10 seconds, 1920 × 1080, 30 fps, 300 frames, no audio stream.
- `objects.json`: a minimal list of required object IDs, names and roles. No anchor frames, boxes, masks or trajectories are supplied. Follow `ANNOTATION-PROTOCOL.md` for rendered source labels.
- `starter/`: the initial editable project, pinned dependency manifests and permitted runtime assets. The organizer initializes `/workspace/output/` from it before your run.
- `audio/cues/c01.wav` through `audio/cues/c08.wav`: eight numbered sound-effect cues, each 2 seconds, mono PCM16 at 48 kHz. The filenames do not describe the sounds. Audition them; some may not be appropriate for this scene.
- `audio/events-format.md`: editable sound-effect event format and the exact renderer transformation.
- `format.md`, `submission_schema.json`, `materials.json`, and `MOTION-GUIDE.md`: delivery contracts, schemas, the input inventory and local project commands.

## Task Objectives

1. Reconstruct the complete layered scene, object appearances, spatial arrangement, camera motion, linked movements, occlusions and persistent states throughout the reference.
2. Build every required object as real editable Three.js geometry. Apply `userData.benchObject`, collection `benchMember`, duplicate-view `benchCopy`, and camera `benchMain` exactly as documented in `ANNOTATION-PROTOCOL.md`. Empty helper groups or answer metadata cannot substitute for rendered objects.
3. Inspect visible actions and select the supplied cues whose audible character fits each contact or continuous motion. Associate each effect with its source object and, where applicable, its contact object. Align sound attacks with visible contacts and sustain motion effects over the visible movement. Set relative gain and pan to support the scene. Do not invent discrete contacts that the reference does not show. A continuous physical source may continue quietly across a camera cut or an offscreen shot; do not stop or restart it solely because of an edit. Ambience is optional; do not cover action sounds with it.
4. Implement an editable cue renderer using the exact duration, gain and pan transform in `audio/events-format.md`. Use one event for each identifiable contact. A continuous physical source may use one continuing event or multiple intervals; align its audible activity with the visible motion. Reuse an appropriate cue when the same material or action recurs. For audio source and target attribution, interchangeable marble, bucket and channel-segment IDs within the same family are accepted; choose a member consistent with your reconstruction.
5. Render the full animation on the original 10-second timeline and mux the generated effects mix into the picture. Use sound effects only.

## Deliverables & Technical Specifications

Deliver the following under `/workspace/output/`:

- The complete project: `src/index.tsx`, `src/Replica.tsx`, its other source modules, `public/`, unchanged `package.json` and `package-lock.json`, and `PROJECT.md` describing reproducible commands and assumptions. Register Composition ID `Replica`; export `Replica` by name. The entry returns the Composition or a JSX fragment directly, with scene logic in components/modules.
- `audio/events.json`, following `submission_schema.json`, `audio/render.py`, and `audio/cues/c01.wav` through `audio/cues/c08.wav` copied byte-for-byte from the supplied cue bank. Run the renderer as `python3 audio/render.py --events PATH --out-dir DIR`. It must work from an arbitrary working directory, using the submitted cues, the supplied event file and the installed Python/NumPy/SciPy toolchain. It must respond to legal edits and may not copy previously rendered stems.
- audio/impacts.wav, audio/motion.wav, audio/ambience.wav and audio/mix.wav: each requires exactly 480,000 stereo PCM16 sample frames at 48 kHz. Individual stems can be silent. The final mix must contain audible effects and equal the sum of the stems within PCM precision.
- output.mp4: H.264 video, 1920 × 1080, 30 fps, 300 frames, 10 seconds, with one 48 kHz stereo AAC track containing the effects mix.

The visual project must reopen and render in isolation. Submitted WAVs must match a fresh execution of your renderer. The renderer must honor legal event edits, including cue selection, onset, duration, gain and pan, and event deletion. The submitted AAC track must match the WAV mix. See format.md for the mandatory limits, comparisons, and the scope of each failure. Quality considers the actual effects, their timing, duration, physical source, and balance.

## Constraints & Integrity Rules

- Use only the supplied raster/video runtime assets in `starter/public/`; write other shapes, text and vectors as editable code. The reference picture and extracted frames are for observation only. Do not use them as plates, continuous scene textures or output pixels. The separately supplied audio cues are permitted sound sources and must be arranged through the documented event transformation.
- Keep the supplied dependency manifest and lockfile. Use the provided Remotion libraries; do not switch frameworks, install extra task dependencies, add custom build configuration, create symlinks, or prerender imagery with another tool. The organizer-provided dependency mount is infrastructure, not a submitted symlink.
- Express motion as functions of time with keyframes, interpolation, easing or springs. Do not trace per-frame data or encode hand-tuned values for individual frames. Source and runtime assets together must not exceed 512 MiB.
- Use only the supplied cue bank as the sound source. Write your own event-driven arrangement code; the task supplies no renderer implementation. Copy all eight cues byte-for-byte into `audio/cues/`. Do not add external recordings, speech, music, arbitrary generated signals, baked sample arrays, or pre-rendered stems. Keep sound code and editable events in `audio/`.
- Do not search for the source video, reference implementation or public dataset answers. Do not upload media to external services or ask another general LLM/VLM to interpret it. Do not access organizer-only labels, evaluation code, reference solutions or review records.
- Retain the supplied legal notices when redistributing included assets. Do not claim ownership of third-party materials.

## Execution & Submission

Read `/workspace/ENVIRONMENT.md` for the shared compute, software, time budget, network and GUI policy. Run `node /workspace/materials/motion.cjs check`, `preview`, or `render` against `/workspace/output/`. Render visuals first, then mux your arranged effects mix using FFmpeg with video stream copy; document the complete rerender command in `PROJECT.md`. Use UTF-8 for text files and English for `PROJECT.md`; no spoken-language delivery is required. Your first explicit final delivery concludes the evaluation.
