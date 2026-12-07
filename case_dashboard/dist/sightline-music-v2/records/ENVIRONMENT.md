# Shared evaluation environment

The admission target is Ubuntu 22.04, one NVIDIA GPU, and the shared `omniale-video:v1.0` image. The scheduler records the actual CPU, RAM, GPU, image digest and toolchain receipt before formal evaluation. The task-specific Dockerfile does not define a new image family.

The task budget is 5 hours (18,000 seconds), without a fixed token or conversation-turn budget. Individual commands have a 600–900 second safety timeout; the scheduler distinguishes infrastructure interruptions from task failure and allows at most three infrastructure retries. Do not use an external model or recognition API to interpret inputs.

Inputs at `/workspace/materials/` and this document are read-only. Write intermediate files to `/workspace/work/` and final files to `/workspace/output/`. `/models/` is reserved for shared frozen local models; no pretrained model is needed by this task. Only the final output directory is exported for host-side evaluation. The evaluator, labels, solution and review page are not mounted to the candidate.

The shared toolchain requires Node 22.22.0, Remotion 4.0.535, React 18.3.1, Three.js 0.170.0, TypeScript 5.7.2, and Chrome Headless 145.0.7632.6. Exact JavaScript transitive dependencies are locked by the supplied package-lock.json. Python dependencies for self-written deterministic audio are NumPy 2.5.1 and SciPy 1.17.1; the verified development build uses Python 3.12.13 and FFmpeg/FFprobe 4.4.2-0ubuntu0.22.04.1. These exact builds and the shared-image digest must be checked at formal deployment. Candidate code uses local files and no audio model weights.

Before the run, the organizer copies `materials/starter/` into the writable output directory and mounts the installed shared dependency tree read-only at `/workspace/output/node_modules`. The preinstalled Chrome executable is provided by `REMOTION_BROWSER_EXECUTABLE`. GPU rendering uses ANGLE/EGL; SwiftShader is permitted for development smoke checks but must be separately disclosed from the formal GPU environment. Generic technical documentation may be consulted only through the scheduler's whitelist; original media, source scores and answers are prohibited. The reproducible development execution for this package is offline.

Commands:

```bash
cd /workspace/output
node /workspace/materials/motion.cjs check
node /workspace/materials/motion.cjs preview --port 8000
node /workspace/materials/motion.cjs render
python3 audio/render.py --events audio/events.json --out-dir audio
```

Render exports a visual-only MP4; move it to `/workspace/work/visual.mp4`, then mux generated audio with FFmpeg using `-c:v copy -c:a aac -ar 48000 -ac 2`. The final artifact remains `/workspace/output/output.mp4`. Do not accidentally overwrite generated audio with reference media. GUI use is optional: Remotion Studio can be inspected with Chromium/Playwright in the shared environment.

The public motion render wrapper uses one render worker by default; use it on one-core development allocations instead of invoking the starter render script without an override.

This edition supplies no audio generator, target stems, isolated timbre examples, object masks, anchor screenshots or localization boxes. Extract reference audio and frames locally for analysis. The exploratory sol run may be allowed to finish without the formal5h scheduler cutoff; its actual elapsed time is reported separately.
