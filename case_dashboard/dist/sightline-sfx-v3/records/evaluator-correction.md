# Evaluator correction v3.1.1

The previous frozen instant-event matcher allowed an optional nearby water contact to consume a candidate that satisfied a mandatory contact. An independent auditor reproduced the false negative on synthetic inputs without inspecting the model answer or score. The patch matches required events first, then optional events against residual candidates.

This correction was made after the model delivered. It is not presented as the model's original pre-run frozen evaluator. The original v3.1.0 frozen package, model answer, original result and integrity receipt are retained in the sibling historical experiment. The corrected score is a regrade of the same sealed answer, not a second model attempt.

No candidate input, model output, scoring weight, timing tolerance, sound-category mapping, ground truth or visual scorer changed in this repair. Fourteen generic regressions passed. Both old and corrected scores are shown on the board.

Reference sound-category equivalence for the two generated water textures was fixed before the successful model tool session, separately from this post-run matching repair.

Human A/B approval and formal GPU Docker validation remain pending. Status is prelabeled.
