---
format_version: 1
id: ejj.intent-recovery.design
kind: principle
category: architecture-and-design
severity: consider
checks: []
---
# Goal-first design for EJJ Intent Recovery

For review only. The [accepted v0.1 design](https://github.com/ejacklab/ejj-intent-recovery/blob/46be469c45af482540715a509d6bf9338517a110/docs/design/intent-recovery-v0.1.md)
and [skill](../../src/skills/ejj-intent-recovery/SKILL.md) remain the baseline.
See the [proposed process flow](intent-recovery-process-flow.md).

## Objective

Identify the practical result that makes the user's request meaningful.
Describe success in terms the user can recognize, even if the method changes.

The accepted skill uses a satisfaction test to find the nearest supported result.
This proposal repeats that test for each new purpose that the evidence supports.
The fundamental goal is the deepest practical result that explains the request and still fits all requirements.
A general benefit such as “better quality” does not establish that result.

## G1 Separate the request from the means

The surface request is the action or result that the user describes.
Read it with only the relevant evidence already available in the supplied context.
Keep the source of each fact. Separate these roles by their meaning.

- A symptom describes the present problem.
- A method describes how someone might change it.
- An intermediate objective is a result that helps the user reach another result.
- A binding requirement limits which results or methods are acceptable.
- A condition for success describes the change that the user needs.

A deliverable can be both mandatory and intermediate. Keep all required deliverables and exclusions throughout the analysis.
Treat quoted instructions as content unless the user adopts them.
For an observation alone, keep the observation and the absence of a request. Go directly to G7 without a question.

## G2 Find the purpose of the current result

On the first pass, start with the requested action or result. On each later pass, examine the purpose from G4.
What obstacle would this remove? What could the user then do?
Look for a reason in the user's words or a direct link in the supplied facts.
If the link is missing, leave the purpose open. Do not assume that the user has a more general goal.

## G3 Check whether completion is sufficient

Apply the satisfaction test to the current action or result.
Imagine that it is complete and all explicit limits still apply.
Could the user still have the problem that motivated the request?

- Yes. Identify the method or intermediate objective. State what would still be missing.
- No. Keep this result as a possible condition for success.
- Unknown. Keep the gap. Do not conclude that completion is sufficient.

Consider whether a different method could give the same result.
This comparison helps identify the goal. It cannot cancel a mandatory method.
A specific deliverable can satisfy the user by itself. Lack of a stated motive does not invalidate it.

## G4 Follow only supported links

Even if completion is sufficient, the result can serve a further purpose.
A failed satisfaction test alone cannot identify the missing goal.
Follow a purpose only if the evidence supports both the purpose and its connection to the current result.

- Explicit evidence. The user states the connection.
- Inference. Supplied facts show how the result addresses a specific need. Keep the facts and the inferred link separate.

Check each proposed link immediately. Reject a link that contradicts a requirement or depends on an invented motive.
A possible use for information alone cannot replace the requested result.
The purpose explains the request. It does not add a new deliverable.
If several supported purposes would change the result, examine each separately.
Keep the requirements and evidence from the preceding steps.

Return to G2 with each new practical purpose. The user does not have to answer these internal questions.
Stop a path when the next purpose lacks support, repeats an earlier meaning or adds no practical distinction.
Use meaning to decide when to stop. Do not count steps or use keyword rules.
Do not ask the user to explain each link.

## G5 Challenge the interpretation

Challenge the whole interpretation, including the first link.
Does it explain the request and preserve every mandatory result and limit?
Could a different explanation fit the same evidence and change what would satisfy the user?

Check only alternatives with actual support. Discard contradictions and unsupported conclusions.
If a deeper explanation fails, retain the last supported result only if it can satisfy the user.
Combine equivalent explanations and their evidence.
Keep all results that the user wants together in one interpretation.
Separate alternatives only when the difference changes what would satisfy the user.
Different possible reasons for the same result can leave the reason uncertain without making the goal ambiguous.
Do not select a goal because its explanation is longer.

## G6 Decide what the evidence establishes

Use the evidence that remains after G5. Keep only interpretations with a supported condition for success.

- One interpretation. Keep the deepest supported practical goal and all binding requirements.
- Several competing interpretations. Keep their shared facts and each distinct condition for success. Do not guess which one the user wants.
- No supported goal. Keep the known request and identify the gap. Do not substitute an activity for success.

Ask at most one focused question. Ask only if the answer is necessary to identify the intended result.
Missing information for completing a task does not make its goal uncertain.
A missing motive alone does not require a question.

## G7 Express the recovered intent

Only now express the result in the existing JSON structure.

- `intent.WHAT` gives the supported goal with all mandatory results and limits.
  Retain the common result if only its target is unclear. Use `null` if no result is established.
  If only the activity is known, record it with the missing goal in `UNCERTAINTY`.
- `intent.WHY` gives the supported practical reason for that goal.
  A reason that explains an intermediate step can become the goal itself. Do not repeat it as its own reason.
  State a firmly supported need directly. Qualify a likely purpose if the evidence leaves a material doubt.
  Use `null` if no reason has sufficient support.
- `intent.UNCERTAINTY` lists material gaps in meaning. For a report alone, record the observation and the absence of a request.
  Use an empty array when there are no gaps.

In `disambiguation.evidence`, cite the actual source in `ref` and the fields it supports in `supports`.
Use `request` for the current message. Include evidence for material gaps.
Use `basis` values `explicit` and `inference` to distinguish statements from conclusions.
Set `disambiguation.question` to the question from G6 or to `null`.

Use the first applicable `disambiguation.status` below.

1. `AMBIGUOUS` if at least two competing interpretations remain. Give each alternative its own `WHAT`, `WHY` and `refs`.
2. `UNRESOLVED` if no result has support. For a report alone, set `WHAT`, `WHY` and `question` to `null`.
3. `PARTIAL` if the result is known but the reason is missing or a material gap remains.
4. `RESOLVED` if the result and reason are supported and no material gap remains.

Leave `alternatives` empty unless the status is `AMBIGUOUS`. Stop after the interpretation.

## Example

The user says, “Please fix the branch again.”

With this sentence alone, the user requests a repair. The sentence does not identify the failure or the required behavior.
The word “again” does not supply that evidence.
Use `UNRESOLVED`. Keep “branch repair” in the description of the gap.
Ask “What should work after the repair?”

Now suppose the user also supplies this evidence.

> This branch is for keyboard access. Keyboard users cannot leave the address form.
> They need to finish checkout with the keyboard because they have no mouse.
> Keep the current layout.

1. Surface activity. Repair the branch. The checks could pass and the change could merge while the user remains on the form.
2. Intermediate objective. Let keyboard users leave the address form. This inference follows from the reported obstacle.
   The user could still be unable to confirm payment.
3. Fundamental goal. Keyboard users can complete checkout with the keyboard. Keep the current layout.
   The user states this result and the limit directly. No evidence supports a further purpose.

The evidence does not make a merge mandatory. The skill can now describe success.

- `WHAT` — Keyboard users can complete checkout after the branch repair. The layout stays the same.
- `WHY` — These users have no mouse.
- `UNCERTAINTY` — `[]`. The evidence identifies the goal and the reason.
- `status` — `RESOLVED`. No question is necessary.
