# Verify the preserved evidence

For the VFT skill, use the [supplied brief verification guide](../docs/implementation/brief-verification.md).
See the [original graph study guide](../docs/implementation/verification.md) for the earlier comparison.

The frozen cases and [results](../results/README.md) document the earlier v0.1 evaluations.
They do not establish the accuracy of the [VFT algorithm](../docs/design/vft-intent-loop.md).

## Check the fixtures and progress helper

Run these commands from the repository root with Git, GNU coreutils and Node.js 24.

```sh
sha256sum -c tests/frozen.sha256
sha256sum -c tests/core/frozen.sha256
sha256sum -c tests/repair/frozen.sha256
sha256sum -c tests/confirmation/frozen.sha256
node --test tests/progress.test.mjs
node tools/progress.mjs results/confirmation/progress.jsonl
```

The progress tests check the [upstream helper](https://github.com/661818yijack/666/blob/5d72aeddd093caa8090857a2d8e3c4ec84f3ee0d/tools/progress.mjs),
parallel completion and interruption recovery. They make no model calls.

| Summary field | Meaning |
| --- | --- |
| `finished` | Completed with `valid`, `malformed` or `error`. |
| `noResult` | Started without a recorded result. |
| `notStarted` | Planned without a start event. |
| `skipped` | Explicitly omitted. |

## Match cases to runs

| Run | Focused or development inputs | Validation inputs |
| --- | --- | --- |
| [Confirmation](../results/confirmation/README.md) | [Four regressions](repair/regression.json) | [Eight confirmation cases](confirmation/hidden.json) |
| [First repair](../results/repair/README.md) | [Same regressions](repair/regression.json) | [First repair cases](repair/hidden.json) |
| [Core](../results/core/README.md) | [Development](core/dev.json) | [Core cases](core/hidden.json) |
| [Initial comparison](../results/README.md#initial-comparison) | [AC-01 through AC-12](dev.json) | [Six additional cases](unseen.json) |

The [frozen rubric](../docs/acceptance/cases-v0.1.md) applies to the first repair and confirmation.
Use the case IDs within their original run.

## Replay the earlier scores

The original scoring tools are available at the accepted v0.1 commit.
With that commit in the local Git history, export the tools to a temporary directory.
These commands read the stored results on this branch. They leave the working tree unchanged.

```sh
release=46be469c45af482540715a509d6bf9338517a110
tmp=$(mktemp -d)
git archive "$release" tools/score.mjs tools/accept.mjs tools/progress.mjs | tar -x -C "$tmp"
node "$tmp/tools/score.mjs" results/core
node "$tmp/tools/score.mjs" results/repair
node "$tmp/tools/score.mjs" results/confirmation
node "$tmp/tools/accept.mjs" results/confirmation
```

To check the failed first repair, run `node "$tmp/tools/accept.mjs" results/repair` in the same shell.
Exit code 1 records the failed focused requirement. The core run used different criteria.
