# EJJ Intent Recovery for supplied briefs

Value-Focused Thinking (VFT) · 14 December 2026 · [Evaluated skill](https://github.com/ejacklab/ejj-intent-recovery/tree/4895695418ad954eb86997257b72d64bd6c9a40e/src/skills/ejj-intent-recovery)

The skill recovers the practical goal from the user's request and supplied background.
It can answer a self-contained request directly. A missing observation about the world need not trigger a question.
The evidence graph is the primary output. The [earlier v0.1 release](https://github.com/ejacklab/ejj-intent-recovery/tree/46be469c45af482540715a509d6bf9338517a110) remains available at its original commit.

## When to use it

Give the skill a short request, a brief with an action prompt or the same material in named records.
The brief is sufficient when the supplied facts establish the intended result, scope and binding requirements.
Its length cannot establish sufficiency. The AI interprets the evidence. Node.js checks the resulting graph and builds the optional summary.

For example, the [sample brief](../../src/skills/ejj-intent-recovery/brief.json) says that back-row guests must be able to read the captions.
A current check confirms readability and the brief permits adjustment only if needed.
No adjustment is indicated. A signed report remains due before curtain time.
If the check were missing, the requirement would stay clear and the present readability would be unknown.

## Changes and compatibility

- Decision framing comes first. The skill follows evidence across the supplied record, checks corrections and tests what would remain unmet without new action or after perfect completion.
- The model preserves the difference between a settled outcome, a material limit on success and an open user decision. It checks whether apparently separate objectives can coexist.
- The graph adds the single-role `state` node for a material condition or qualification. It uses the same source IDs, explicit evidence and inference rules as other claims. Consumers that validate a closed set of roles must allow `state`.
- The graph helper adds `review.conditions` and `review.intentGaps`. Each contains node IDs. Follow the IDs to the claim, its references and the supplied source. The helper rejects empty source values.
- The optional `--v01` result keeps the original JSON shape. With a known result, material state qualifications accompany WHAT. They cannot alone lower the status or require a question. The summary does not preserve every graph relationship or check note.
- Existing graph packets with valid sources still work. Previously recorded results apply to the code at the commit in their logs.

## What this release does not cover

| Outside this release | Consequence for a caller |
| --- | --- |
| Context Discovery, automatic search and history retrieval | Supply the relevant conversation, records and decisions. A URL alone provides no evidence of its contents. |
| Persistent memory and cross-session updates | Provide the applicable records again. The revision helper compares two supplied packets only. |
| Establishing truth, completeness, freshness or authority of a source | The model can compare statements. It cannot certify the real-world state or authenticate the speaker. |
| Planning, selecting another solution, authorization or execution | An inferred purpose never cancels an explicit requirement or permits a change. Even a resolved result grants no authority. |
| Guaranteed recovery of hidden motives or robust long-context performance | Unsupported purposes stay open. The longest independent brief measured 398 words including the request. |

## Boundary for future Context Discovery

A future caller can use the graph as evidence for deciding whether to investigate further.
Consider which missing fact could change the goal, scope or obligation. Keep the claim ID and original source references.
A gap can be a missing reason that needs no question. A condition can matter for execution without changing intent.
Neither list is an automatic retrieval queue.

| Observed output | What it means for a future caller |
| --- | --- |
| Goal, reason and scope supported, no material gap | Return the interpretation directly. |
| Unknown delivery status, clear one-time exclusion | Keep that status open. The intended exclusion is clear. |
| Two programs share a name, no scope established | Preserve the requested exclusion. The missing fact is which programs it covers. Do not assume exactly one. |
| A correction conflicts with an earlier record | Preserve the source IDs and affected scope. Additional supplied evidence can reopen just those claims. |

If the caller later supplies relevant evidence, rerun interpretation from the updated brief.
A revision draft is never a final answer. No retrieval interface or memory store is implemented here.

## Evidence and known limitation

The [frozen study](../implementation/supplied-brief.md) met its bounded criteria.
The candidate passed 12/12 regression cases in both views, 8/8 independent graphs and 7/8 independent summaries.
The reviewer recorded no critical candidate error or paired loss.
The [case report](../../results/brief/report.md) preserves every verdict, including the T6 summary failure.

In T6 the candidate asked which programs the request covered. The graph retained both possibilities.
The summary used `PARTIAL` and left its alternatives empty. The reviewer expected `AMBIGUOUS` with alternatives under the original contract.
Consumers that rely on the alternatives array alone can miss open scope.
Read the question and gap as well. The status mapping needs further independent review before claiming full semantic compatibility.
No previous failed evaluation has been reclassified.

See the [installation guide](../../README.md#install-in-a-project), [runtime diagram](../design/intent-recovery-process-flow.md)
and [verification commands](../implementation/brief-verification.md).
