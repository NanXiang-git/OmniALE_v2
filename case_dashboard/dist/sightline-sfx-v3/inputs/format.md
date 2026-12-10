# Delivery contract

The canonical task instruction is `/workspace/instruction.md`. Frame zero and audio sample zero share a 10-second clock; no automatic alignment or time warping is performed.

## Project and media

Required project files are `src/index.tsx`, `src/Replica.tsx`, `package.json`, `package-lock.json`, `PROJECT.md`, the source/runtime assets used by the scene, `audio/events.json`, `audio/render.py`, four generated audio WAVs, the eight original cues under `audio/cues/`, and `output.mp4`. Source and runtime assets may total at most 512 MiB. The supplied dependency files are immutable. Keep real object annotations and a main camera annotation; at least one visible annotated object must exist. Reconstruct all required objects for complete visual quality.

Video must be H.264 at 1920 x 1080, 30 fps, 300 frames, 10 seconds (container timing tolerance 0.05 seconds), with one stereo 48 kHz AAC track. Empty, uniformly blank/black/white video is invalid: at least one sampled frame must have grayscale standard deviation above 1/255. The isolated source render must agree with the delivered video at checked frames within mean absolute RGB error 0.025 on [0,1]. The sampled locations are private; every frame should be reproducible.

Each generated stem or mix WAV must have 480,000 sample frames, two channels, 48 kHz and signed PCM16. Each individual stem may be all zero. The mix must have RMS amplitude above 0.00001 on the [-1,1] scale. No generated stem or mix WAV may reach the PCM16 clipping endpoints.

## Audio reproducibility

Run python3 audio/render.py --events PATH --out-dir DIR from any working directory. The renderer writes the four WAVs to DIR. Use only the supplied event file, your submitted code, byte-identical copies of the eight supplied cues, and installed Python/NumPy/SciPy. The replay has a 180-second safety limit per invocation. The evaluator replays the original event file and legal variants. Changing cue_id, onset, duration, gain or pan must change the signal according to the exact transformation in audio/events-format.md. Changing kind must change its stem routing. Removing events must remove the corresponding generated signal. With no events, all four files must be silent. A common gain change must scale all generated samples proportionally within PCM precision.

Submitted WAVs and independently rendered WAVs must agree within maximum absolute error 4/32768 and RMS error 1.5/32768. The sound must match the documented cue transformation. The mix must equal the sum of the three stems within 4/32768 peak and 1.5/32768 RMS. The decoded AAC must have cosine similarity at least 0.97 to mix.wav and RMS error at most max(0.0005, 20% of mix RMS) on the original timeline.

## Events

See audio/events-format.md and submission_schema.json. events.json must be valid UTF-8 JSON no larger than 2,000,000 bytes. Submit at most 2,048 events with unique IDs. Event duration includes any decay and the event must end within 10 seconds. Use the supplied object IDs where applicable.

## Validity and scoring

A missing submission directory, PROJECT.md or output.mp4, submitted symlinks, oversize source/assets, unreadable or blank film, or two invalid components invalidates the whole delivery. A failure isolated to the visual or audio component invalidates that component. Evaluation infrastructure errors remain unscored. Audible actions are assessed for sound type, synchronization, duration, attribution, coverage and balance using actual audio. An optional ambience choice earns no credit for coverage of action events. Missing, duplicated, unrelated or unsupported discrete effects reduce event coverage; correct labels alone cannot compensate for the wrong audible cue. A continuous source may bridge an offscreen shot quietly, and camera edits alone do not require a sound restart. Equivalent marble, bucket and channel-segment member IDs are accepted for audio attribution. The supplied cues are the only allowed sound sources.
