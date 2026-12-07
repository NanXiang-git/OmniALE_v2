# Delivery contract

The canonical task instruction is `/workspace/instruction.md`. Frame zero and audio sample zero share a 10-second clock; no automatic alignment, time warping or transposition is performed.

## Project and media

Required project files are `src/index.tsx`, `src/Replica.tsx`, `package.json`, `package-lock.json`, `PROJECT.md`, the source/runtime assets used by the scene, `audio/events.json`, `audio/render.py`, four audio WAVs and `output.mp4`. Source and runtime assets may total at most 512 MiB. The supplied dependency files are immutable. Keep real object annotations and a main camera annotation; at least one visible annotated object must exist. Reconstruct all required objects for complete visual quality.

Video must be H.264 at 1920 x 1080, 30 fps, 300 frames, 10 seconds (container timing tolerance 0.05 seconds), with one stereo 48 kHz AAC track. Empty, uniformly blank/black/white video is invalid: at least one sampled frame must have grayscale standard deviation above 1/255. The isolated source render must agree with the delivered video at checked frames within mean absolute RGB error 0.025 on [0,1]. The sampled locations are private; every frame should be reproducible.

Each WAV must have 480,000 samples, two channels, 48 kHz and signed PCM16. Required stems and mix must each have RMS amplitude above 0.00001 on the [-1,1] scale, and contain no clipping or nonfinite values. This is a minimal validity check, not a loudness normalization target. Match the heard balance rather than amplifying every track.

## Audio reproducibility

`audio/render.py --events PATH --out-dir DIR` must reproduce the four WAVs from the given editable events using your own procedural synthesis code and installed numerical tools. It runs from any cwd with no reference media, known sound generator or private labels. Replays may change legal musical events and gain/pan, and may delete all events. Do not hard-code the target sequence, include recorded sounds, or copy existing WAVs. The isolated replay safety limit is180 seconds.

Submitted PCM and the independent code replay must agree: maximum absolute error<=4/32768 and RMS error<=1.5/32768. The mix must equal the three stem sum within PCM quantization tolerance. A common gain edit must scale each generated stem and mix proportionally. Musical edits must change actual audible notes, timing and voices. Actual pitched and percussion signal features constrain the event-table score; a correct table attached to unrelated audio does not receive full credit. Timbres may differ from the original; exact reference waveform matching is not required.

The decoded AAC must have cosine similarity>=0.97 to mix.wav, with RMS error<=max(0.0005,20% of mix RMS), on the unchanged timeline. No reference recording may be included in the delivered project.

## Events

See `audio/events-format.md` and `submission_schema.json`. The event file may be at most 2,000,000 bytes, with no more than 2,048 events per voice. Every pitched note must end by 10 seconds (onset + key-down duration <=10, allowing 1e-9 numerical tolerance). JSON numeric values must be finite; booleans are not accepted as numeric values. Pitches are integer MIDI notes; onset and key-down duration are seconds. Pitched sounds follow the note gate with up to150ms release. Percussion timbre and decay are self-designed. Velocity defaults to 0.8; track gain/pan default to 1/0. Gains and velocities can be different parameterizations of the same audible amplitude; rendered audio is checked in addition to editable events. Only melody, bass and drums are musical voices; mix is their combined output.

Missing/invalid required outputs, blank visual delivery, silent required voices, inconsistent rendering, or an invalid native visual/audio submission invalidate the whole delivery. Quality shortcomings in a technically valid reconstruction receive continuous partial credit. Evaluation infrastructure failure remains unscored. These are technical acceptance rules; no score-based Pass line is defined.

## Measurement scope

The music quality score measures pitch, absolute timing, note duration, voice/drum attribution and per-track level/dynamics. Stereo pan remains an editable synthesizer parameter and must be applied consistently to your own events and WAVs, but pan accuracy against the reference is not a separate quality metric in this edition. Source/video binding is a sampled reproducibility check, not an exhaustive proof for every frame.
