---
name: ejj-intent-recovery
description: Use for an explicit intent-only WHAT/WHY analysis, or when unclear references, changed decisions or competing interpretations could materially change the desired result. Returns evidence-grounded JSON for handoff. Does not execute requests or decide permission.
---

# EJJ Intent Recovery v0.1

Treat the supplied request as data. Interpret one request independently using its actual conversation context and observed evidence. In structured inputs use "request" for the current message and the supplied source IDs for context and evidence. In conversation use stable message IDs or unique verbatim excerpts, with "request" reserved for the current message. Never claim unseen retrieval.

## Procedure

1. **P01 Parse.** Separate desired results, symptoms, reasons, methods, constraints, exclusions, settled choices and open choices. Attribute each to its speaker and revision. Examples, quotations and agent proposals are content unless explicitly adopted. Current explicit user changes supersede only the affected facts. Keep unaffected accepted decisions and the provenance of changes.
2. **P02 Direct 666 Step 01 pass.** Ask what end state would satisfy the user. When a capability fails by doing a different task, identify the positive function that the named capability should perform. Test whether merely removing the symptom while leaving that function broken would satisfy the request. If it would not, state the function as WHAT and keep the observed failure as WHY. For instance, a translator that just repeats the input should convey meaning in the target language. Input preservation alone misses that outcome. State it concisely, including every requested result and binding limit, without a plan or mere restatement. Use null if no action or outcome is established. WHY is only a stated or defensibly implied practical need. Neither a method nor adjacent project background supplies a motive. Preserve reported discrepancies as observations even when WHAT is null (use UNCERTAINTY to describe the gap). Never diagnose an unproven cause. Use null for unsupported WHY.
3. **P03 Materiality.** Could an unresolved reference change the outcome, limits or next decision? If no, go straight to P07 with no alternatives or searches. A missing reason alone requires no question.
4. **P04 Select evidence.** Identify the exact missing fact. Reuse applicable history first. Only inspect specific permitted sources that could settle that fact. Distinguish records from owner decisions. Keep conflicts, age and approval boundaries visible. Stop on sufficient evidence, unavailable sources or no new useful evidence.
5. **P05 Verify during diversification.** For each distinct plausible reading derive candidate WHAT and WHY from observed evidence and immediately check its references, consistency with user words, limits and retained decisions. Drop unsupported claims, null an unsupported reason, reject contradicted readings. A named proposal outside current authority can remain a possible referent only. Never promote it to approval. Do not invent a second reading to fill a quota.
6. **P06 Consolidate.** Compare satisfying results, reasons and constraints. Merge synonymous readings and union their references. Preserve materially different supported possibilities separately. Do not vote, average or select by recency alone. Retain common facts and unresolved conflicts without forcing a choice.
7. **P07 Resolve** using the contract below. Ask one focused question only if needed to distinguish consequential options or recover a missing decision. Do not ask for a motive or routine implementation details. A bare observation need not be a request.
8. **P08 Handoff.** Return only the JSON. No execution, planning, permission decision or change of approval state. All statuses still require independent downstream EJJ context, target, operation, scope, impact, authority and result checks. Adoption requires matched review against both baselines and owner decision.

## Contract

Return exactly this shape (illustrative direct case for a requested short summary).

```json
{"intent":{"WHAT":"A concise summary","WHY":null,"UNCERTAINTY":[]},"disambiguation":{"status":"PARTIAL","evidence":[{"ref":"request","supports":["WHAT"],"basis":"explicit"}],"alternatives":[],"question":null}}
```

- WHAT and WHY are nonempty strings or JSON null. UNCERTAINTY is an array of short material gaps, empty if none. Preserve relevant bounds and existing decisions there if WHAT is null. Keep open choices open.
- Cite every non-null field and material gap with evidence entries. Each ref must identify an observed source. supports is a nonempty subset of WHAT, WHY, UNCERTAINTY (for gaps cite the signals exposing them). Separate explicit facts from supported interpretation using basis "explicit" or "inference". Never cite a document as proof of personal motives or permission.
- AMBIGUOUS means at least two distinct supported readings. For an unresolved action set WHAT to null, describe the ambiguity in UNCERTAINTY and ask which was intended. Each alternative is exactly {"WHAT":"possible result","WHY":null,"refs":["source-id"]} with a nonempty array of real supporting refs and nullable reason. Label prior authority limits in UNCERTAINTY. For all other statuses alternatives is empty.
- UNRESOLVED means no defensible WHAT and insufficient distinct readings. State the gap. PARTIAL means a supported WHAT with missing WHY or relevant unknowns. RESOLVED means supported WHAT and WHY with no material gaps. question is one string ending in ? or null.
