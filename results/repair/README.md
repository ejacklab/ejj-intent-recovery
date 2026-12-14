# First repair of v0.1

This candidate failed the focused regression requirement. See [confirmation](../confirmation/README.md) for the later release decision.

Frozen criteria 5943d0c, skill 65b2a11, tested abe7260. Four isolated GPT-6 Codex batches with identical inherited defaults and one independent masked reviewer using the [host-assisted procedure](https://github.com/ejacklab/ejj-intent-recovery/blob/f9687a3d8cb4a00eca984c6c2ac80024b9c57d25/tests/README.md#host-assisted-calls). Progress tracked each batch and reviewer. The new four-case regression split retained historical inputs and applied corrected rubrics prospectively. The eight fresh tuples were independently authored and sealed before coding. No repeat of this validation set.

Focused uncertainty 3/4. D-V2 established a necessary travel constraint but described the speaker’s purpose as certain. D2, D-V3 and D-V4 passed. No paired candidate losses. Fresh fundamental and uncertainty scores respectively were literal 4 and 3, 666 7 and 5, prior 7 and 7, revised 8 and 8 out of eight. No candidate unsupported inference, unnecessary clarification or critical failure. All 26 deterministic tests passed. The separate semantic gate failed.

## Inspect the saved run

```sh
sha256sum -c tests/repair/frozen.sha256
node tools/progress.mjs results/repair/progress.jsonl
```

The [archived acceptance check](../../tests/README.md#replay-the-earlier-scores) returns exit code 1 for this run.
Match the order in [key.json](key.json) to [review.json](review.json) for each case.
