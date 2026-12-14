# EJJ Intent Recovery

Intent Recovery identifies the result that would satisfy the user, the evidence for that result and any uncertainty that matters.
It stops at interpretation. It does not grant permission to act.

This branch contains the design and its supporting evidence. It has no installable skill.
The graph algorithm is under review.

## Value-Focused Thinking

The proposed algorithm uses Value-Focused Thinking (VFT) to trace a requested action to its purpose.
A directed graph connects actions, intermediate objectives and outcomes the user values.
Each link carries its evidence. Trees and forests show selected paths through the graph.

| Start here | What to look for |
| --- | --- |
| [Proposed algorithm](docs/design/vft-intent-loop.md) | How the agent follows evidence, challenges a proposed solution and stops when support runs out. |
| [Worked examples](docs/design/vft-case-traces.md) | Why a working bridge can still leave patients without timely care, and how to retain a request when its purpose is unclear. |
| [Structure comparison](docs/design/vft-structure-comparison.md) | Which links a tree, forest, graph or hybrid can preserve. |

The graph and hybrid preserved every link in all 26 nonempty case networks.
The study used manually interpreted examples. It did not measure how accurately an AI discovers intent.

## Earlier release and evidence

The [accepted v0.1 skill](https://github.com/ejacklab/ejj-intent-recovery/blob/46be469c45af482540715a509d6bf9338517a110/src/skills/ejj-intent-recovery/SKILL.md) remains available at its release commit.
The [recorded results](results/README.md) apply only to the versions tested in those runs.

The [verification guide](tests/README.md) explains how to check the frozen cases, inspect the original progress logs
and reproduce the earlier scores. The [progress helper](tools/progress.mjs) is independent of the skill.
