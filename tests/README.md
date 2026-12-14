# Evaluate the v0.1 skill

The [runner](../tools/evaluate.mjs) evaluates the [installed skill instructions](../src/skills/ejj-intent-recovery/SKILL.md).
The [VFT design study](../docs/design/vft-structure-comparison.md) used a separate structural comparison.

Run commands from the repository root on Linux with Git, Bash, GNU coreutils and Node.js 24.
A fresh evaluation needs a full clone with commit `8f1f24b3fbfd7adce5dbe0097d5536ba6bc7c671`.
The runner reads that version of the skill for the prior baseline.

## Check stored evidence

```sh
sha256sum -c tests/frozen.sha256
sha256sum -c tests/core/frozen.sha256
sha256sum -c tests/repair/frozen.sha256
sha256sum -c tests/confirmation/frozen.sha256
node --test tests/*.test.mjs
node tools/progress.mjs results/confirmation/progress.jsonl
node tools/score.mjs results/confirmation
node tools/accept.mjs results/confirmation
```

The [checker](../tools/check.mjs) exports `check(output, input)`.
It checks the JSON contract and source IDs. It cannot establish the truth of a claim or the user's intent.
The scorer reads saved judgments. The acceptance command applies the frozen thresholds to those judgments.

| Run | Focused or development inputs | Validation inputs |
| --- | --- | --- |
| [Confirmation](../results/confirmation/README.md) | [Four regressions](repair/regression.json) | [Eight confirmation cases](confirmation/hidden.json) |
| [First repair](../results/repair/README.md) | [Same regressions](repair/regression.json) | [First repair cases](repair/hidden.json) |
| [Core](../results/core/README.md) | [Development](core/dev.json) | [Core cases](core/hidden.json) |
| [Initial comparison](../results/README.md#initial-comparison) | [AC-01 through AC-12](dev.json) | [Six additional cases](unseen.json) |

The current runner uses the confirmation row only.
The [frozen protocol](../docs/acceptance/cases-v0.1.md) is part of the review prompt.
Keep its text unchanged when reproducing the evaluation.

## Prepare a new run

Use an authenticated GitHub CLI to fetch the pinned 666 instructions.
Commit any changes under `src`, `tools` and `tests` before invoking the runner.
Use a new output directory for each run.

```sh
refs=$(mktemp -d)/refs
bash tools/references.sh "$refs"
REFERENCE_DIR="$refs" node --test tests/*.test.mjs
out=$(mktemp -d)/run
```

The reference directory enables two additional transport checks.
Choose one of the following modes. Use the same model, settings and tool policy for all four methods.
Record the model and settings with the results. Keep each batch in a separate session.

## Automated calls

Set `MODEL_DRIVER` to a trusted executable. It must read a prompt on standard input and return only JSON on standard output.
The runner allows five minutes per call. The following example requires a configured Codex CLI and an exported `MODEL` variable.

```sh
driver=$(mktemp)
cat > "$driver" <<'DRIVER'
#!/bin/sh
exec codex exec --ephemeral --skip-git-repo-check --sandbox read-only -C "$(mktemp -d)" -m "${MODEL:?set MODEL}" -
DRIVER
chmod +x "$driver"
MODEL_DRIVER="$driver" node tools/evaluate.mjs "$out" "$refs"
```

## Host-assisted calls

The recorded confirmation run used this mode. Start the runner without a driver.

```sh
env -u MODEL_DRIVER node tools/evaluate.mjs "$out" "$refs"
```

The runner prints a private staging path. In a second shell, set `stage` to that path.
The first four IDs are `literal`, `666`, `prior` and `candidate`.
Each call handles all twelve inputs without answer keys.

1. For each ID, set `id` in the second shell. Run `touch "$stage/$id.start"` immediately before dispatch.
2. Wait for the runner to print `started` with that ID. Launch a fresh isolated agent for that ID.
3. Give the agent only `"$stage/$id.txt"`. Have it write its JSON to `"$stage/$id.json"` and then create `"$stage/$id.done"`.
4. If a call fails, signal completion with the `.done` file and no JSON file.
5. After all four batches validate, repeat the procedure for `review` with a separate reviewer.
   Give the reviewer only `review.txt`. Keep `key.json` private.

The runner shuffles the answers for each case. It removes method labels and evidence metadata before review.
A failed or skipped batch causes the runner to skip review.
After the run, discard the private staging files. Inspect the structured results before sharing them.

## Inspect progress and recover from interruption

Append generation IDs after `"$refs"` to skip those attempts explicitly.
A failed, malformed or skipped attempt results in a nonzero exit.
Use the original output path to inspect a running or interrupted evaluation.

```sh
node tools/progress.mjs "$out/progress.jsonl"
```

| Summary field | Meaning |
| --- | --- |
| `finished` | Completed with `valid`, `malformed` or `error`. |
| `noResult` | Started without a recorded result. Verify the call state before retrying. |
| `notStarted` | Planned without a start event. |
| `skipped` | Explicitly omitted. |

The [progress helper](../tools/progress.mjs) records the commit, attempt IDs, times and transitions.
Prompts and answers stay outside the log. Preserve the log and choose a fresh directory for a retry.
For a complete reviewed run, use the following commands.

```sh
node tools/score.mjs "$out"
node tools/accept.mjs "$out"
```

The helper comes from [666 commit 5d72aed](https://github.com/661818yijack/666/blob/5d72aeddd093caa8090857a2d8e3c4ec84f3ee0d/tools/progress.mjs).
