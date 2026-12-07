# Audio scoring: Sightline Music v2, self-written synthesis

The current aggregate remains **85% visual + 15% audio**. Audio is 0–100. This is a new scoring protocol, not a retrospective rescore under the original v1 known-synth protocol. It is frozen before the new model attempt. The model is given no target synthesizer, target timbre examples, target stems or target event table.

## Valid delivery and reproducibility

Each submitted stem and mix is 10 seconds of 48 kHz stereo PCM16. Each must be non-silent, finite and unclipped. The submitted mix must equal the three submitted stems summed (up to PCM quantization). Isolated code replay, with no input media or author synthesizer mounted, must reproduce the submitted PCM (maximum error 4/32768; RMS error 1.5/32768). The final AAC stream must agree with the mix without time shifts (cosine >=0.97, RMS error <=max(0.0005,20% of mix RMS)).

The wrapper additionally evaluates undisclosed legal event files: gain rescaling, isolated note/drum probes, and empty events. Gain is linear, note/drum velocity is amplitude, pan follows equal-power stereo law, and the renderer must honor the provided events path. Empty events must produce silence. Thus copying or replaying fixed stored WAVs is not a valid solution. A self-written harmonic synthesizer and procedural drums are allowed; matching the original waveform, oscillator mixture or noise seed is not required.

## Quality formula

| Dimension | Weight | Evidence |
|---|---:|---|
| Pitch | 25% | Absolute MIDI pitch in the event table, capped by independently measured fundamental pitch in the actual melody/bass WAVs. Octave shifts are errors. |
| Onset | 25% | Absolute event timing, capped by independently detected attacks in each submitted stem. |
| Duration | 15% | Event key-down durations, capped by audible note coverage and absence of unrelated active intervals. |
| Voice and drum identity | 20% | Note-to-voice assignment and kick/snare/hihat identity, capped by per-stem pitch evidence and broad-band drum-attack evidence. |
| Balance and dynamics | 15% | 250 ms per-stem RMS envelopes compared with private reference stems, retaining absolute loudness and inter-voice balance. |

The symbolic event matching algorithm is unchanged: one-to-one maximum-utility matching within 350 ms; missing and extra notes are penalized through the F1-style denominator. Voices are macro-averaged so dense hihats cannot dominate sparse melody/bass. Correct pitch is exact MIDI equality. Onset full credit is within 30 ms, declining to zero by 300 ms. Note duration full tolerance is max(50 ms,10% of reference duration), zero tolerance max(200 ms,50%). Loudness full credit is within 1 dB, declining to zero by 12 dB; unmatched active/silent windows score zero. No alignment, pitch transposition, tempo warp, gain normalization or oracle-score correction is performed.

For each of the first four dimensions, final score is min(symbolic score, acoustic evidence score). Correct-looking JSON alone therefore cannot receive full credit for wrong audible music. The quality total is the weighted sum of the five resulting scores. No Pass threshold is invented.

## Independent acoustic evidence

A 10 ms clock is used. Melody and bass are treated as pitched harmonic voices, with measurable fundamental and audible sustain during their declared key-down interval; oscillator harmonics and attack/release envelopes may differ. Audio activity uses 10 ms RMS greater than max(1e-5,2.5% of per-track peak RMS). YIN analysis runs at 12 kHz with 2048-sample windows; the first local normalized-difference minimum below 0.20 gives F0. Absolute pitch support is within 0.5 MIDI semitones. Interior checks trim min(80 ms,20% of note duration) from each edge; a release up to 150 ms is allowed. Unrelated sustained sound outside note neighborhoods reduces support.

Independent attack matching uses an 80 ms acoustic full-credit tolerance and declines to zero by 250 ms; the stricter symbolic onset metric still applies. Pitched attacks use a smoothed RMS derivative. Drum attacks are independently found in low 25–200 Hz, middle 200–4000 Hz and high 6000–20000 Hz bands; frequency roles are not waveform templates. Because real drum spectra overlap, band-specific attack evidence uses one-to-one recall, while overall onset evidence and symbolic event counts penalize extras.

The isolated editability probe further checks conventional role spectra: kick has substantial low-frequency body; hihat is high-frequency dominated; snare has both body and broadband energy. Exact probe notes/times are organizer-only. Probes establish basic response to edits, not universal verification against every possible malicious program.

## Calibration and limits

Run `python3 -B tests/audio_v2_controls.py` and `python3 -B tests/audio_v2_e2e.py`. Results are `audio_v2_controls.json`, `audio_v2_e2e_results.json`, and `audio_v2_isolated_reference.json`. The reference scores 100; independent differently synthesized timbres score about 99, with the small loss due to actual loudness differences. Correct event tables paired with octave-wrong, delayed, swapped or silent waveforms lose points. Replay corruption, incorrect stem summing and incorrect mux are rejected. The self-contained reference renderer passes actual isolated base/gain/probe/empty runs.

These deterministic signal proxies are calibrated for this short harmonic three-voice task. They are not universal transcription, percussion recognition, perceptual timbre evaluation or real-recording source separation. Extreme inharmonic textures, long reverb, very quiet fundamentals, tremolo and overlapping same-voice polyphony can confound the measurements; this task requests audible harmonic pitched voices and conventional kick/snare/hihat roles. Timbre aesthetics are not separately scored. Human review remains pending; do not describe these controls as native audio perception validation.
