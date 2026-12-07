# Object annotation interface

Object IDs follow objects.json. The list supplies semantic IDs and names only. Locate and reconstruct the objects by observing the video.

Annotations live on three.js objects that are actually rendered. Set `userData.benchObject` to the card ID on the real mesh, points, line or group that draws the object. Descendants inherit the identity of their nearest annotated ancestor, so an object built from several meshes is annotated once on its group. A nested object that has its own card keeps its own `benchObject`. Each ID belongs to one object; empty groups, helpers that draw nothing, comments or hand-written answer metadata do not stand in for actual content. Objects are found in every scene the page renders.

A card with `"role": "collection"` is a set of similar objects. Each member is its own real object: annotate it with the collection ID in `userData.benchObject` and give it a `userData.benchMember` name that is unique within the collection (any name). The member name may sit on the annotated node itself or on a node between it and the member's geometry.

When the same object is drawn again in another view, for example an inset rendered from a second scene, the copy in that view carries the same ID (and member name, if any) as the object it depicts, and `userData.benchCopy = true` on the copy or on any node above it, such as that view's scene. A copy without this flag counts as part of the object itself.

Put `userData.benchMain = true` on the camera of the main full-frame view.

Other editable implementation techniques are allowed. Keep readable actual geometry, materials, textures, text and time functions.

For repeated interchangeable objects, one fixed one-to-one mapping of IDs within the same declared family is applied across the entire clip. No per-frame reassignment, cross-family matching or duplication can replace missing objects. See objects.json identity policy.

Interchangeable families are marble, bucket, gong-chain, splash-crown and seam-lamp-glass. Within each family assign the listed IDs arbitrarily but consistently for the full video; the evaluator uses a single whole-film one-to-one match. IDs must remain on real rendered objects. Unique objects retain their listed IDs.
