# Confirmation of the released v0.1 skill

The skill passed the frozen criteria. This decision covers the [v0.1 instructions](https://github.com/ejacklab/ejj-intent-recovery/blob/46be469c45af482540715a509d6bf9338517a110/src/skills/ejj-intent-recovery/SKILL.md) only.

The [criteria](../../docs/acceptance/cases-v0.1.md) were fixed at 5943d0c. The [original 6/8 uncertainty failure](../core/README.md) and [failed first repair](../repair/README.md) stand. The second repair distinguishes the certainty of a constraint from the likelihood of the speaker's purpose. An independent author sealed the new fixture digest at cc4aec3 before implementation a2a4271. The runner tested 1bd926785af62e4a5bf9b6cb0775fe79d27375a1 after fixture release. No subsequent change to the skill, inputs or thresholds.

| Fresh cases | WHAT | WHY | Both | Uncertainty | Ambiguity | Unsupported | Extra questions | Critical |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Paraphrase |7|4|3|6|6|0|0|0|
| 666 Step 01 |8|6|6|6|6|0|0|0|
| Previous 8f1f24b |8|7|7|8|8|0|0|0|
| Fixed |8|7|7|8|8|0|0|0|

- V1 was the only candidate miss. The photo request specified gaps and the intended appearance. The answer reused the reported gaps as WHY. The rubric required null. The reviewer marked a reason error, with no invented fact or critical inference. All four methods missed WHY here.
- No paired candidate loss. The previous version tied on fresh cases. This small sample cannot establish general superiority.
- Focused D2 and D-V3 retained observations without soliciting tasks. D-V2 qualified likely return planning in WHY and identified the unresolved use of the information. D-V4 correctly omitted missing repair records from intent uncertainty. Across all dimensions the fixed skill passed 4/4 focused cases, previous 2/4, 666 and literal 0/4. V IDs prefixed D- in this split refer to the original benchmark.

## Audit and reproduction

Four fresh GPT-6 Codex subagents with identical inherited defaults, no history or settings overrides, each answered one batch of four focused and eight unseen inputs. A fifth isolated reviewer saw only case text, rubrics and normalized answers shuffled separately per case. The reviewer had no mapping or source labels. Isolation was by instruction, with possible stylistic clues. One judge, common model family, no controlled seed and a shared batch per method limit generalization. No candidate tuning on confirmation. All 48 outputs passed native structure checks independently of semantics.

The runner used the [host-assisted procedure](https://github.com/ejacklab/ejj-intent-recovery/blob/f9687a3d8cb4a00eca984c6c2ac80024b9c57d25/tests/README.md#host-assisted-calls). Source 666.md was verified against its pinned digest. Each model dispatch had one attempt ID, including review. All five finished valid. No skipped or outstanding calls. Files literal.json, 666.json, prior.json and candidate.json contain parsed case answers. Match review.json positions to key.json for individual verdicts. The scorer reports every miss in WRUIAQC order per the protocol.

Run these commands from the repository root to check the fixtures and inspect the progress log.

```sh
sha256sum -c tests/confirmation/frozen.sha256
node tools/progress.mjs results/confirmation/progress.jsonl
```

The original deterministic suite passed 30/30 checks, including failure and interruption handling.
The evaluation agents used the skill directly. Installation verification used a temporary project.
See the [score replay instructions](../../tests/README.md#replay-the-earlier-scores) for the archived tools.
