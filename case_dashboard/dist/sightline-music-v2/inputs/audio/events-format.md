# Editable music and self-written renderer

Infer all music from the soundtrack of reference.mp4. No prescribed instrument, sound library, event example or target score is supplied. Pitch, rhythm, gate duration, rests, musical voice, percussion identity, loudness and dynamics matter; exact timbre waveform matching is not required.

## JSON interface
The root object has sample_rate=48000, duration=10, tracks and mix. tracks contains exactly melody, bass, drums; each is an array. Pitched events have pitch (integer MIDI21..108, A4=69=440Hz), onset (absolute seconds), duration (key-down seconds), velocity (linear amplitude0..1, default0.8). Drum events have instrument kick/snare/hihat, onset, velocity. Event onset is0..10, pitched duration0.02..10, onset+duration<=10. Do not assume any tempo, grid or note sequence. No global time/pitch alignment is applied.

mix has settings for each voice: gain0..2(default1), pan-1..1(default0). Apply gain linearly after synthesis. Implement equal-power stereo pan: theta=(pan+1)*pi/4, left=mono*cos(theta), right=mono*sin(theta). Apply velocity linearly to individual events. Use standard equal-tempered pitches. Pitched note duration controls the gate; a release up to150ms is permitted, cropped at10s. Percussion timbre and envelope are your design. Keep sound-generation parameters in code or separate configuration; no hard-coded target event sequence.

## Render contract
python3 audio/render.py --events PATH --out-dir DIR
Must work from an arbitrary cwd without inputs, network, reference recordings or private data. Deterministic execution: set a fixed RNG seed for procedural noise. Output melody.wav, bass.wav, drums.wav, mix.wav:10s,480000 stereo sample frames,48000Hz,signed PCM16. Each stem already includes gain/pan; mix is the unnormalized linear sum. Avoid clipping. The renderer must support arbitrary legal event files, including changed pitch/onset/duration/velocity/gain/pan, deleted events and empty tracks. Empty event tracks render silence. The submitted reconstruction must have three non-silent voices. A verification render may supply edited events; do not inspect or special-case its file name or caller. Independent replay limit180s.

See submission_schema.json for the machine-readable schema. Extra metadata is permitted but must not contain encoded reference audio. Generate sounds from editable oscillator/filter/noise/envelope code, not from pre-rendered WAVs or input samples. Analysis intermediates and temporary separated audio stay in /workspace/work, outside the exported submission.
