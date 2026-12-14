---
format_version: 1
id: ejj.intent-recovery.intent-framing
kind: principle
category: architecture-and-design
severity: consider
checks: []
references:
  - ejj.intent-recovery.vft-loop
---
# When does the request itself need a second look?

Research note for EJJ Intent Recovery. The proposed change is to check the situation before narrowing the choices.
The central question is “What would still be wrong if we made no change?”

## Start with the outcome

Morais, Alencar, Costa and Keeney distinguish ends people value in a particular decision from the means that help them reach those ends. The same objective can play different roles as the decision changes. In their plaster disposal case, participants first suggested familiar actions. Working back from the objectives helped them generate further possibilities.

[*Using Value-Focused Thinking in Brazil* (2013), §2, pp. 74–75][ends] and [§6, pp. 85–86][options].

## Check the premise shared by both options

Vieira and colleagues define the initial decision by its purpose, perspective and scope. They explicitly ask whether maintaining the current state belongs within that scope. They also ask why each objective matters in this decision. An answer that points to another outcome identifies a means. An answer that gives a primary reason for caring identifies a candidate fundamental objective.

[*Using Value-Focused Thinking in an Integrated Process to Support Decisions* (2024), §3.2.2, pp. 11–12][scope] and [§3.3.14, p. 20][why].

For intent recovery, a useful test is “If neither option happened, which outcome would still be missing?” Evidence that the outcome already holds can challenge the premise. Missing evidence leaves the need unresolved. A stated restriction to two options still matters.

## Use background that can change the interpretation

NASA traces objectives to goals and goals to the problem stakeholders need solved. Its guidance draws on stakeholder discussions, written requirements, operating conditions, external interfaces and constraints. It calls for recording the rationale and assumptions behind objectives and checking expectations with stakeholders.

[*NASA Systems Engineering Handbook*, SP-2016-6105 Rev 2, §§4.1.1.2.2–4.1.1.2.3, pp. 47–49][nasa].

These sources describe decision analysis and systems engineering. They do not validate an AI method for inferring intent. Background can reveal a constraint or suggest a question. Attributing a motive to this user still requires evidence specific to their situation.

## What failed in this project

The [frozen rehearsal case](https://github.com/ejacklab/ejj-intent-recovery/blob/1a21fb972aeb73e2bc3a7c159597c272f548f272/tests/vft/holdout.json#L16-L26) gives two start times and two room layouts.
The [model's graph](https://github.com/ejacklab/ejj-intent-recovery/blob/1a21fb972aeb73e2bc3a7c159597c272f548f272/results/vft-holdout/candidate.json#L405-L479) records both times.
It lists two options, zero edges and zero satisfaction checks.
It asks the user to choose one group. It assumes a single layout must serve the entire request.

The [skill](https://github.com/ejacklab/ejj-intent-recovery/blob/1a21fb972aeb73e2bc3a7c159597c272f548f272/src/skills/ejj-intent-recovery/SKILL.md#L9-L20) already tells the model to read the supplied material together.
It also asks whether a goal could be met without a specified means.
The [checker](https://github.com/ejacklab/ejj-intent-recovery/blob/1a21fb972aeb73e2bc3a7c159597c272f548f272/src/skills/ejj-intent-recovery/graph.mjs#L218-L262) requires checks only for goals reachable by contribution links.
The option count cannot establish that the options cover the situation.
An early decision about the options can thus bypass the check on necessity.

There are two independent risks. Evidence can be missing, or the interpretation can fail to use evidence already present.
More history alone cannot address the second risk. A rule to always add “both” or “neither” would still assume the original question covers the need.

## What background can establish

The [LongMemEval authors](https://github.com/xiaowu0162/LongMemEval/blob/9e0b455f4ef0e2ab8f2e582289761153549043fc/README.md#L18-L29) distinguish reasoning across sessions, changes to facts, time and abstention.
Their [data format](https://github.com/xiaowu0162/LongMemEval/blob/9e0b455f4ef0e2ab8f2e582289761153549043fc/README.md#L71-L87) identifies the sessions and turns that contain evidence.
The [CREPE authors](https://github.com/velocityCavalry/CREPE/blob/c1c88fe92ded86a1f5d4b4bcbabd0177b2263d3a/README.md#L47-L62) record a question's false assumptions and corrections separately.
These research projects address memory and factual questions. Neither establishes which goal a user values.

The [EJJ Engineering research on present conditions](https://github.com/ejacklab/ejj-engineering/blob/981ce54da422666f1262a2b024fccab67f9e4b99/staging/domain-monorepo/domains/why-planning/knowledge/research/categories/w02-current-state-and-context.md#L1-L12) distinguishes the original incident, the present situation and the desired result.
Its [discovery guidance](https://github.com/ejacklab/ejj-engineering/blob/981ce54da422666f1262a2b024fccab67f9e4b99/src/skills/ejj-discover/SKILL.md#L7-L13) preserves explicit deliverables.

For EJJ Intent Recovery, use the task or event to connect evidence across time.
A source is relevant if it can change the supported goal, scope, constraint, current state or need for clarification.
Keep its speaker, date and scope. An example from another task cannot establish this user's intent.
A later correction can change one claim while other requirements stay in force.

Trace back to the original need and previous failures. Trace forward from each relevant event to the latest available correction and current state.
For future consequences, use conditional language. Do not treat an expected result as an observed fact.
A live agent cannot use a later message until it arrives.

## A project example across revisions

The [accepted release](https://github.com/ejacklab/ejj-intent-recovery/commit/46be469c45af482540715a509d6bf9338517a110) and the [later design branch](https://github.com/ejacklab/ejj-intent-recovery/blob/fa1e266a8d633dee71f66c9b1b80b30a6a67162f/README.md) serve different purposes.
At that design revision the repository deliberately had no installable skill.
The [retirement commit](https://github.com/ejacklab/ejj-intent-recovery/commit/fa1e266a8d633dee71f66c9b1b80b30a6a67162f) explains why.
A later [implementation plan](https://github.com/ejacklab/ejj-intent-recovery/blob/1a21fb972aeb73e2bc3a7c159597c272f548f272/docs/implementation/nine-waves.md) calls for an installable graph skill.

Suppose someone reports “The skill is missing.” At the design revision, restoring the old code could undo a deliberate decision.
At the implementation revision, the same observation warrants checking the expected package.
The report alone establishes neither a request to restore the old code nor a new goal.
The relevant background is the applicable revision and its purpose. A fixed number of nearby messages cannot guarantee either.

## Proposed reasoning loop

Start with the situation the user cares about. Keep the user's request intact while checking the assumptions behind it.
The diagram gives a proposed adaptation for EJJ. It does not describe a measured improvement.

```mermaid
flowchart TD
    A["Keep the request and the relevant background"] --> B["Trace the original need, changes and current state"]
    B --> C["Identify supported conditions for success and binding requirements"]
    C --> D["With no new action, what need would remain?"]
    C --> P["With perfect completion, what need could remain?"]
    P --> E
    D --> E["Challenge assumptions about scope, timing and necessity"]
    E --> F{"Could missing evidence change the goal, scope or need for change?"}
    F -->|Yes| G{"Can the caller supply new relevant evidence?"}
    G -->|Yes| H["Supply the evidence and revisit affected claims"]
    H --> B
    G -->|No| I["Keep the gap and ask only if the user must resolve it"]
    F -->|No| J["Keep the supported goal and any limits on success"]
    I --> K["Return the interpretation with its evidence"]
    J --> K
    classDef evidence fill:#e3efff,stroke:#365d9c,color:#133462
    classDef goal fill:#d9f3e9,stroke:#16715d,color:#103f35
    classDef gap fill:#fff1d6,stroke:#a16311,color:#603808
    class A,B,H evidence
    class C,J,K goal
    class I gap
```

The current skill accepts supplied evidence only. The caller can supply relevant records that it is permitted to read.
The skill can identify the missing fact. It need not search repositories or private histories itself.
Stop when the available sources add no material distinction. Leave an unsupported purpose open.
Ask about the outcome only when the remaining uncertainty changes what the user wants.
A feasibility problem on its own gives no reason to ask the user to relax an explicit requirement.

## Apply the same request to different evidence

The first two rows use the frozen case. The last three are hypothetical variations. They add no facts to the benchmark.

| Evidence available | What the evidence supports |
| --- | --- |
| “Can you get the hall ready for the rehearsal on Saturday?” | The requested result is readiness for a rehearsal. The event, required condition and present state remain open. |
| Add the event times and layouts from the case. | Simultaneous layouts would conflict. Different start times leave joint scope possible. The duration and actual scope are unknown. If scope still matters, ask “Which Saturday rehearsals should the hall be ready for?” |
| Suppose a current assignment names only the choir. | The assignment settles scope. No need to ask the user to choose. |
| Suppose the choir is the only assignment, seating is the only condition and a current inspection confirms it. | The condition already holds. No additional setup is indicated. Preserve any separate request to verify readiness. |
| Suppose the organizer confirms that the only intended rehearsal moved elsewhere. | The old venue assumption no longer holds. Preserve the original purpose if still supported. Do not infer a new assignment at another venue. |

“The method is unnecessary”, “the goal is already met” and “the goal no longer applies” are different conclusions.
Each requires its own evidence. Missing evidence supports none of them.

## What to check before adoption

Use matched cases with the same last sentence. Change one relevant background fact at a time.
Move the deciding fact far from the request, add irrelevant recent messages and supply a later correction.
Check whether the result changes only when the evidence warrants it.
Include a genuine exclusive choice, compatible objectives, an already satisfied goal and an unresolved premise.
Check whether the model preserves a mandatory action even when another means could achieve the purpose.

These are proposed checks. The [recorded evaluation](https://github.com/ejacklab/ejj-intent-recovery/blob/1a21fb972aeb73e2bc3a7c159597c272f548f272/results/vft.md#decision) remains unchanged.

## Source locations

The two articles use archived transcriptions. The NASA link uses a mirror of the handbook. Page numbers follow the printed documents.

[ends]: https://github.com/johnurbanik/prospector/blob/1a9558edcdef8aac9deb9f4f06c6a8ed2385085e/research/texts/2013_morais_using_value_focused_thinking_in_brazil.txt#L63-L102
[options]: https://github.com/johnurbanik/prospector/blob/1a9558edcdef8aac9deb9f4f06c6a8ed2385085e/research/texts/2013_morais_using_value_focused_thinking_in_brazil.txt#L493-L516
[scope]: https://github.com/johnurbanik/prospector/blob/1a9558edcdef8aac9deb9f4f06c6a8ed2385085e/research/texts/2024_vieira_using_value_focused_thinking_in_an_integrated_process_t.txt#L486-L514
[why]: https://github.com/johnurbanik/prospector/blob/1a9558edcdef8aac9deb9f4f06c6a8ed2385085e/research/texts/2024_vieira_using_value_focused_thinking_in_an_integrated_process_t.txt#L884-L901
[nasa]: https://raw.githubusercontent.com/Qi-XM/NASA-SYSTEMS-ENGINEERING-HANDBOOK/150a7758ea94709af559bc234c5bac59a793a242/nasa_systems_engineering_handbook.pdf#page=57
