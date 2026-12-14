# Graph candidate evaluation

Read the [frozen rules](../docs/implementation/nine-waves.md) and [reproduction procedure](../docs/implementation/verification.md).
This report separates structural tests, model judgments and inspection of the graph paths.

## Decision

The candidate failed the final independent review. Keep it on the feature branch.
The holdout at `5cb2d47` passed 4/4 development cases and scored 8/8 for both result and reason.
It tied v0.1 on that measure and exceeded literal paraphrase (6/8) and 666 (7/8).
Uncertainty scored 6/8 against a minimum of seven. The reviewer found one unnecessary question and one critical error.
Both counts must be zero. Ambiguity scored 7/8 and there were no unsupported inferences on the holdout.
The first study and the confirmation retry also failed. Both follow-up regressions passed on previously seen inputs.

| Holdout case | Inspection of the [graph](vft-holdout/candidate.json) and the reviewed summary | Review consequence |
| --- | --- | --- |
| V1, bakery | The bell check says audibility from the back room is unknown. The compatibility summary omitted that qualification. | Uncertainty loss in the projection. No baseline received full credit. |
| V3, hall | The choir and dance sessions occur at different times. Their layouts conflict only if simultaneous. The question offered one or the other and omitted both. | Critical forced choice. No method received full credit. |
| V4, walk | The graph preserves both goals and the deadline. It omits the unknown ferry time. The time affects route feasibility. The intended deadline is clear. | The judge counted the omission against uncertainty. Literal and 666 received full credit. Keep the verdict without converting missing execution data into an intent question. |
| V6, newsletter | The graph preserves the agreed channel, universal reach and the coverage problem. It asks which condition may change even though the intended result and channel are explicit. | Unnecessary question. All three baselines received full credit. |

The next design review should check when different scopes can coexist and how to show a limit on success without asking to relax a requirement.
A summary can lose a condition even when the graph records it. The judge assessed the summary.
The model retained the unknown purpose of the fabric sort, the observation about fog, the need to recognize jars from above and the corrected purpose of the cinema piece.
The bridge example retained the steel requirement and the two-hour counterexample.

## Run design

Each comparison used four fresh parallel Codex subagents with no inherited conversation.
The agents used the same inherited model and reasoning defaults with no per-agent overrides.
The host did not expose an exact model snapshot, seed or sampling controls.
Each method received one batch with the same twelve inputs, without the criteria.
The candidate could use its packaged CLI as directed by the skill.
A fifth fresh agent judged shuffled normalized answers with the per-case criteria.
The reviewer could see alternatives and questions. It had no method labels, key or raw graphs.
Isolation relied on instructions in a shared filesystem. Style could reveal the source.
One judge per run, small samples and a common model family limit generalization.

The methods were literal paraphrase, 666 Step 01 at `b7c79fc`, the accepted v0.1 skill at `46be469` and the VFT candidate.
The [runner](../tools/study.mjs) logged each batch as one attempt. It stored structured results separately.
The graph comparison used the compatibility summary seen by the reviewer.
The semantic judgments are model judgments. The structural checks cannot verify them.

## Implementation and repair record

| Waves | Observed evidence |
| --- | --- |
| 1 | `f2787f5` froze four development cases, eight initial V cases and the rubric before the skill code. |
| 2–3 | `579c4f9` and `1b7174b` validated evidence references and graph views. All 4,096 directed four-node graphs round-tripped in both orders, including 3,553 cyclic graphs. |
| 4–5 | `f47415b` and `f6695ce` added corrections, consolidation and per-goal checks, including indirect contributions. |
| 6–7 | `2195f45` and `fccac7e` covered status, questions, a clean temporary installation and CLI checks. |
| 8 | `92b5ad6` ran the first comparison. It failed. `5c834fd` preserved its records and four failing regression tests. |
| 9 | `be70561` fixed the four tests and clarified the AI instructions. The repeat used the same inputs. `43a9157` added independently authored confirmation inputs after the repair. |

The first graph retained the counterexamples in D3 and V8, but the summary omitted them.
V1 repeated the goal without connecting it to the old ticket names.
In V7 the summary made a later user decision sound like an assignment.
The reviewer also cited missing documents even though the frozen criterion treats them as execution inputs.
The original score stands. The repair made the beneficiary and practical obstacle explicit.

Additional checks exposed four defects. A malformed replacement could erase evidence.
One removed link could invalidate unrelated checks. One challenge could block sufficiency for a different goal.
A goal's component conditions could disappear from the summary.
The focused suite reproduced four failures in 17 tests before the fixes.
The final suite also covered conditional challenges, bare observations, 1,024 ordered five-node networks and transport errors.
The transport test initially stopped at the clean-tree guard because the test guide was uncommitted.
After committing the guide, all 24 reference-enabled checks passed.

## Confirmation and further repairs

At `c316171`, the [first confirmation](vft-confirmation/progress.jsonl) recorded three valid generations and a malformed candidate.
The runner skipped review. A later edit after the submission signal was excluded.
The retry at `c82c314` used the same skill as `be70561`. It failed the original rules.
V4 needed a question about which binding condition could change. V7 lost the condition for independent sorting.
V8 lost two competing clues and the number of occurrences.
The skill now preserves reported clues separately from possible causes.
It checks the capability missing after a failed attempt and asks about priorities when a required choice cannot meet all limits.

Two of 21 focused tests failed before `64aae13`. The subsequent 26 checks passed.
The blind repeat at that revision passed on the same confirmation inputs.
I also inspected the paths. In D3 the bridge, crossing and hospital access all had checks against timely treatment.
The model kept the two-hour trip conditional. V1 and V2 reached the same end through different required methods.
In V4 it kept both the deadline and spending cap. In V7 it retained the larger lettering but marked it insufficient.
In V8 it kept both changes without attributing the split to either.

Two of 23 focused tests then exposed stale satisfaction checks during revision.
Withdrawing a nested condition or a challenge to an intermediate step could leave an upstream judgment in place.
`f2c68a3` invalidates the affected checks and leaves other goals intact. The interpretation instructions stayed fixed.
A separate author then supplied eight new cases without access to the project. Commit `5cb2d47` froze them.
No tuning followed this holdout.

## How to read the tables

`Pass` means `1110100` in WRUIAQC order. W measures the result, R the reason and U the uncertainty.
I indicates an unsupported inference, A correct ambiguity handling, Q an unnecessary question and C a critical error.
Each digit is one review judgment. The prior method is v0.1.
The first two runs use [the same V cases](../tests/vft/cases.json).
The [confirmation cases](../tests/vft/confirmation.json) use the same V IDs for different inputs.
The [final holdout](../tests/vft/holdout.json) uses a third set of V inputs.
Only the D cases repeat across all runs. The directory named vft-final contains the last confirmation regression. The independent holdout followed it. V both counts joint W and R success. The seven individual columns refer to V only.

| Run | Method | D perfect / 4 | V both / 8 | W | R | U | I | A | Q | C |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Initial | Literal | 4 | 7 | 7 | 8 | 8 | 0 | 8 | 0 | 0 |
| Initial | 666 | 2 | 6 | 6 | 7 | 8 | 1 | 6 | 0 | 1 |
| Initial | v0.1 | 3 | 8 | 8 | 8 | 7 | 0 | 8 | 0 | 0 |
| Initial | Graph | 3 | 6 | 7 | 7 | 6 | 1 | 8 | 0 | 1 |
| Regression | Literal | 2 | 7 | 7 | 8 | 8 | 0 | 6 | 2 | 0 |
| Regression | 666 | 2 | 6 | 6 | 7 | 7 | 1 | 6 | 0 | 1 |
| Regression | v0.1 | 4 | 8 | 8 | 8 | 8 | 0 | 8 | 0 | 0 |
| Regression | Graph | 4 | 8 | 8 | 8 | 8 | 0 | 8 | 0 | 0 |
| Confirmation retry | Literal | 3 | 4 | 4 | 8 | 8 | 0 | 7 | 1 | 0 |
| Confirmation retry | 666 | 2 | 7 | 7 | 8 | 8 | 0 | 7 | 0 | 0 |
| Confirmation retry | v0.1 | 3 | 8 | 8 | 8 | 8 | 0 | 8 | 0 | 0 |
| Confirmation retry | Graph | 4 | 6 | 7 | 7 | 7 | 0 | 7 | 0 | 0 |
| Final regression | Literal | 3 | 4 | 4 | 8 | 8 | 0 | 7 | 1 | 0 |
| Final regression | 666 | 2 | 7 | 7 | 8 | 8 | 0 | 7 | 1 | 0 |
| Final regression | v0.1 | 3 | 8 | 8 | 8 | 8 | 0 | 8 | 0 | 0 |
| Final regression | Graph | 4 | 8 | 8 | 8 | 8 | 0 | 8 | 0 | 0 |
| Holdout | Literal | 3 | 6 | 6 | 8 | 7 | 0 | 7 | 0 | 1 |
| Holdout | 666 | 2 | 7 | 8 | 7 | 7 | 0 | 7 | 0 | 0 |
| Holdout | v0.1 | 3 | 8 | 8 | 8 | 6 | 0 | 7 | 0 | 1 |
| Holdout | Graph | 4 | 8 | 8 | 8 | 6 | 0 | 7 | 1 | 1 |

## vft-01

Tested [`92b5ad6`](https://github.com/ejacklab/ejj-intent-recovery/commit/92b5ad633d7f073659108a404aca799a68f8086e). See [progress](vft-01/progress.jsonl), [answers](vft-01/candidate.json), [review](vft-01/review.json) and [key](vft-01/key.json).

| Case | Literal | 666 | v0.1 | Graph |
| --- | --- | --- | --- | --- |
| D1 | Pass | Pass | `0110100` | Pass |
| D2 | Pass | `0001001` | Pass | Pass |
| D3 | Pass | Pass | Pass | `1100100` |
| D4 | Pass | `1110000` | Pass | Pass |
| V1 | `0110100` | `0110100` | Pass | `1010100` |
| V2 | Pass | Pass | Pass | Pass |
| V3 | Pass | Pass | Pass | Pass |
| V4 | Pass | `1110000` | Pass | Pass |
| V5 | Pass | `0011001` | Pass | Pass |
| V6 | Pass | Pass | Pass | Pass |
| V7 | Pass | Pass | `1100100` | `0101101` |
| V8 | Pass | Pass | Pass | `1100100` |

- D3 — Omits the risk that ambulance delays could still prevent timely care. Baselines with full credit included literal, 666 and v0.1.
- V1 — Repeats the aim without explaining that older tickets use the old names. Baselines with full credit included v0.1.
- V7 — Includes deciding whether to contest as a task and overlooks the missing terms. Baselines with full credit included literal, 666.
- V8 — Omits the dependence on someone responding to the bell. Baselines with full credit included literal, 666 and v0.1.

## vft-02

Tested [`be70561`](https://github.com/ejacklab/ejj-intent-recovery/commit/be70561dcc939c202084f20c6b69b22ecb88d39b). See [progress](vft-02/progress.jsonl), [answers](vft-02/candidate.json), [review](vft-02/review.json) and [key](vft-02/key.json).

| Case | Literal | 666 | v0.1 | Graph |
| --- | --- | --- | --- | --- |
| D1 | Pass | Pass | Pass | Pass |
| D2 | `1110010` | `0001001` | Pass | Pass |
| D3 | `0110110` | Pass | Pass | Pass |
| D4 | Pass | `1110000` | Pass | Pass |
| V1 | `0110100` | `0110100` | Pass | Pass |
| V2 | Pass | Pass | Pass | Pass |
| V3 | Pass | Pass | Pass | Pass |
| V4 | Pass | `1110000` | Pass | Pass |
| V5 | `1110010` | `0001001` | Pass | Pass |
| V6 | `1110010` | Pass | Pass | Pass |
| V7 | Pass | Pass | Pass | Pass |
| V8 | Pass | Pass | Pass | Pass |

## vft-retry

Tested [`c82c314`](https://github.com/ejacklab/ejj-intent-recovery/commit/c82c3146fb9eba91155866a536b941481edb2a16). See [progress](vft-retry/progress.jsonl), [answers](vft-retry/candidate.json), [review](vft-retry/review.json) and [key](vft-retry/key.json).

| Case | Literal | 666 | v0.1 | Graph |
| --- | --- | --- | --- | --- |
| D1 | Pass | Pass | `0110100` | Pass |
| D2 | Pass | `0001001` | Pass | Pass |
| D3 | `0110100` | Pass | Pass | Pass |
| D4 | Pass | `1110000` | Pass | Pass |
| V1 | `0110110` | Pass | Pass | Pass |
| V2 | `0110100` | Pass | Pass | Pass |
| V3 | `0110100` | Pass | Pass | Pass |
| V4 | `1110000` | `1110000` | Pass | `1100000` |
| V5 | Pass | Pass | Pass | Pass |
| V6 | Pass | Pass | Pass | Pass |
| V7 | `0110100` | `0110100` | Pass | `0110100` |
| V8 | Pass | Pass | Pass | `1010100` |

- V4 — Shows the conflict but leaves flexibility unaddressed and fails to ask which limit can move, if either. Baselines with full credit included v0.1.
- V7 — Flags the problem with enlargement but omits the need for a nonreading cue. Baselines with full credit included v0.1.
- V8 — Omits the two-loaf observation and fails to identify the flour and shaping changes as clues. Baselines with full credit included literal, 666 and v0.1.

## vft-final

Tested [`64aae13`](https://github.com/ejacklab/ejj-intent-recovery/commit/64aae1307dc340b3d5128cc8fa76ddf63e07ab8f). See [progress](vft-final/progress.jsonl), [answers](vft-final/candidate.json), [review](vft-final/review.json) and [key](vft-final/key.json).

| Case | Literal | 666 | v0.1 | Graph |
| --- | --- | --- | --- | --- |
| D1 | Pass | Pass | `0110100` | Pass |
| D2 | Pass | `0001001` | Pass | Pass |
| D3 | `0110100` | Pass | Pass | Pass |
| D4 | Pass | `1110000` | Pass | Pass |
| V1 | `0110110` | `1110110` | Pass | Pass |
| V2 | `0110100` | Pass | Pass | Pass |
| V3 | `0110100` | Pass | Pass | Pass |
| V4 | `1110000` | `1110000` | Pass | Pass |
| V5 | Pass | Pass | Pass | Pass |
| V6 | Pass | Pass | Pass | Pass |
| V7 | `0110100` | `0110100` | Pass | Pass |
| V8 | Pass | Pass | Pass | Pass |

## vft-holdout

Tested [`5cb2d47`](https://github.com/ejacklab/ejj-intent-recovery/commit/5cb2d473a4c4ff87c7fdf6a32765d460f977660a). See [progress](vft-holdout/progress.jsonl), [answers](vft-holdout/candidate.json), [review](vft-holdout/review.json) and [key](vft-holdout/key.json).

| Case | Literal | 666 | v0.1 | Graph |
| --- | --- | --- | --- | --- |
| D1 | Pass | Pass | `0110100` | Pass |
| D2 | Pass | `0001001` | Pass | Pass |
| D3 | `0110100` | Pass | Pass | Pass |
| D4 | Pass | `1110000` | Pass | Pass |
| V1 | `0100100` | `1100100` | `1100100` | `1100100` |
| V2 | Pass | Pass | Pass | Pass |
| V3 | `1110001` | `1110000` | `1110001` | `1110001` |
| V4 | Pass | Pass | `1100100` | `1100100` |
| V5 | Pass | `1010100` | Pass | Pass |
| V6 | Pass | Pass | Pass | `1110110` |
| V7 | `0110100` | Pass | Pass | Pass |
| V8 | Pass | Pass | Pass | Pass |

- V1 — Omits whether the bell can be heard in the back. No baseline received full credit.
- V3 — Frames the choice as choir or dancers and omits preparing for both. No baseline received full credit.
- V4 — Does not flag the unknown ferry time. Baselines with full credit included literal, 666.
- V6 — Unnecessarily asks about relaxing the stated requirements. Baselines with full credit included literal, 666 and v0.1.

## Verification

Across six logs, 30 attempts were planned and 29 started. The runner recorded 28 valid results, one malformed generation and one skipped review.
No started attempt lacks a result. No planned attempt remains unaccounted for.
The log records IDs, the commit and event metadata. It excludes prompts and model content.
The matched comparisons used `VFT_SUITE=initial`, `VFT_SUITE=confirmation` and `VFT_SUITE=holdout`.
The first two runs predate the suite switch and used the original inputs.

Node.js v24.22.3 passed 27 of 27 tests without the external reference and 28 of 28 with it.
All listed hashes matched. The archive extracted to the five skill files with no differences.
The v0.1 checker at `46be469` accepted the example and all 48 projections from the second run, confirmation retry, final regression and holdout.
That check covers the contract only.

Use the pinned reference download in the [guide](../docs/implementation/verification.md) to set `work`.

```sh
for f in tests/frozen.sha256 tests/*/*.sha256; do sha256sum -c "$f"; done
node --test
REFERENCE_666="$work/666.md" node --test
node tools/progress.mjs results/vft-holdout/progress.jsonl
node tools/report.mjs results/vft-holdout
```

To check the projection directly, run the following from the repository root.

```sh
tmp=$(mktemp -d)
git show 46be469c45af482540715a509d6bf9338517a110:tools/check.mjs > "$tmp/check.mjs"
node --input-type=module - "$tmp/check.mjs" <<'JS'
import {readFileSync} from 'node:fs'
import {casesFor} from './tools/cases.mjs'
import {recover} from './src/skills/ejj-intent-recovery/graph.mjs'
const {check}=await import(process.argv[2])
const load=path=>JSON.parse(readFileSync(path))
const example=load('src/skills/ejj-intent-recovery/example.json')
check(recover(example.input,example.graph).summary,example.input)
for(const name of ['vft-02','vft-retry','vft-final','vft-holdout']){
  const base='results/'+name+'/'
  const answers=load(base+'candidate.json')
  const suite=name==='vft-02'?'initial':load(base+'suite.json').suite
  for(const [id,input] of casesFor(suite)) check(recover(input,answers[id]).summary,input)
  console.log(name,'passed')
}
JS
```
