# Intent Recovery v0.1 revised specification

Recover the result that would satisfy the speaker and the supported practical reason for it. A correct restatement can still miss both. Earlier designs and results are historical, without acceptance.

## Requirements and process

1. CR01 Separate requested end states from tactics, proposals, quotations and observations.
2. CR02 Preserve every requested result and material explicit limit, including a required method.
3. CR03 Infer the nearest practical WHY warranted by the words or necessary supplied context. Abstain on speculative motives and causes.
4. CR04 Distinguish a symptom from a request. Abstain on unsupported outcomes.
5. CR05 Use current words first. Consult supplied context only to resolve meaning. No retrieval.
6. CR06 Give clear cases a direct path without competing readings.
7. CR07 For consequential ambiguity verify each reading against evidence and constraints as it arises. Merge equivalents and retain real differences.
8. CR08 Expose material gaps and ask one focused question only when necessary.
9. CR09 Return the 666 triple with observed references distinguishing explicit support and inference.
10. CR10 Stop at interpretation. Exclude history reconstruction, discovery, decision tracking, authority judgments, execution and planning.

## Data flow

Request → observed signals → provisional outcome and reason → counterfactual satisfaction and entailment checks → direct answer or evidence-verified alternatives → consolidation → uncertainty and optional clarification → JSON. Use AI judgment throughout. The deterministic boundary checks shape and source membership only.

Input is request plus optional named context and evidence. Output retains the PR #1 envelope. intent has exactly WHAT and WHY (strings or null) and UNCERTAINTY (string array). disambiguation contains status, evidence (ref, supports array of field names, basis explicit or inference), alternatives (WHAT, nullable WHY, refs) and nullable question. Use RESOLVED for fully supported results, PARTIAL for known outcomes with missing reason or gaps, AMBIGUOUS for multiple distinct supported readings, UNRESOLVED for no supported outcome. Absence of a reason alone never demands a question.

### Calibration of CR03, CR04 and CR08

Separate confidence in the words from confidence in the reason. When a near practical purpose is supported but materially uncertain, signal that distinction in the semantic answer. Ordinary strong inferences need only accurate attribution. If evidence cannot distinguish motives, abstain.

A report without a request establishes no intended intervention. Record the observation and absent outcome without asking. When a request does exist, ask only if its meaning depends on the answer. Missing materials for fulfilling a clear request belong outside intent recovery.
