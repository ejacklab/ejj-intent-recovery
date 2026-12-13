---
format_version: 1
id: ejj.intent-recovery.design
kind: principle
category: architecture-and-design
severity: consider
checks: []
---
# Goal-first design for EJJ Intent Recovery

Proposal for review. The [accepted v0.1 design](https://github.com/ejacklab/ejj-intent-recovery/blob/46be469c45af482540715a509d6bf9338517a110/docs/design/intent-recovery-v0.1.md)
and [skill](../../src/skills/ejj-intent-recovery/SKILL.md) remain unchanged.
See the [six-step process flow](intent-recovery-process-flow.md).

For the later Value-Focused Thinking proposal, see the [structure comparison](vft-structure-comparison.md),
[evidence loop](vft-intent-loop.md) and [case diagrams](vft-case-traces.md).
That proposal keeps the original evidence open through the investigation and removes the four initial questions in G2.

## Objective

Find the practical change that would satisfy the need behind the user's words.
A user can describe a problem without asking for a remedy.
A user can also specify a remedy without explaining the problem.
Investigate the need in both cases.

The fundamental goal is the deepest practical result that the evidence supports.
Describe who needs to achieve what and under which conditions.
Keep each known request even if the evidence does not establish that goal.

Trace the action to its purpose. Then check the original action against that purpose.
This separates the condition for success from the assumption that the requested action will meet it.

## G1 Read the evidence without classifying the message

Read the user's words and the relevant evidence already supplied.
Keep the source, speaker and limits of each statement.
Treat a quotation as content unless the user adopts it.
Give observations, complaints, symptoms and instructions the same next step, G2.

## G2 Investigate the motivating need

What problem, unmet need or desired change could explain these words?
Look for evidence that connects the words to a need. Keep assumptions separate.
Separate four questions.

- What did the user say? Keep the observation separate from any proposed cause.
- What did the user ask someone to do? Keep any required action, method, deliverable or limit.
- What problem could explain the message? Identify the words or facts that suggest it.
- What result would satisfy that need? Describe a change the user could recognize.

These are internal questions. Leave a question open if the evidence is insufficient. A possible explanation is a hypothesis.
An implied need can have support even when the user gives no instruction.
A desired result does not imply a request for a particular remedy.

## G3 Trace the result toward the fundamental goal

Start with the requested action or a possible result from G2.
If neither is available after the inquiry, pass the gap to G4.
For each meaningful result, apply the satisfaction test.

Assume that this step succeeds. Could the underlying need still be unmet?

- Yes. Treat the step as a means or an intermediate objective. Identify what would still be missing.
- No. Keep the result as a possible goal if the evidence explains why it meets the need.
- Unclear. Keep the gap open. A lack of evidence against the step does not establish success.

In each case, look for a deeper practical purpose.
Check both the proposed purpose and its connection to the current result.

- Explicit support means the user states the connection.
- An inference needs supplied facts that explain how the result addresses the need.
  Keep the facts separate from the conclusion.

Follow each supported link that changes the condition for success.
Repeat the satisfaction test for the new result. A failed test alone supplies no evidence for the next link.
Stop each path when the next link lacks support, repeats a meaning or adds no practical distinction.
Do not use keyword rules, a fixed depth or repeated questions to the user.

## G4 Preserve partial knowledge

Keep the known request, requirements and evidence separate from the possible goal and remaining gaps.
Do not discard an explicit result when a deeper explanation fails.
A method can be mandatory and still be insufficient.
Keep an explicit requirement even if another method could meet the same need.
A specific deliverable can itself satisfy the user.

Distinguish an unknown goal from an unknown reason for a clear goal.
For example, a request to repair a branch identifies the activity.
It does not, by itself, identify what must work after the repair.

## G5 Challenge the interpretation

Check the proposed goal and each link against the user's words, the supplied facts and every binding requirement.
For an inferred goal, identify which facts support it and how the result would meet the need.
Could a different explanation fit the same facts and change what would satisfy the user?
Apply G3 and G4 to any such alternative that has evidence and has not yet been examined.

Reject unsupported links and conclusions that depend on them.
If a deeper link fails, keep an earlier result as a goal only if it satisfies the need.
Count the supported interpretations of success. Do not count the steps on one path as different goals.
Combine equivalent interpretations and their evidence. Keep jointly required results together.
Different reasons for the same result do not by themselves create competing goals.

- One supported interpretation. Keep the deepest practical goal and all requirements.
- Several materially different interpretations. Preserve the common facts and each distinct condition for success.
- No supported interpretation of the goal. Retain any known request and identify the gap.

For each supported goal, go back to the original request.
The purpose may now be clearer than it was on the first pass through G3.
Assume perfect completion of the requested action. Look for a condition that would still prevent success.

- If the evidence supports such a condition, completion alone does not establish success.
- If the evidence shows that completion meets the full need, the action can be sufficient.
- If the link is unclear, leave sufficiency open. Do not report a hypothetical failure as a fact.

Check a second assumption. Could the user achieve the same result without this method?
If so, the method is one possible means. Keep it if the user requires it.
If no action was specified, assess the goal on its evidence alone.
Different ways to meet one need do not create different user intentions.
Stop at the condition for success. Do not select a solution.

Only now can a statement count as an observation alone.
That conclusion requires both a missing request and insufficient evidence for a goal.

Ask at most one focused question. Ask only if the answer is necessary to identify the intended result.
If the action is unclear, ask which action the user means. If only the target is unclear, ask which target.
Do not ask for a task after a bare observation. A missing reason alone needs no question.
Exclude missing materials that affect only the ability to produce a clear result.

## G6 Express the result

Keep the two objects and field types of v0.1. No new field is necessary.
The wording of `WHAT` distinguishes a supported goal from an activity that the user requested.
The specific gap in `UNCERTAINTY` explains what remains unknown. The status alone cannot make that distinction.

- `intent.WHAT` states the supported goal first. Keep mandatory results, methods and limits distinct from that goal.
  If the goal is unknown, state any known requested result as a request. Describe the missing goal in `UNCERTAINTY`.
  For competing goals, keep only the supported common result or request. Use `null` if neither is known.
- `intent.WHY` gives the supported practical reason. Do not repeat the goal or substitute a symptom for a reason.
  State a strongly supported need directly. Qualify a likely purpose if a material doubt remains.
  Use `null` when no reason has sufficient support.
- `intent.UNCERTAINTY` lists material gaps in meaning. For an observation alone, preserve the observation and the missing intent.
  Use `[]` when no gap remains.

In `disambiguation.evidence`, cite the source in `ref` and the fields it supports in `supports`.
Use `request` for the message and actual source IDs for other evidence.
Use `basis` values `explicit` for statements and `inference` for conclusions.
Cite the evidence for each populated field, including signals that expose a gap.

Use the first applicable `disambiguation.status`.

| Status | Condition |
| --- | --- |
| `AMBIGUOUS` | Two or more supported interpretations require different results. |
| `UNRESOLVED` | Neither a goal nor a requested result has support. |
| `PARTIAL` | A requested result is known but its goal is unknown, or a known goal lacks a reason or has a material gap. |
| `RESOLVED` | The goal and reason have support and no material gap remains. |

For `AMBIGUOUS`, record the difference in `UNCERTAINTY`.
Give each alternative its own `WHAT`, nullable `WHY` and source list (`refs`).
Otherwise set `alternatives` to `[]`. Set `question` to the single question from G5 or to `null`.

## The bridge and the branch

The chief asks for a stronger steel bridge because the wooden bridge keeps breaking.
The chief then explains why villagers cross the river and why delays matter.

| Question | Village | This project |
| --- | --- | --- |
| What action did the user request? | Build a stronger steel bridge. | Fix the branch. |
| What would that make possible? | Patients can cross the river reliably. | Users can receive the corrected software. |
| What would satisfy the need? | Patients can reach appropriate treatment quickly and reliably, including in emergencies. | Users can achieve the original objective with the software. |
| What could still go wrong? | The bridge works, but a flooded road delays the ambulance. | The checks pass and the change merges, but the software still fails the user. |

The chief says that a two-hour journey would leave the problem unsolved.
The journey time is a counterexample. It does not set an acceptable time limit.
The flood scenario shows why a reliable crossing alone cannot guarantee access to care.

The chief's statements support the goal of timely, reliable access to treatment.
The hospital is across the river and some patients need urgent care.
If patients could obtain the same care without crossing the river, the medical need would still be met.
Keep the request for a steel bridge. If the chief also needs the bridge for a separate purpose, preserve that requirement.
There is no need to compare transport options to identify the goal.

For this project, “working software” still needs a concrete meaning.
Suppose a change to Intent Recovery passes every check and merges.
If the skill still identifies bridge construction as the chief's entire goal, the change has failed its purpose.
The skill must identify timely access to treatment and retain the explicit request for a steel bridge.
The chief's explanation supplies the evidence for this distinction.

## Example 1 Branch repair

> Please fix the branch again.

- Evidence. The words request a repair. “Again” gives no description of the original objective.
- Link. A repair might help deliver a working solution. No supplied fact identifies the behavior that would make it work.
- Satisfaction test. A change could pass its checks and still fail to solve the original problem.
  The request specifies neither a check nor a merge.
- Decision. Preserve the requested repair. The fundamental goal is unknown. The missing goal determines what counts as a successful repair.

```json
{
  "intent": {
    "WHAT": "The user requests a repair to the branch.",
    "WHY": null,
    "UNCERTAINTY": ["The original goal and the behavior the repair must restore are unknown."]
  },
  "disambiguation": {
    "status": "PARTIAL",
    "evidence": [
      {"ref": "request", "supports": ["WHAT"], "basis": "explicit"},
      {"ref": "request", "supports": ["UNCERTAINTY"], "basis": "inference"}
    ],
    "alternatives": [],
    "question": "What should work after the branch repair?"
  }
}
```

## Example 2 Cancelled orders

> The sales report still includes cancelled orders.

- Evidence. The user reports that the orders remain in the report.
  “Still” suggests an expectation but does not specify a reporting rule.
- Link. The user might need an accurate sales report. Inclusion in the report does not establish inclusion in sales totals.
- Satisfaction test. Removing the orders would change what appears. The message gives no basis for deciding whether that would make the report accurate.
- Decision. Neither a correction nor a specific reporting goal has sufficient support.
  Possible remedies alone do not establish competing goals.

Use `UNRESOLVED`. Set `WHAT`, `WHY` and `question` to `null`.
Record in `UNCERTAINTY` that cancelled orders still appear and the intended treatment is unknown.
The observation is explicit. The possible concern about accuracy remains a hypothesis.

## Example 3 Toy bins

The [supplied message and teacher log](https://github.com/ejacklab/ejj-intent-recovery/blob/46be469c45af482540715a509d6bf9338517a110/tests/repair/hidden.json#L22-L27)
give the evidence for this example.

> Put a big photo of the matching toy on the front of every bin.

> At cleanup the toddlers keep bringing toys to me to read the words on the bins for them. They can all match objects to pictures.

- Evidence. The message specifies the photo, size, location and coverage. The teacher reports both the difficulty and the children's ability.
- First link. A matching photo lets a child compare a toy with a picture.
  Even with every required photo in place, a child could still need help to select a bin.
- Next link. If a child can match a toy to its bin, the child can select the bin without help to read the label.
  This meets the need because the child no longer needs the teacher to read the words.
- Challenge. Decoration alone would not explain both facts in the log.
  The evidence supports independent bin selection. It gives no further practical purpose.

Use `RESOLVED`. No material uncertainty remains about intent. No question is necessary.

- `WHAT` — Toddlers can identify the correct bin without help to read the label.
  Each bin must have a large photo of the matching toy on the front.
- `WHY` — The children currently depend on the teacher to read the bin labels at cleanup.
- `UNCERTAINTY` — `[]`. The goal describes the desired result. It does not predict that the photos will work.

Cite `request` for the explicit photo requirement and `teacherLog` for the reported obstacle.
Mark the goal as an inference from both sources.
