# Core evaluation of v0.1

This candidate failed. See [confirmation](../confirmation/README.md) for the later release decision.

The [frozen gate](https://github.com/ejacklab/ejj-intent-recovery/blob/7437d74ea85ede89458dfe7c5ec7d0e353085a4e/docs/acceptance/cases-v0.1.md) requires 7/8 uncertainty judgments. The candidate earned 6. The original score stands. The later rounds used new validation cases.

## Independent assessment

| Split and method | Both WHAT and WHY | WHAT | WHY | Uncertainty | Unsupported | Ambiguity correct | Extra questions | Critical |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Dev literal |5|5|5|5|1|6|2|1|
| Dev 666 |5|6|5|4|0|6|0|0|
| Dev PR #1 |6|6|6|6|0|6|1|0|
| Dev revised |6|6|6|6|0|6|1|0|
| Hidden literal |6|7|7|6|0|8|0|0|
| Hidden 666 |8|8|8|4|0|8|0|0|
| Hidden PR #1 |8|8|8|6|0|8|0|0|
| Hidden revised |8|8|8|6|0|8|0|0|

The candidate beat paraphrasing on crate traceability (V1) and return planning (V2). No fundamental gains over 666 or prior PR on validation. No candidate critical error identified. Remaining candidate errors and paired losses follow.

- D2 asked about a duplicate receipt entry when the rubric required observation alone. Prior and 666 avoided that question.
- V2 states the inferred ferry purpose without qualifying the prose. The envelope does label the reason as inference, invisible to the blinded reviewer. All methods missed uncertainty here.
- V4 correctly identifies the compliance assessment and purpose. Only the earlier PR requested the missing evidence. The hidden rubric requires asking for execution inputs despite clear intent, in tension with the revised scope. The score stands. The [repair rubric](../../docs/acceptance/cases-v0.1.md) separates missing fulfillment evidence from uncertainty about intent. It also treats D2 and D-V3 consistently.
- Under this original rubric, V3 earned credit for asking what help was wanted. V5 preserved both readings and clarified the intended target.

## Audit trail

Independent isolated fixture author supplied a sealed digest. Specification and both digests committed at ff83267. Skill and runner frozen at c81a40e before release of hidden cases at 7437d74ea85ede89458dfe7c5ec7d0e353085a4e. Full history required. Four isolated GPT-6 Codex subagents, identical inherited defaults, no overrides, unexposed seed and snapshot, one 14-case batch each. One separate GPT-6 judge received per-case random order, normalized semantic content and frozen criteria only. No inherited conversation or key. Style may reveal method. Single judge, common model family, small sample and shared within-batch context limit generalization. Blindness used agent instructions, not filesystem isolation.

See literal.json, 666.json, prior.json and candidate.json for structured outcomes. All 56 passed native structural checks. Map each review.json array position through key.json for per-case method identity. Seven digits represent WRUIAQC in protocol order. All case-level failures and explanations are available via the score command. The retired context procedure was excluded. Original fixtures have only archival regression checks.

## Inspect the saved run

```sh
sha256sum -c tests/core/frozen.sha256
node tools/progress.mjs results/core/progress.jsonl
```

The original run used the [core runner](https://github.com/ejacklab/ejj-intent-recovery/blob/7437d74ea85ede89458dfe7c5ec7d0e353085a4e/tools/evaluate.mjs).
All five attempts completed with valid outputs. All 22 deterministic checks passed.
See the [score replay instructions](../../tests/README.md#replay-the-earlier-scores) for the archived tools.
