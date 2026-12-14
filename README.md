# EJJ Intent Recovery

Intent Recovery identifies the result that would satisfy the user, the evidence for that result and any uncertainty that matters.
It stops at interpretation. It does not grant permission to act.

## Design under review

The proposed algorithm uses Value-Focused Thinking (VFT).
A directed graph connects actions, intermediate objectives and outcomes the user values.
Each link carries its evidence. Trees and forests show selected paths through the graph.

| Start here | What to look for |
| --- | --- |
| [Proposed algorithm](docs/design/vft-intent-loop.md) | How the agent follows evidence, challenges a proposed solution and stops when support runs out. |
| [Worked examples](docs/design/vft-case-traces.md) | Why a working bridge can still leave patients without timely care, and how to retain a request when its purpose is unclear. |
| [Structure comparison](docs/design/vft-structure-comparison.md) | Which links a tree, forest, graph or hybrid can preserve. |

The graph and hybrid preserved every link in all 26 nonempty case networks.
The study used manually interpreted examples. It did not measure how accurately an AI discovers intent.
The graph algorithm is a design proposal. The installed skill still uses v0.1.

## Released skill

The [v0.1 skill](src/skills/ejj-intent-recovery/SKILL.md) passed its [frozen acceptance criteria](docs/acceptance/cases-v0.1.md).
The [release specification](https://github.com/ejacklab/ejj-intent-recovery/blob/46be469c45af482540715a509d6bf9338517a110/docs/design/intent-recovery-v0.1.md) records the ten requirements for that version.
On eight fresh cases, the reviewer credited both the result and the reason in seven cases.
The [confirmation report](results/confirmation/README.md) describes the missed reason and the limits of that result.

### Install

The skill is a standalone Markdown file. It needs no runtime package.
In the destination Codex project, set `REPO` to the absolute path of this checkout.
The commands stop before copying if the destination skill directory already exists.

```sh
REPO=/path/to/ejj-intent-recovery
dest=.agents/skills/ejj-intent-recovery
mkdir -p .agents/skills && mkdir "$dest" && cp "$REPO/src/skills/ejj-intent-recovery/SKILL.md" "$dest/"
```

Start a new session. The local copy leaves the EJJ plugin unchanged.

### Invoke

```text
$ejj-intent-recovery Interpret this request only. "Fix the build."
```

The requested result is a working build. The message gives no reason.
Expect `PARTIAL`, a null `WHY` and no question.

For a request with context, pass the following object after the skill name.
Use unique source IDs and reserve `request` for the user message.

```json
{"request":"Go ahead.","context":{"agent":"Archive the notes or email them?"},"evidence":{}}
```

The intended action is unclear. Expect `AMBIGUOUS`, a null `WHAT`, both alternatives and one question.

The skill returns JSON with two objects.
`intent` holds `WHAT`, `WHY` and `UNCERTAINTY`.
`disambiguation` holds the status, evidence, alternatives and optional question.
The [contract](src/skills/ejj-intent-recovery/SKILL.md#contract) defines all four statuses.

## Verify v0.1

From the repository root, use Node.js 24 and GNU coreutils.

```sh
sha256sum -c tests/confirmation/frozen.sha256
node --test tests/*.test.mjs
node tools/progress.mjs results/confirmation/progress.jsonl
node tools/score.mjs results/confirmation
node tools/accept.mjs results/confirmation
```

These commands check the fixtures and replay saved verdicts. They make no model calls.
See the [evaluation guide](tests/README.md) for fresh calls and interruption recovery.
The [results index](results/README.md) separates confirmation from earlier runs.
