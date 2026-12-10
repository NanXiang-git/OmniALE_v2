# Sightline Synchronized Sound Effects — sources, licenses and modifications

This is an **internal admission staging package** for an OmniALE adaptation of FrontierVideo's **Sightline / Aqueduct**, task `reconstruct-motion-art-sightline`. It is not a public release and does not record a human copyright approval. Machine-readable scope is in `release_scope.json`. `asset_register.json` records a separate relative path, SHA-256, byte count, creator, source URL, license, modification and evidence for **every input file**, the reference project, ground-truth assets and original visual evaluator. Paths in that register resolve from the package root. Source URLs are provenance only, not runtime filesystem dependencies.

## Upstream task, original film, code and data

- Repository: https://github.com/FrontierVideo/FrontierVideo
- Pinned revision: `c638279c31cf778f13c7a6a9c93b70e03345f0bf`.
- Task: https://github.com/FrontierVideo/FrontierVideo/tree/c638279c31cf778f13c7a6a9c93b70e03345f0bf/tasks/reconstruct-motion-art-sightline
- Creator: **FrontierVideo Bench Team**.
- License declaration: https://github.com/FrontierVideo/FrontierVideo/blob/c638279c31cf778f13c7a6a9c93b70e03345f0bf/README.md#license
- Team-written scripts, verifiers, starter projects and reference solutions: **Apache-2.0**.
- Team-written prompts, evaluation data and documentation, and team-made reference videos/media: **CC BY 4.0**.
- The task README expressly says its reference film was rendered from a project written for this benchmark. Consequently the explicit team-made-media license applies to this film. The separately stated third-party Visual Recreation / Footage Editing restriction does not describe this Motion Fusion film.
- Original silent reference SHA-256: `fcdbfeaaa656e5e256a7488a1542aeea28350948b74f5290070403bf16a5c9e5`.
- Exact content-addressed media download URLs and upstream hashes are archived in `evidence/frontiervideo-media-manifest.json` and copied into each applicable register entry.

Archived evidence: `evidence/frontiervideo-readme.md`, `frontiervideo-task-README.md`, `frontiervideo-source-provenance.json`, `frontiervideo-APACHE-2.0.txt`, `hf-media-card.md` and `cc-by-4.0-legalcode.txt`. Download URL/status/time/hash records are in `evidence/retrieval.json`; unsuccessful direct fetch attempts are retained alongside the successful GitHub API or HF mirror retrievals. The README was retrieved at the exact pinned revision. The HF card is corroborating current dataset evidence, not the pinned code-license authority.

The original provenance contains `license_review: pending (owner)`. This historical human-review field is retained without editing. It is **not evidence of absent express media licensing**, because the pinned repository README provides that licensing, and it is **not a completed human review**.

## Runtime imagery and fonts

| Material (all copied files individually listed in asset_register.json) | Creator / source | License |
|---|---|---|
| `hdri/venice_sunset_2k.hdr` | Greg Zaal; https://polyhaven.com/a/venice_sunset | CC0-1.0 |
| `tex/rough_concrete_*` | Dimitrios Savva; https://polyhaven.com/a/rough_concrete | CC0-1.0 |
| `tex/marble_01_*` | Rob Tuytel; https://polyhaven.com/a/marble_01 | CC0-1.0 |
| `tex/concrete_wall_003_*` | Dimitrios Savva (photography), Rico Cilliers (processing); https://polyhaven.com/a/concrete_wall_003 | CC0-1.0 |
| `tex/metal009_*` | ambientCG publisher; https://ambientcg.com/a/Metal009 | CC0-1.0 |
| Inter | The Inter Project Authors | OFL-1.1 |
| IBM Plex Sans / IBM Plex Mono | IBM Corp.; Reserved Font Name Plex | OFL-1.1 |
| Source Serif 4 | The Source Serif 4 Project Authors | OFL-1.1 |
| Playfair Display | The Playfair Display Project Authors; Reserved Font Name Playfair Display | OFL-1.1 |
| JetBrains Mono | The JetBrains Mono Project Authors | OFL-1.1 |

Poly Haven's archived site license permits redistribution of downloaded assets under CC0, including raw files: https://polyhaven.com/license . Individual author metadata is archived as `evidence/polyhaven-<asset>.json`. ambientCG's policy likewise makes downloaded assets CC0: https://docs.ambientcg.com/license/ . Its archived imprint names **Lennart Demes** as site operator; the Metal009 asset API does not separately specify an individual artist, so operator identity is not promoted to a verified asset-authorship claim. Evidence: `ambientcg-license.html`, `ambientcg-Metal009.json`, `ambientcg-imprint.html`.

Font sources are pinned to Google Fonts commit `1d0e46c7933245c8180fe83e47917961c913bbdb`. `evidence/google-fonts-SOURCES.json` preserves every exact raw download URL, original filename, version and SHA-256. All font and OFL bytes were compared successfully with that manifest; see `font-hash-verification.json`. Font files were only renamed by the original package, not edited. Full OFL and copyright texts remain beside each font family in both starter and reference project. Upstream manifest URLs are retained under licenses rather than in model inputs.

## Vendored code and runtime dependencies

The supplied codecs are the copies distributed with **three.js r170 / three@0.170.0** under `examples/jsm/libs`:

- Basis Universal transcoder JS/WASM: **Binomial LLC**, **Apache-2.0**; https://github.com/BinomialLLC/basis_universal .
- Draco decoder JS/WASM and wrapper: **Google**, **Apache-2.0**; https://github.com/google/draco .
- three.js license notice: Copyright 2010–2024 three.js authors, **MIT**; https://github.com/mrdoob/three.js/blob/r170/LICENSE .

Existing README and MIT notices remain with these files. A full Apache-2.0 legal text was added at `environment/materials/starter/public/vendor/three/APACHE-2.0.txt`. Audit copies of the README notices and license texts are under `evidence/`. `draco-LICENSE.txt` was fetched from Draco tag 1.5.7; `basis-LICENSE.txt` was fetched from the current upstream license URL. They corroborate the license family, **not a claimed bit-for-bit reconstruction of these vendored WASM binaries from those revisions**. File provenance and identity are anchored in the original task and its r170 declarations; no stronger build provenance is claimed.

The three files in `tests/runtime` named `chromium`, `setpriv` and `setpriv-pdeathsig` are locally authored shell/Python adapters, not copies of Chromium/util-linux binaries. Installed Python/Node/browser/system dependencies are external configured execution dependencies and are not relicensed by this task audit. Any later redistribution of runtime binaries or container images must preserve their own package notices and be reviewed separately.

## Procedural sound effects and modifications

The candidate reference is silent. Its H.264 picture stream was copied without re-encoding from the prior task reference, preserving its 300 frames at 30 fps. The earlier added recording was removed. The picture is attributed to FrontierVideo Bench Team under CC BY 4.0. Container metadata and container SHA-256 can change when a stream is removed. The organizer's picture-stream check is recorded in `evidence/v3-video-stream.json`.

The separate audition cues were synthesized for OmniALE using deterministic code, with no third-party audio files, recordings, instrument samples, models, or tracks. Each audio file is recorded in `asset_register.json`. The procedural contributor declaration designates the new organizer-authored synthetic audio and its synthesis code CC0 1.0 to the extent that rights exist and the contributors have authority to waive them. See `evidence/v3-sfx-provenance.json` and `evidence/cc0-legalcode.txt`.

The current revision keeps the editable visual reconstruction objective and its attribution, removes music transcription/reconstruction, and adds sound design synchronized to visible contacts and movement. V3 candidate inputs contain neither the organizer's event annotations nor the reference generation code. The detailed source URLs, machine evidence and review files are organizer-only. The candidate receives `LEGAL-NOTICES.txt` and the original asset notices. Historic music-specific provenance remains in the preceding version's archive outside this release scope.

## Release scope

The package is for internal evaluation. Detailed source provenance does not grant a new license for archived evidence webpages, runtime packages, or candidate outputs. Preserve the upstream attribution and component licenses for any permitted redistribution. Human copyright approval and independent benchmark admission review are recorded only after receipt of actual signed evidence. See `release_scope.json` for current status.
