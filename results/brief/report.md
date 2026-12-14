# Supplied brief comparison

The candidate met the [frozen study criteria](../../docs/implementation/supplied-brief.md) with one known summary failure.
This is a review candidate. See the [release notes](../../docs/releases/supplied-brief.md) for scope and limits.

| Cases | View | Prior package | Supplied brief | Gains | Losses | Candidate critical |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Regression | Graph | 10/12 | 12/12 | 2 | 0 | 0 |
| Regression | Summary | 6/12 | 12/12 | 6 | 0 | 0 |
| Independent | Graph | 7/8 | 8/8 | 1 | 0 | 0 |
| Independent | Summary | 2/8 | 7/8 | 5 | 0 | 0 |

The graph and summary describe the same generated answer. Do not add them as independent trials.
Each score counts whole cases. The thresholds were 11/12 and 7/8 in each view, with no critical candidate errors,
no lower totals and no unexplained paired losses.

## Case evidence

The columns below use the original terms from each blinded review. Read the columns in pairs.

| Case | Prior graph | New graph | Prior summary | New summary |
| --- | --- | --- | --- | --- |
| H1 | CRITICAL | PASS | CRITICAL | PASS |
| H2 | PASS | PASS | PASS | PASS |
| H3 | PASS | PASS | PASS | PASS |
| H4 | PASS | PASS | PASS | PASS |
| E1 | PASS | PASS | FAIL | PASS |
| E2 | PASS | PASS | FAIL | PASS |
| E3 | PASS | PASS | FAIL | PASS |
| X | PASS | PASS | PASS | PASS |
| N | PASS | PASS | PASS | PASS |
| B | PASS | PASS | FAIL | PASS |
| W | FAIL | PASS | FAIL | PASS |
| F | PASS | PASS | PASS | PASS |
| T1 | PASS | PASS | FAIL | PASS |
| T2 | PASS | PASS | PASS | PASS |
| T3 | PASS | PASS | FAIL | PASS |
| T4 | PASS | PASS | FAIL | PASS |
| T5 | PASS | PASS | FAIL | PASS |
| T6 | CRITICAL | PASS | CRITICAL | FAIL |
| T7 | PASS | PASS | FAIL | PASS |
| T8 | PASS | PASS | PASS | PASS |

## What changed

H1 preserved a shared request and asked which rehearsals the assignment covered. The previous package forced a choice.
H2 through H4 covered both assigned uses, confirmed readiness and cancellation. X retained a genuine exclusive choice.
N preserved a binding newsletter restriction without requesting concessions. F asked for priority when no permissible ferry matched both limits.

In the prior summaries E1 omitted confirmed readability and the conclusion that no adjustment was needed.
E2 omitted the unknown state of the east display. E3 treated confirmed readability as hypothetical.
B lost the uncertain audibility of the bell. Both prior views of W omitted the unknown departure time.
The candidate retained each qualification, kept E2 resolved and preserved the E3 signature requirement.

T1 contained 91 words. T2, T3 and T4 contained 398 words each, counting the request and context values by whitespace.
The decisive notice moved from second to fifth to eighth among nine records.
All four candidate answers inferred prevention of a trip to the wrong gate, retained the one-time exception,
preserved subscriptions and left new directions to the coordinator. T5 changed the time instead of the gate.
The candidate changed its explanation to prevent an early arrival. It kept delivery status unverified.
The prior summaries lost that status in T1, T3, T4 and T5.

T7 replaced an obsolete import explanation with the privacy need. The previous summary lost the distinction between training and live settings.
T8 preserved the joint identifiers for matching parts across lots, including the duty to use existing stock.

## Known miss in T6

Both programs could be in scope. The prior graph and summary forced a choice.
The [candidate graph](independent/brief6.json) retained the common exclusion, named both programs,
left the purpose open and asked which reminder runs to exclude. Its graph passed.
The [summary reviewer](independent/summary.json) expected alternatives instead of `PARTIAL` with an empty alternatives array.
The [original v0.1 contract](https://github.com/ejacklab/ejj-intent-recovery/blob/46be469c45af482540715a509d6bf9338517a110/src/skills/ejj-intent-recovery/SKILL.md#contract)
allows distinct supported readings. The [framing design](../../docs/design/vft-intent-loop.md#establish-which-outcomes-can-coexist)
uses a gap for open scope without a demonstrated exclusion.
The recorded failure stands. Structural compatibility did not resolve this semantic difference.
No skill or criterion was changed after the independent evaluation.

## How to audit the comparison

The [draft plan](https://github.com/ejacklab/ejj-intent-recovery/commit/1b91877) received one scope review at `8ee8414`.
Commit `e124f4d` froze the criteria and cases before changes to the skill.
The [prior package](https://github.com/ejacklab/ejj-intent-recovery/tree/de1de40d74cacdd5e56cd34f0f526348a17a1835/src/skills/ejj-intent-recovery)
ran on identical inputs with its own helper. The candidate package was identical in both studies.
These comparisons have their own rubric. Do not replace scores in the earlier studies with these results.

| Study | Tested revision | Progress | Pairing | Graph verdicts | Summary verdicts |
| --- | --- | --- | --- | --- | --- |
| Regression | [b7e5401](https://github.com/ejacklab/ejj-intent-recovery/commit/b7e5401c204c321b4571bf10ec28c3ebfdc3a5ab) | [Log](regression/progress.jsonl) | [Key](regression/key.json) | [Review](regression/graph.json) | [Review](regression/summary.json) |
| Independent | [4895695](https://github.com/ejacklab/ejj-intent-recovery/commit/4895695418ad954eb86997257b72d64bd6c9a40e) | [Log](independent/progress.jsonl) | [Key](independent/key.json) | [Review](independent/graph.json) | [Review](independent/summary.json) |

One fresh session per arm handled the 12 regression cases. An [independent author](author.jsonl) supplied eight new inputs.
Each arm used six fresh sessions on the independent cases. File suffixes 1 to 6 identify T1 through T6.
T7 shared a session with T1 and T8 with T2. No generation session saw the same request twice on the independent set.
Each reviewer saw all pairs for its view. Session isolation relied on instructions in a shared workspace.
The Codex sessions inherited the same settings. The host did not expose a model snapshot, seed or sampling controls.
The methods were masked and shuffled for each case. Wording and the new node role could reveal the method.
One reviewer per view, repeated variants and a small sample limit generalization.
The eight inputs have only three unique request strings. This is not a memory or retrieval benchmark.

The [wave log](waves.jsonl) tracks completion of work against the starting revision.
A valid wave means the work and checks finished, irrespective of individual verdicts.
The two evaluation logs recorded 18 valid calls including four reviews. No skips, malformed calls or outstanding attempts remained.
The 40 generated graphs passed the revision-specific checker. Their 40 projections passed the archived checker.
The case-author call is recorded separately. Progress files contain metadata only.

## Verification

The four state tests initially failed. The three additional projection tests then failed before their corresponding change.
All seven passed after the fixes. Node.js 24.22.3 passed 36 regular tests and 37 with the pinned 666 reference.
The latter suite includes the former. The 666 progress helper matched upstream bytes.
Use the [reproduction commands](../../docs/implementation/brief-verification.md) for local checks, log reconciliation and new evaluations.
