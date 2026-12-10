# Motion input guide

Start with the English instructions supplied with this task. They remain the authority for allowed implementation and supplied assets.

## Workflow

1. Run `node /workspace/materials/motion.cjs info` to inspect the declared format and frame clock.
2. Edit the native submission in the directory shown by that command.
3. Run `node /workspace/materials/motion.cjs check --submission <directory>` for the public format/type check.
4. Run `node /workspace/materials/motion.cjs preview --submission <directory>` and open its local URL.
5. Run `node /workspace/materials/motion.cjs render --submission <directory>` to produce the requested video from the editable source project.

Use public checks to confirm the project format and previews to inspect the rendered result.

## Inputs

- Reference: [reference.mp4](reference.mp4)
- Object table: [objects.json](objects.json)
- Annotation: [ANNOTATION-PROTOCOL.md](ANNOTATION-PROTOCOL.md)

## Identity and evidence

Use the supplied object or scene documentation for identities, members and copies. No boundary images or position hints are supplied. Follow the task instructions for the requested objects and scene content.

Keep the provided dependency manifest, lockfile, offline fonts and runtime assets. The original annotation and time-function rules remain in effect.

The public render command uses one render worker by default, so a one-core development allocation remains runnable without changing the pinned project manifest. This only controls throughput, not the video clock or quality.
