# EJJ Intent Recovery

Intent Recovery identifies the result that would satisfy the user, the evidence for that result and any uncertainty that matters.
It stops at interpretation. It does not grant permission to act.

This branch contains the [VFT skill candidate](src/skills/ejj-intent-recovery/SKILL.md).
The candidate failed independent acceptance on uncertainty and clarification. Keep the accepted version in use.
Read the [nine-wave plan](docs/implementation/nine-waves.md), [verification guide](docs/implementation/verification.md)
and [measured results](results/vft.md) before adoption.

## Decision framing under review

Read the [proposed runtime flow](docs/design/intent-recovery-process-flow.md), [updated design](docs/design/vft-intent-loop.md),
[nine waves](poc/framing/protocol.md) and [matched pilot](results/framing.md).
The pilot changes one instruction in memory. The installable folder still contains the earlier graph candidate.
Both versions scored 11/12 on full graphs. The framed summary gained one case. The study does not establish a release improvement.

## Install in a project

In the destination Codex project, set `repo` to the absolute path of this checkout.
Copy the complete folder. The commands stop before copying if the destination directory already exists.

```sh
repo=/path/to/ejj-intent-recovery
dest=.agents/skills/ejj-intent-recovery
mkdir -p .agents/skills && mkdir "$dest" && cp -R "$repo/src/skills/ejj-intent-recovery/." "$dest/"
```

Start a new session and invoke the skill explicitly.

```text
$ejj-intent-recovery Interpret this request only. "Fit a ramp at the entrance. I need to reach the reading room in my wheelchair. There are more stairs inside."
```

The result should keep the ramp request, the goal of reaching the room and the remaining barrier.
The AI returns the evidence graph. Request a v0.1 projection for older consumers.
Node.js 24 runs the optional checks and displays. To inspect a prepared packet from the repository root, run

```sh
skill=src/skills/ejj-intent-recovery
node "$skill/run.mjs" < "$skill/example.json"
node --test
```

## Value-Focused Thinking

The candidate uses Value-Focused Thinking (VFT) to trace a requested action to its purpose.
A directed graph connects actions, intermediate objectives and outcomes the user values.
Each link carries its evidence. Trees and forests show selected paths through the graph.

| Start here | What to look for |
| --- | --- |
| [Decision framing proposal](docs/design/vft-intent-loop.md) | How the agent follows evidence, challenges a proposed solution and stops when support runs out. |
| [Worked examples](docs/design/vft-case-traces.md) | Why a working bridge can still leave patients without timely care, and how to retain a request when its purpose is unclear. |
| [Structure comparison](docs/design/vft-structure-comparison.md) | Which links a tree, forest, graph or hybrid can preserve. |

The graph and hybrid preserved every link in all 26 nonempty case networks.
The study used manually interpreted examples. It did not measure how accurately an AI discovers intent.

## Earlier release and evidence

The [accepted v0.1 skill](https://github.com/ejacklab/ejj-intent-recovery/blob/46be469c45af482540715a509d6bf9338517a110/src/skills/ejj-intent-recovery/SKILL.md) remains available at its release commit.
The [recorded results](results/README.md) apply only to the versions tested in those runs.

The [verification guide](tests/README.md) explains how to check the frozen cases, inspect the original progress logs
and reproduce the earlier scores. The [progress helper](tools/progress.mjs) is independent of the skill.
