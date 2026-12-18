# EJJ Intent Recovery

Intent Recovery identifies the result that would satisfy the user, the evidence for that result and any uncertainty that matters.
It stops at interpretation. It does not grant permission to act.

## EJJ Intent Recovery 2.0

Use [the 2.0 skill](src/skills/ejj-intent-recovery-v2/SKILL.md) for follow-ups that may depend on a prior decision.
It starts with [Value-Focused Thinking](src/skills/ejj-intent-recovery-v2/references/vft-concept.md).
When a missing fact could change the result, scope or binding terms, it applies the
[Context Discovery procedure](src/skills/ejj-intent-recovery-v2/references/discovery.md)
to permitted originals and reassesses the request. Clear requests need no project lookup.
[Evidence selection](src/skills/ejj-intent-recovery-v2/references/context-concept.md) and
[a worked handoff](src/skills/ejj-intent-recovery-v2/references/handoff.md) are included.

From the root of this checkout, install a fresh copy into the project.

```sh
name=ejj-intent-recovery-v2
mkdir -p .agents/skills && mkdir ".agents/skills/$name" && cp -R "src/skills/$name/." ".agents/skills/$name/"
```

Invoke `$ejj-intent-recovery-v2` with a request. For example, ask it to interpret “Keep the approved timeout”
with a reference to the relevant decision. It uses up to five project lookups by default, respects a smaller
limit or a no-search instruction and asks one focused question if a material decision remains open.
Ordinary chat returns a concise interpretation. Structured packets retain the evidence graph.
The optional Node.js 24 helper validates a prepared graph. The agent handles discovery and interpretation.

```sh
skill=src/skills/ejj-intent-recovery-v2
node "$skill/run.mjs" < "$skill/example.json"
node --test
```

The earlier supplied-brief skill remains available below. Its historical evaluations apply only to the versions tested.

## Intent recovery from a supplied brief

Read the [release notes and exclusions](docs/releases/supplied-brief.md), [nine-wave plan](docs/implementation/supplied-brief.md),
[measured comparison](results/brief/report.md) and [verification guide](docs/implementation/brief-verification.md).
The [packaged skill](src/skills/ejj-intent-recovery/SKILL.md) frames the decision before building the objective graph.
It operates on supplied material. It has no history retrieval or persistent memory.
Use the graph for scope decisions. In [case T6](results/brief/report.md#known-miss-in-t6), the optional v0.1 summary returned `PARTIAL` with no alternatives even though two programs could be in scope.

## Install the supplied-brief skill in a project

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
You can also give the skill a brief followed by the requested action. For a structured example, see the
[caption brief](src/skills/ejj-intent-recovery/brief.json). The AI returns the evidence graph. Request a v0.1 projection for older consumers.
Node.js 24 runs the optional checks and displays. To inspect a prepared packet from the repository root, run

```sh
skill=src/skills/ejj-intent-recovery
node "$skill/run.mjs" < "$skill/example.json"
node --test
```

## Value-Focused Thinking

The skill uses Value-Focused Thinking (VFT) to trace a requested action to its purpose.
A directed graph connects actions, intermediate objectives and outcomes the user values.
Each link carries its evidence. Trees and forests show selected paths through the graph.

| Start here | What to look for |
| --- | --- |
| [Decision framing algorithm](docs/design/vft-intent-loop.md) | How the agent follows evidence, challenges a proposed solution and stops when support runs out. |
| [Runtime flow](docs/design/intent-recovery-process-flow.md) | How the skill separates current conditions from missing intent. |
| [Worked examples](docs/design/vft-case-traces.md) | Why a working bridge can still leave patients without timely care, and how to retain a request when its purpose is unclear. |
| [Structure comparison](docs/design/vft-structure-comparison.md) | Which links a tree, forest, graph or hybrid can preserve. |

The graph and hybrid preserved every link in all 26 nonempty case networks.
The study used manually interpreted examples. It did not measure how accurately an AI discovers intent.

## Earlier release and evidence

The [earlier graph comparison](results/vft.md) and [framing pilot](results/framing.md) describe their own tested revisions.
For the original pilot runner, use the [pilot checkout](https://github.com/ejacklab/ejj-intent-recovery/tree/de1de40d74cacdd5e56cd34f0f526348a17a1835).
The [accepted v0.1 skill](https://github.com/ejacklab/ejj-intent-recovery/blob/46be469c45af482540715a509d6bf9338517a110/src/skills/ejj-intent-recovery/SKILL.md) remains available at its release commit.
The [recorded results](results/README.md) apply only to the versions tested in those runs.

The [historical verification guide](tests/README.md) explains how to check the frozen cases, inspect the original progress logs
and reproduce the earlier scores. The [progress helper](tools/progress.mjs) is independent of the skill.
