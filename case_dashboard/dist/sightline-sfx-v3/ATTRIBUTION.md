# Public dashboard attribution and release scope

This public dashboard was published at the task owner's explicit request on2026-12-10. It presents the synchronized-Foley adaptation of FrontierVideo Sightline/Aqueduct, revision3.1.1. Publication authorization does not constitute independent human annotation sign-off or formal GPU benchmark admission.

## Original video, project and benchmark

FrontierVideo Bench Team, [FrontierVideo](https://github.com/FrontierVideo/FrontierVideo), pinned revision c638279c31cf778f13c7a6a9c93b70e03345f0bf, [Sightline task](https://github.com/FrontierVideo/FrontierVideo/tree/c638279c31cf778f13c7a6a9c93b70e03345f0bf/tasks/reconstruct-motion-art-sightline). Team-made media/prompts/data: CC BY4.0; team-written code: Apache2.0, per [upstream license declaration](https://github.com/FrontierVideo/FrontierVideo/blob/c638279c31cf778f13c7a6a9c93b70e03345f0bf/README.md#license). The original picture stream is preserved; prior added music was removed. Reference-output audio is newly arranged Foley. Model output is a code reconstruction and retains original asset attribution.

License texts: [CC BY4.0](legal/cc-by-4.0-legalcode.txt), [Apache2.0](legal/frontiervideo-APACHE-2.0.txt).

## New audio

Eight deterministic synthetic cues were created for OmniALE with no third-party recording, instrument sample or model weights. New organizer-authored synthetic audio is designated [CC0](legal/cc0-legalcode.txt), to the extent rights exist and contributors have authority to waive them. Both accepted water textures are disclosed in the organizer mapping. Candidate receives no semantic cue labels or target event times.

## Textures and fonts

Textures/HDRI: Poly Haven (Greg Zaal, Dimitrios Savva, Rico Cilliers, Rob Tuytel) and ambientCG (Metal009), CC0. Sources: [Venice sunset](https://polyhaven.com/a/venice_sunset), [rough concrete](https://polyhaven.com/a/rough_concrete), [marble01](https://polyhaven.com/a/marble_01), [concrete wall003](https://polyhaven.com/a/concrete_wall_003), [Metal009](https://ambientcg.com/a/Metal009).

Fonts: Inter, IBM Plex Sans/Mono, Source Serif4, Playfair Display and JetBrains Mono, SIL OFL1.1. Original authors and full OFL notices are retained beside each font under inputs/starter/public/fonts/ and in the exact submitted project ZIP. Basis/Draco codec notices, Apache2.0 and three.js MIT notices remain under inputs/starter/public/vendor/three/.

## Exact inputs and historical notices

The input ZIP and submission ZIP are exact frozen artifacts. Their internal-candidate notices and pending human-review fields are historical metadata, preserved byte-for-byte. This later public-dashboard authorization is recorded separately and does not fabricate human approval.

The [internal source audit snapshot](legal/SOURCES-internal-snapshot.md) explains the provenance investigation; its internal-package-relative evidence paths are historical references, not public download links. Only selected reports and displayed organizer reference media/events are published. The full hidden evaluator/reference-source package, credentials, API conversations and agent logs are not part of this site.

## Scores

Corrected result18.5785030223/100 (visual16.195051091, audio32.0847306331;85/15 weights). Original frozen score17.7490912576 is preserved. The sole post-delivery matcher repair gives mandatory contacts priority over optional neighbors; it was independently reproduced with synthetic tests. Both results refer to the same sealed model answer.
