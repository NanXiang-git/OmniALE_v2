# Visual-Grounded Ensemble Score Reconstruction

Five musicians have lost their individual sheet music. Reconstruct five independent, print-ready sheet music parts from the rehearsal video so that each musician can sight-read their own part and perform the piece together again.

The goal is to produce five readable, musically coherent sheet music parts that faithfully reproduce the recorded performance. Alternative but musically equivalent notation is acceptable. Exact reproduction of the original published score is not required.

Watch the players and listen to the ensemble mix in `/workspace/materials/performance.mp4`. P1 through P5 are the seated musicians from screen left to right. Keep their identities fixed, including at unisons. Transcribe each pitched attack starting in [2.000, 92.000) seconds from clip start. Exclude earlier attacks. Keep natural releases up to 94.000 seconds. The two seconds on either side are context.

Submit eleven files directly under `/output/`.

1. `notes.csv` in UTF-8 with header `performer_id,midi_pitch,onset_sec,offset_sec`. Use one row per performed note, P1 to P5, integer sounding MIDI pitch 0 to 127 (A4=440 Hz), and finite decimal seconds with onset before offset. Omit rests. Order is free.
2. `player_1.musicxml` through `player_5.musicxml`, one independent, uncompressed score-partwise MusicXML file per musician. Write a single melody line at sounding pitch. Preserve distinct reattacks. Use a common musical clock starting at video second 2, including initial rests. Quantize musically. Coordinate the meter, bars and tempo so all five parts can play together.
3. `player_1.pdf` through `player_5.pdf`, one printable part per player, with as many pages as needed. Export with `python3 /workspace/materials/engrave.py /output/player_*.musicxml`. Check each page. The grader derives MIDI from visible notation. Do not submit MIDI.

Give each part a clear player ID and instrument name, appropriate clef, key and time signatures, visible tempo, explicit rests, measure numbers, legal ties and beams, and legible spacing. Read `materials/format.md` for format and scoring rules and `/workspace/ENVIRONMENT.md` for tools. Use only local tools and supplied media. Do not seek original recordings, isolated tracks, scores, dataset annotations or external solutions. Do not upload the input. There is no overall time limit.
