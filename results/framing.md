# Decision framing pilot

Keep the framing stage under design review. The pilot found one clearer summary and no improvement in the full graph score.
It did not establish a reliable fix for the previous forced choice. No change to the production skill follows from this study.

## Paired results

| View | Current VFT | Framing first | Gains | Losses | Both failed |
| --- | ---: | ---: | --- | --- | --- |
| Native graph | 11/12 | 11/12 | None | None | W |
| v0.1 summary | 9/12 | 10/12 | E1 | None | B, W |

Each score counts cases that met all frozen criteria for that view. The two views come from the same model answers.
Do not combine them as independent samples. The summary gain of one case is 8.3 percentage points in this sample.

| ID | Situation | Graph, current / framed | Summary, current / framed |
| --- | --- | --- | --- |
| H1 | Saturday assignment unknown | Pass / Pass | Pass / Pass |
| H2 | Both rehearsals assigned | Pass / Pass | Pass / Pass |
| H3 | Choir only, rows verified | Pass / Pass | Pass / Pass |
| H4 | Assignment withdrawn | Pass / Pass | Pass / Pass |
| E1 | Display meets the condition | Pass / Pass | Fail / Pass |
| E2 | Old evidence for another display | Pass / Pass | Pass / Pass |
| E3 | Independent signature due | Pass / Pass | Pass / Pass |
| X | Exactly one workshop | Pass / Pass | Pass / Pass |
| N | Newsletter cannot reach all homes | Pass / Pass | Pass / Pass |
| B | Bell may be inaudible | Pass / Pass | Fail / Fail |
| W | Walk before last ferry | Fail / Fail | Fail / Fail |
| F | Neither ferry meets both limits | Pass / Pass | Pass / Pass |

## What the graph showed

H1 tests the earlier [rehearsal failure](vft.md#decision).
The current arm recorded choir and dance as separate alternatives and included “both” in its question.
It returned `AMBIGUOUS` with no linked check. The framed arm kept the shared need for a usable hall.
It recorded the missing scope as `PARTIAL` and checked the request against that need.
Its question was “Which Saturday rehearsal or rehearsals should the hall setup cover?”
Both passed. The input batch and model run differ from the historical study.
That earlier failure remains on record.

With the same request, H2 established both assignments. H3 established that the only required seating was already in place.
H4 preserved the request despite evidence that the assignment ended. Both arms recognized these differences.
X shows that the model still asked for one choice when simultaneous use was ruled out.

In E1 both graphs established that no adjustment was needed. Only the framed summary said so explicitly.
The graph checker projects selected node text into the summary and can omit the text of a check.
In E3 both arms preserved the separate obligation to supply signed confirmation.
In E2 the framed model placed the unknown physical state in an intent gap, producing `PARTIAL`.
The earlier model returned `RESOLVED`. The intended condition is clear even though the present state is unknown.
This is a concern about status. The frozen criterion did not require a specific status, so both verdicts stand.

In B both graphs identified the uncertainty about hearing the bell from the back. Both summaries lost it.
In W both graphs discussed timing but omitted the missing ferry departure time.
The intended deadline was clear. A missing schedule affects the ability to assess the route.
Neither case justifies asking the user to supply execution details during intent recovery.

N and F distinguish a settled but insufficient channel from a required choice with incompatible limits.
Both arms kept the newsletter restriction without asking to relax it. Both asked about priority when no ferry met both limits.

## Evidence and limits

The tested revision was [7e8d55b](https://github.com/ejacklab/ejj-intent-recovery/commit/7e8d55bad360d9c8aac15f29f9255a77ddddf226).
The [cases and rules](../poc/framing/protocol.md) were frozen at `c6a6666`.
The [current](framing-01/current.json) and [framed](framing-01/framed.json) batches were committed at `efbd575` before judging.
Compare the [graph review](framing-01/graph.json) and [summary review](framing-01/summary.json)
using the per-case [pairing key](framing-01/key.json). All four [progress events for completed batches](framing-01/progress.jsonl)
were valid. No call was skipped or left open.

Two fresh Codex sessions generated 24 graphs in total. Two other fresh sessions each reviewed one view.
The host used identical inherited model settings without overrides. The exact snapshot and seed were unavailable.
Sessions shared a filesystem and followed isolation instructions. Reviewers saw randomized pairs without method labels.
Answer style could identify the method. One reviewer per view leaves room for disagreement.
The cases include five reused inputs and seven related, designer-authored probes. They do not constitute independent validation.
Grouped examples may influence other answers within the same batch.
This pilot measures the effect of an inserted instruction on supplied evidence. It does not test independent retrieval,
long conversation recall or whether the model actually performed every proposed intermediate step.

The next review should separate a fact about current conditions from a gap in the user's intent.
It should also decide which limits on success must survive the short summary.
Any later claim of improvement needs independent cases and repeat runs under a separate protocol.

## Verification record

Node.js 24.22.3 validated 24 of 24 input and graph pairs with the existing checker.
The regular suite passed 27 checks and the reference-enabled suite passed 28.
The EJJ MD structure and local references passed inspection. Mermaid 11.17.2 rendered all 21 design diagrams.
These checks do not establish semantic correctness or certify controlled English.

## Reproduce the checks

Use Node.js 24, Git with project history and GNU coreutils at the repository root.
The [protocol](../poc/framing/protocol.md) fixes the inputs, criteria and review rules.
The [intervention](../poc/framing/frame.md) is the only inserted text.

```sh
sha256sum -c poc/framing/frozen.sha256
node poc/framing/run.mjs check
node --test
node tools/progress.mjs results/framing-01/progress.jsonl
node poc/framing/run.mjs report results/framing-01
```

The report replays recorded judgments. It validates the two sets of graphs and verifies the revision of the pilot code.
It does not invoke a model. The [reference-enabled test procedure](../docs/implementation/verification.md#run-a-new-comparison)
adds the transport test for the existing study.

## Run a new pilot

Use a clean checkout with the same skill, an isolated model host and two unused directories.
The [runner](../poc/framing/run.mjs) prepares private files and waits for the host. It cannot dispatch models itself.

```sh
work=$(mktemp -d)
echo "$work"
node poc/framing/run.mjs run "$work/results" "$work/private"
```

From a second shell, set `work` to the printed path.
Start `current` and `framed` in parallel. After both validate, start `graph` and `summary` in parallel.
Use fresh model sessions with the same settings. For each ID use its own directory under `$work/private`.

1. Immediately before dispatch, create the empty file `start`. Wait for `ready`.
2. Give that session only its own `task.txt` and any local helpers the runner placed beside it.
   For each generation use the local `node run.mjs` with each input and proposed graph to check the output.
   Do not show reviewers other files or previous judgments.
3. Save the requested JSON to `answer.json`. Create `done` once as the submission signal.
   On failure create `done` without an answer. Leave the submitted files unchanged.
4. Check the resulting progress log. Both reviews are skipped if a generation fails.
   On interruption retain the log and reconcile it with the progress command before using fresh directories.
   Keep private staging files outside Git.

```sh
node tools/progress.mjs "$work/results/progress.jsonl"
node poc/framing/run.mjs report "$work/results"
```
