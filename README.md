# EJJ Intent Recovery v0.1

**Passed the frozen v0.1 acceptance criteria.** See [results and limitations](results/confirmation/README.md).

An opt-in AI skill for identifying a satisfying outcome, its evidenced practical reason and material uncertainties. It distinguishes candidate meanings from authority to act. No runtime dependencies for the skill itself. Existing EJJ governance and plugin installation remain separate.

## Install and invoke

In a Codex project that should use the skill, set REPO to the absolute path of this checkout. Run from the destination project root. The copy fails if a skill directory already exists.

```sh
REPO=/path/to/ejj-intent-recovery
dest=.agents/skills/ejj-intent-recovery
mkdir -p .agents/skills && mkdir "$dest" && cp "$REPO/src/skills/ejj-intent-recovery/SKILL.md" "$dest/"
```

Start a new session. Invoke explicitly, e.g. `$ejj-intent-recovery Interpret this request only: "Fix the build."` Expect a working build as WHAT, null WHY and no question. For a structured request try the following input with the same invocation.

```json
{"request":"Go ahead.","context":{"agent":"Archive the notes or email them?"},"evidence":{}}
```

Expect null WHAT, AMBIGUOUS, two supported alternatives and one question. Use unique source keys distinct from request. The [skill](src/skills/ejj-intent-recovery/SKILL.md) defines the envelope and four statuses. Consumers must independently verify scope, authority and evidence. See the [revised design](docs/design/intent-recovery-v0.1.md) and [evaluation report](results/confirmation/README.md).

## Reproduce checks

Use Linux with Git, Node.js 24, Bash, coreutils and authenticated GitHub CLI for fetching references. From a clean checkout run

```sh
sha256sum -c tests/frozen.sha256
sha256sum -c tests/confirmation/frozen.sha256
node --test tests/*.test.mjs
refs=$(mktemp -d)/refs
bash tools/references.sh "$refs"
REFERENCE_DIR="$refs" node --test tests/*.test.mjs
node tools/progress.mjs results/confirmation/progress.jsonl
node tools/score.mjs results/confirmation
node tools/accept.mjs results/confirmation
```

The offline suite checks stored results, schema and progress. REFERENCE_DIR adds two driver fault tests. For one output, import `check(output,input)` from tools/check.mjs. It throws on contract errors and references outside supplied source IDs. It cannot verify meaning, truth, source authenticity or approval.

## Run matched evaluation

Use fresh output directories and a clean committed skill, runner and fixtures. Each of four parallel generation attempts is **one batch** of all frozen inputs, with one skill text, no answer keys and no shared conversation. Use the same model, settings and tool policy for each. Record model identity, settings and reviewer verdicts alongside the result. See [protocol](docs/acceptance/cases-v0.1.md).

For automated calls set MODEL_DRIVER to an executable accepting the batch prompt on stdin and returning only the JSON answer on stdout. Example with a configured Codex CLI and an available model in MODEL

```sh
driver=$(mktemp)
cat > "$driver" <<'DRIVER'
#!/bin/sh
exec codex exec --ephemeral --skip-git-repo-check --sandbox read-only -C "$(mktemp -d)" -m "${MODEL:?set MODEL}" -
DRIVER
chmod +x "$driver"
out=$(mktemp -d)/run
MODEL_DRIVER="$driver" node tools/evaluate.mjs "$out" "$refs"
node tools/progress.mjs "$out/progress.jsonl"
```

The driver has a five-minute timeout. Use only trusted drivers and synthetic inputs. The matched run used this host-assisted mode. Use a full clone containing previous v0.1 commit 8f1f24b for the prior baseline.

```sh
out=$(mktemp -d)/run
node tools/evaluate.mjs "$out" "$refs"
```

The runner prints a private staging directory. The first four tasks generate answers. After all four validate, a fifth, independent reviewer receives shuffled answers with source labels and schema removed. Give that agent access only to review.txt. Never show it key.json. A failed generation skips review. Run `node tools/score.mjs "$out"` after completion. From another shell set stage to that path. For each id (literal, 666, prior, candidate, then review when ready), touch "$stage/$id.start" immediately before dispatch, wait for the started acknowledgment and launch one fresh isolated model agent. Instruct it to read only "$stage/$id.txt", answer directly in "$stage/$id.json", then touch "$stage/$id.done" to signal completion. On call error signal done without a JSON file. Never reuse staging or result directories. Discard private staging files after review. Only structured case outputs are retained in the run directory separately from metadata. Inspect outputs before sharing.

Append IDs after the refs argument to explicitly skip them. A nonzero exit signals incomplete or invalid batches. Inspect progress even after interruption with the summary command above. finished includes valid, malformed and error. noResult means started but lacking a result, notStarted means never dispatched, and skipped means explicitly omitted. Investigate uncertain calls before retrying in a new run. Preserve prior logs. The helper is byte-identical to [666 at 5d72aed](https://github.com/661818yijack/666/blob/5d72aeddd093caa8090857a2d8e3c4ec84f3ee0d/tools/progress.mjs).
