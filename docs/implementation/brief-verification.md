# Verify the VFT skill for supplied briefs

Use Node.js 24, Git with project history and GNU coreutils. Run from the repository root.
Read the [reviewed criteria](supplied-brief.md) and [fixture notes](../../tests/brief/README.md).

## Local checks

```sh
sha256sum -c tests/brief/frozen.sha256
node --test
skill=src/skills/ejj-intent-recovery
node "$skill/run.mjs" < "$skill/brief.json"
node "$skill/run.mjs" --v01 < "$skill/brief.json"
node tools/progress.mjs results/brief/waves.jsonl
```

The regular suite includes a temporary install, archived v0.1 checks, revision checks, failure handling and interruption recovery.
The [optional 666 test](verification.md#run-a-new-comparison) uses a pinned reference.
It tests transport for the older comparison. It makes no model calls.

## Recorded evaluation

```sh
node tools/progress.mjs results/brief/regression/progress.jsonl
node tools/brief-study.mjs report results/brief/regression
node tools/progress.mjs results/brief/independent/progress.jsonl
node tools/brief-study.mjs report results/brief/independent
```

Use the tested commit from the log to reproduce that study if the code has changed.
The reporter checks both versions of each graph with their own revision of the helper and checks each summary with the archived contract.
It replays recorded judgments. It cannot certify reasoning or decide whether a loss has an explanation.
A failed count threshold or incomplete study gives a nonzero exit code.
The baseline is the packaged skill at `de1de40`. The earlier experimental prompt was never part of that package.

## Live comparison with a model host

Use an unused output directory per run and a private staging directory outside the project.
A single process owns the progress log. It waits for a host to start fresh model sessions.

```sh
work=$(mktemp -d)
echo "$work"
node tools/brief-study.mjs run "$work/out" "$work/private" regression
```

Use `independent` for the other split. To skip a call explicitly, append the ID from the progress plan.
Use a second shell with `work` set to the printed path. The folder name under `private` is the call ID.

1. Run each baseline and candidate group with identical settings and separate sessions. Supply only the contents of its own folder.
2. Immediately before dispatch create an empty `start` file there. Wait for the runner to create `ready`.
3. Give the session `task.txt`. For generation, check each answer with its local `node run.mjs` before final submission.
   Supply a JSON object with input and graph on standard input. Keep only that case's evidence in scope.
4. Write `answer.json` keyed by case ID, then signal submission once by creating `done`.
   On failure signal without an answer. Do not change submitted data.
5. When generation succeeds, the runner stages two independent reviews. Repeat the dispatch procedure for `graph` and `summary`.
   Reviewers use only their task file. Never disclose the pairing key.
6. Inspect the progress log and run the reporter. Keep attempts with errors. Use a fresh directory for any repeat.

```sh
node tools/progress.mjs "$work/out/progress.jsonl"
node tools/brief-study.mjs report "$work/out"
```

Match each review position to the arm in the same position of `key.json`.
A failed generation suppresses both reviews. Check started calls without results before repeating an interrupted study.
The progress helper writes metadata only. The evaluation output files contain structured answers for synthetic cases.
Do not publish private briefs or staging folders.
