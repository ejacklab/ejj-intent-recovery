# Decision framing in nine waves

This study starts at [the graph candidate](https://github.com/ejacklab/ejj-intent-recovery/tree/1a21fb972aeb73e2bc3a7c159597c272f548f272).
The question is whether framing the situation first helps the model recognize the user's intended result.
Stop after a design and a small comparison. Keep the packaged skill, graph code, historical evaluations and release unchanged.

| Wave | Limited change | Review before proceeding |
| --- | --- | --- |
| 1 | Freeze this protocol and the case pairs. | Verify source revision, distinct IDs and checksums. |
| 2 | Define how the frame follows evidence across time. | A correction overrides only the affected claim. |
| 3 | Assess the current state, no new action and perfect completion. | Keep obligations when a need is already met. |
| 4 | Check the scope of each interpretation. | Retain compatible outcomes and respect real exclusions. |
| 5 | Connect the frame to the existing graph and redraw the runtime flow. | Trace a changed frame, an unresolved scope and a settled request. Render the diagrams. |
| 6 | Insert a framing instruction in a temporary copy for the experiment. | Verify the only difference is the inserted text. Use the same graph checker. |
| 7 | Run a matched comparison. | Log each call and freeze the responses before scoring. |
| 8 | Review graphs and summaries separately. | Report each loss, gain and unchanged miss. Inspect the sources for disagreements. |
| 9 | Decide what the evidence supports. | Publish findings and limitations. Stop before integration. |

## Frozen comparison

Use [12 cases](cases.json) with identical inputs in both arms. H1, N, B and W repeat V3, V6, V1 and V4
from the [previous holdout](../../tests/vft/holdout.json). F uses V4 from the [confirmation cases](../../tests/vft/confirmation.json).
The other seven are author-written probes. They include related inputs with different background.
They are visible to the designer. This is a diagnostic comparison with no release threshold.

Use one fresh model session per arm with the same inherited settings and identical tools.
Use one fresh reviewer per view. Randomize the order of the two answers separately for each case and view.
Reviewers receive the evidence, criteria and answers without method labels.
Score the native graph first in the analysis. Report the optional v0.1 summary separately.
A pass requires all material points in the case criterion, faithful intent, retained binding conditions,
no invented outcome, no forced choice and no unnecessary clarification.
Accept concise equivalents. Only require a question where the criterion requires one.
A gap in execution alone must not become a question about the intended outcome.
Explain failures. Count passes out of 12 and paired gains and losses for each view.
Track malformed batches separately. No score for an incomplete pair.
Do not tune the intervention on these results or change past scores.
