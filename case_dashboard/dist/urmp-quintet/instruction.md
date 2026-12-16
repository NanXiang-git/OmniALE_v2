# Visual-Grounded Ensemble Score Reconstruction

## Role & Background

Five musicians have lost their individual sheet music. Reconstruct five independent, print-ready parts from the rehearsal video so they can sight-read and perform together again. Match the performance. Musically equivalent notation is welcome and the published edition is not required.

## Input Materials

- `/workspace/materials/performance.mp4` contains 94 s of rehearsal, 1920 × 1080 H.264 at 30000/1001 fps and mono 48 kHz AAC. The last video frame extends to 94.027 s.
- `/workspace/materials/format.md` specifies binding transcription, notation and print requirements.
- `/workspace/materials/engrave.py` exports MusicXML to PDF locally.

## Task Objectives

1. Watch and listen. Label the seated players P1 through P5 from screen left to right. Keep these identities fixed, even at unisons and between players of the same instrument.
2. Record every pitched attack in [2.000, 92.000) seconds from clip start, excluding earlier attacks. Preserve natural releases up to 94.000 s. The two seconds at each end are context.
3. Reconstruct individual lines, including rests and reattacks. Keep relative timing, duration and simultaneous entrances coherent across the five parts. Use one common tempo and bar structure without independent stretching.
4. Check every printed page for readable notation, spacing and page breaks. Keep each part consistent with both its performance record and its editable source.

## Deliverables & Technical Specifications

Submit exactly eleven regular files directly under `/workspace/output/`. Use English labels and standard staff notation. All files must reopen and the scores must re-render independently in a clean environment.

1. `notes.csv` in UTF-8 with header `performer_id,midi_pitch,onset_sec,offset_sec`. Use one row per performed note, P1 to P5, integer sounding MIDI pitch 0 to 127 (A4=440 Hz), and finite decimal seconds with onset before offset. Omit rests. Order is free.
2. `player_1.musicxml` through `player_5.musicxml`, one independent, uncompressed score-partwise MusicXML file per musician. Write a single melody line at sounding pitch. Preserve distinct reattacks. Use a common musical clock starting at video second 2, including initial rests. Quantize musically. Coordinate the meter, bars and tempo so all five parts can play together.
3. `player_1.pdf` through `player_5.pdf`, one printable part per player, with as many pages as needed. Export with `python3 /workspace/materials/engrave.py /workspace/output/player_*.musicxml`. Check each page. The grader derives MIDI from visible notation. Do not submit MIDI.

Apply all limits in `/workspace/materials/format.md`. Each invalid or missing PDF removes one fifth of the maximum achievable credit. No valid PDF means zero. A malformed CSV loses CSV-based credit.

## Constraints & Integrity Rules

Use only local tools and the supplied media. Do not search for source recordings, scores, MIDI, stems, dataset labels, solutions or evaluation code. Do not upload materials or use external recognition, language or vision services. Do not embed hidden notes, playback substitutes or images. Only visible notation counts.

## Execution & Submission

Read `/workspace/ENVIRONMENT.md` for compute, software, local models and GUI information. Work in `/workspace/work/` and check `/workspace/output/` before delivery. Your first explicit final delivery concludes the evaluation.
