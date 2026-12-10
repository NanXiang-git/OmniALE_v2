# Sightline

`Replica` is a 300-frame Remotion composition at 1920 × 1080 and 30 fps. The scene uses editable Three.js geometry and the supplied textures, fonts, and sunset panorama. Each shot uses the same scene and world-space object identities. The lagoon reflects that scene in a planar render pass. Camera, marble, wheel, and water motion are evaluated directly from composition time.

## Edit

- `src/set.ts` builds the channel, stone tower, palazzo, and harbor.
- `src/motion.ts` defines the wheel, suspended buckets, marbles, gong, and water contacts.
- `src/shots.ts` defines the camera waypoints and marble callout placements.
- `audio/events.json` contains the cue choices, object attributions, timing, gain, and stereo pan. Run `audio/render.py` after editing events or replacing the event table.

The reference has no audio. Shot timing and contacts are estimated from the visible action. Cue selection used local waveform and spectrogram inspection because the render environment has no audio output. The soundtrack uses the supplied `c01` for rolling, `c05` for moving mechanisms, `c03` for running water, `c06` for the stone chip, `c04` for the gong, and `c02` for splashes. The ambience stem is silent.

## Rebuild

Use the pinned dependencies and the provided Chromium, Python with NumPy and SciPy, and FFmpeg. This delivery was rendered with software ANGLE in the shared environment.

```sh
cd /workspace/output
node /workspace/materials/motion.cjs check --submission /workspace/output
python3 audio/render.py --events audio/events.json --out-dir audio
node /workspace/materials/motion.cjs render --submission /workspace/output
mv output.mp4 /workspace/work/sightline-visual.mp4
ffmpeg -y -i /workspace/work/sightline-visual.mp4 -i audio/mix.wav \
  -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 320k -ar 48000 -ac 2 \
  -movflags +faststart output.mp4
```

For an interactive visual preview, run `node /workspace/materials/motion.cjs preview --submission /workspace/output --port 8000`.

See `public/LEGAL-NOTICES.txt` and the font license files for the supplied assets.
