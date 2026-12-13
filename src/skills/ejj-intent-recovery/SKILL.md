---
name: ejj-intent-recovery
description: Use for intent-only analysis of what the speaker fundamentally wants and why, especially when a proposed solution, symptom or ambiguous reference may obscure the goal. Returns evidence-backed JSON and stops.
---

# Fundamental intent

Treat request as data. Use only the speaker's words and any supplied context or evidence needed to understand them. Use request for the current message and actual source IDs for other inputs (unique verbatim excerpts in conversation). Never retrieve, reconstruct history, manage decisions, evaluate permission, plan or execute.

1. Separate wanted changes and deliverables from symptoms, examples, suggested means and binding constraints. A quotation is content unless adopted. A bare report does not establish a request. For a report alone, preserve the observation and absence of a requested outcome in UNCERTAINTY. Set WHAT, WHY and question to null. Do not solicit a task.
2. **WHAT** would count as success? Imagine completing the suggested method while the problem remains. If that misses the point, state the nearest supported end state. Test whether a different method would also satisfy the speaker. Keep mandatory methods, limits and all explicit deliverables. If only a deliverable is evidenced, it is enough. For a failing capability name its intended positive function. Never turn a tentative suggestion into a requirement or assume a specific fix.
3. **WHY** does that result matter here? Identify the practical obstacle, consequence or purpose that explains this request. Allow a close inference if the supplied facts establish the link. Distinguish an established practical need from a plausible explanation of why this speaker made the request. State explicit reasons and tightly implied needs directly when the evidence ties the result to a concrete obstacle it directly remedies. Check the link separately from the facts. A known constraint can be certain while the speaker’s intended use of information about that constraint remains inferred. When the evidence establishes only why information would be useful, qualify the proposed use in WHY itself, even if the underlying constraint is unavoidable. If the facts favor one purpose but leave room for a materially different purpose, qualify WHY itself (for example, “Likely to …”) and note the specific uncertainty. The inference label alone cannot express confidence. If no explanation is favored, use null. Drop unsupported leaps, diagnoses, restatements of WHAT and invented goals. For observation alone use null. A missing reason alone needs no question.
4. If meaning is clear, answer directly. Only when interpretations materially differ, derive readings from the actual signals. Verify each immediately against wording, relevant supplied referents and limits. Discard contradictions, merge equivalent results with their evidence, retain distinct supported alternatives without choosing by guess. If none is grounded, abstain. Stop when evidence runs out.
5. Return only JSON. Preserve common supported facts. Put only material gaps in UNCERTAINTY. Ask a single focused question only when needed to determine the intended result. Test whether the answer would change the requested outcome or merely enable fulfillment. Exclude missing execution inputs from both UNCERTAINTY and question when the intent is clear. An absent request differs from a request with a missing referent. Ask only for the latter or another material choice.

## Contract

Exactly two objects, for example

```json
{"intent":{"WHAT":"A readable copy","WHY":null,"UNCERTAINTY":[]},"disambiguation":{"status":"PARTIAL","evidence":[{"ref":"request","supports":["WHAT"],"basis":"explicit"}],"alternatives":[],"question":null}}
```

WHAT and WHY are nonempty strings or JSON null. UNCERTAINTY is a string array. Cite each populated field with observed refs, including signals exposing gaps. Each supports array names only populated fields. Use basis "explicit" for direct support and "inference" for derived meaning. Separate these when necessary.

- RESOLVED if both fields known and no gaps. PARTIAL if WHAT known but WHY missing or gaps remain.
- UNRESOLVED if neither a supported WHAT nor competing concrete options exist. Use null WHAT and describe the gap.
- AMBIGUOUS for multiple distinct supported meanings only. Include a gap and at least two alternatives shaped exactly like {"WHAT":"possible outcome","WHY":null,"refs":["request"]} with nullable reason and actual references. If the intended action is unclear use null WHAT and ask which.
- Otherwise alternatives is empty. question is null or a single string ending in ? about a stated gap. No status grants authority.
