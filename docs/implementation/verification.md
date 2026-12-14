# Verify the graph candidate

The [nine-wave plan](nine-waves.md) defines what to check.
This guide covers the original graph study. For the current skill, use the [supplied brief verification guide](brief-verification.md).

## Local checks

Use Git with the full project history, Node.js 24 and GNU coreutils.
Run these commands at the repository root.

```sh
sha256sum -c tests/vft/frozen.sha256
sha256sum -c tests/vft/confirmation.sha256
sha256sum -c tests/vft/holdout.sha256
node --test
skill=src/skills/ejj-intent-recovery
node "$skill/run.mjs" < "$skill/example.json"
node "$skill/run.mjs" --v01 < "$skill/example.json"
```

The AI supplies the claims. The CLI checks and organizes those claims.
It cannot establish that an interpretation follows from the cited words.
Only the user can settle an unresolved choice.

## Interfaces

Each input has a request and optional named maps of context and evidence.
Keep the original input. The [skill](../../src/skills/ejj-intent-recovery/SKILL.md) specifies the graph.
Pass both as `{"input": …, "graph": …}` on standard input.
The CLI returns a nonzero status on invalid structure. Keep private inputs and diagnostics local.

| Interface | Result |
| --- | --- |
| `node run.mjs` | The original input, graph, review views and compatibility summary. |
| `node run.mjs --v01` | Only the [v0.1 projection](../../src/skills/ejj-intent-recovery/compatibility.md). |
| `node run.mjs --revise` | Add `next` and optional `withdrawn` IDs to the packet. Inspect the draft, stale sources and new or changed IDs. |
| `consolidate(input, graph, aliases)` | Merge manually declared equivalent IDs into their canonical targets. Recheck the result with `recover`. |

Import the functions from [graph.mjs](../../src/skills/ejj-intent-recovery/graph.mjs).
For example, `{"b":"a"}` declares that b means the same thing as a.
Combine only compatible claims. The original input remains the evidence record.
When a source changes, recheck all claims that depend on it. Restore any claim with independent support.
The draft can contain unresolved structure. Never use it as a final answer.

In both views, `roots` are display entries. Follow `branches` by ID.
A child with `ref` points to a node shown elsewhere. The purposes view reads from ends back to means.
The parts view follows inclusion from whole to part. Explicit goal roles identify the valued results.
Reachability alone supplies no evidence of value. The implementation targets small request graphs.

## Replay a saved study

```sh
node tools/progress.mjs results/vft-01/progress.jsonl
node tools/report.mjs results/vft-01
```

Use the run directory of interest. The first run failed the thresholds.
The second run used the same cases. The confirmation attempts use independently supplied V cases.
Use the progress command alone for an incomplete attempt. There is no score without a review. A failed threshold gives exit code 1.
The reporter rechecks graph structure with the current code and uses the original recorded verdicts.
It does not rescore changed text. To reproduce a historical projection, use the code at the commit in its log.
Match each entry of `review.json` to the method in the same position of `key.json` for that case.

## Run a new comparison

Use a clean commit and two unused directories. The runner needs the historical v0.1 commit and the pinned 666 reference.
This command uses an authenticated GitHub CLI for a read-only download.

```sh
work=$(mktemp -d)
gh api 'repos/661818yijack/666/contents/plugin/skills/666-first-principles/SKILL.md?ref=b7c79fc7f9ddecba8c4df41ac99d6b3629f42a4c' --jq .content | base64 -d > "$work/666.md"
echo "$work"
REFERENCE_666="$work/666.md" node --test
VFT_SUITE=confirmation node tools/study.mjs "$work/run" "$work/private" "$work/666.md"
```

Use `VFT_SUITE=initial` for the original cases and `VFT_SUITE=holdout` for the final independent set. The reference-enabled test exercises transport errors without model answers.
The runner waits for a host. Set `work` to the printed path in a second shell.
Use fresh, isolated model sessions with identical settings and no external retrieval.

1. For each of `candidate`, `prior`, `666` and `literal` set `id` to the batch name.
   Immediately before dispatch, run `touch "$work/private/$id.start"`. Wait for `$id.ready` in the same directory.
2. Give the agent only its `$id.txt` file. Permit local packaged helpers only when its procedure requests them.
   Write one JSON object keyed by case ID to `$id.json`. Finish all checks before submission.
   Create `$id.done` exactly once on completion. A change after that signal cannot update a recorded verdict.
   On error, create only the done file. The results contain parsed case answers. The log contains metadata only.
3. After all batches validate, repeat with `id=review` and a separate reviewer who can read only `review.txt`.
   Never show the reviewer the key. The runner randomizes answer order per case.
4. Inspect the progress summary and run the reporter. Preserve failed runs.
   Keep prompts and private staging files out of version control.

Append generation IDs after the reference path to skip them. Any failed or skipped generation skips review.
For an interrupted run, use the [progress summary](../../tests/README.md#check-the-fixtures-and-progress-helper).
Reconcile uncertain calls and retry in new directories. Each run has one log and one writer.
