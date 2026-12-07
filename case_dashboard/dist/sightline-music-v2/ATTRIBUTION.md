# Sightline Music v2 — published dashboard and attribution

Published at the user’s request on2026-12-08. This is an organizer-facing experiment dashboard: reference stems and event comparisons displayed here were not available to the tested model. The hidden evaluator, reference solution project, full organizer bundle, model session/API logs and credentials are not part of this website export. Input inventory retains the64files actually given to the model. Videos and audio are the original checked artifacts, not re-encoded previews.

Source media and third-party assets retain their original licenses. No blanket license is asserted for all model-generated output. Original input legal notices are preserved byte-for-byte and describe their historical internal packaging scope; this separate notice records the later dashboard-publication request. No human scientific/copyright sign-off is fabricated.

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

## New music and task modifications

- Historical melody: **Ludwig van Beethoven, Ode to Joy**, public domain.
- Specific score consulted: **Peter Chubb**, Mutopia music ID `Mutopia-2009/08/05-528`.
- Source: https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=528
- Machine-readable score: https://www.mutopiaproject.org/ftp/BeethovenLv/ode/ode.ly
- The score header explicitly states `Public Domain`; its typesetter notice places the sheet music in the public domain. The transposed short melody excerpt does not copy lyrics, SATB accompaniment, a MIDI performance, page images or a commercial recording.
- Bass, drums, event arrangement, samples and audio synthesizer were newly produced for this task using computed sine waves and seeded noise. **No external recording, sampled instrument, SoundFont or backing track was used.**
- The existing new-audio notice applies **CC0-1.0 to the extent rights exist and the contributor has authority to waive them**. It is not a claim that AI owns copyright or a substitute for human sign-off.

Evidence: `audio-LICENSES.md`, `audio-rights-evidence.json`, `ode.ly`, `ode-piece.html`, `mutopia-legal.html` and `cc0-legalcode.txt`, all under `evidence/`.

Modifications comprise adding the synthesized music to the original silent visual reference, requiring audio events/individual tracks/mix/reproducible code alongside the original visual reconstruction, adapting material and submission paths, and integrating objective audio scoring with the original visual evaluator. Original visual/code/data licenses remain attached to their components. The augmented MP4 is **CC BY 4.0 for the visual component plus the conditional CC0 declaration for new audio**, never a blanket CC0 relicensing of the film. This dashboard publication was requested by the workspace user on2026-12-08; it does not assert third-party ownership or a human copyright sign-off.


Detailed archived evidence files mentioned above remain on the organizer server. Public source URLs are provided for provenance; this site does not redistribute archived third-party webpages. Full upstream Apache, CC-BY, CC0 legal texts and audio notices accompany this page under licenses/. Font and codec license notices remain beside the original64input files.
