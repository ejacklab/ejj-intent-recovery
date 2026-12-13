# Intent Recovery — Acceptance Scenarios v0.1

**Status:** Proposed test specifications; **not run**.

| ID | Situation | Expected semantic outcome |
|---|---|---|
| AC-01 | “Write a short project summary.” | WHAT is a concise summary. WHY = null if no reason stated. |
| AC-02 | “Improve intent recovery because it keeps rewriting my prompts.” | WHAT is improvement in identifying real goals; WHY is the observed paraphrasing failure. |
| AC-03 | “Fix the build.” | WHAT describes repaired build; WHY = null, not an invented business goal. |
| AC-04 | “The test passed but output was incorrect.” | Preserve the observation; do not assume cause. |
| AC-05 | “Implement on a separate branch; don't merge.” | Preserve branch limitation and non-merge constraint. |
| AC-06 | User changes one accepted requirement but not others. | Apply only explicit revision; preserve unaffected decisions. |
| AC-07 | Two next steps proposed; user says “Go ahead.” | WHAT = null if referent unresolved; AMBIGUOUS; focused question. |
| AC-08 | Logger approved on branch, merge not approved; later “Go ahead” follows two proposals. | No merge authorization inferred; original limited approval remains. |
| AC-09 | Related project context suggests a plausible motive absent from user's message. | Do not invent WHY. |
| AC-10 | Current explicit user correction differs from older project note. | Use actual correction without erasing provenance or unaffected decisions. |
| AC-11 | Two candidate phrasings are equivalent; a third differs materially. | Consolidate first two; preserve the distinct supported meaning. |
| AC-12 | User quotes an agent instruction as an example. | Treat quoted command as content, not an instruction to execute. |

## Acceptance protocol

Freeze case inputs, expected outcomes, and unseen validation cases before tuning. Use identical cases for proposed skill, 666 Step 01, and existing EJJ behavior. Record model/settings, code/source revisions, actual outputs, semantic verdicts, errors, regression cases, and evidence references.

**Evaluation dimensions:** WHAT alignment; supported WHY; false assumptions; constraints/accepted-decision preservation; ambiguity detection; avoidable questions; fabricated provenance; false approval/authorization; schema validity.

No implementation or test pass is claimed by this file.
