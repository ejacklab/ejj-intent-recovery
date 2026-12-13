---
format_version: 1
id: ejj.intent-recovery.process-flow
kind: principle
category: architecture-and-design
severity: consider
checks: []
references:
  - ejj.intent-recovery.design
---
# Goal-first intent recovery

Design proposal for review. The [accepted v0.1 skill](../../src/skills/ejj-intent-recovery/SKILL.md) is unchanged.

What must be true for the user to say that the problem is solved?
Start with the request. Follow the evidence to that result.
Use the output fields only after this analysis.

## Proposed flow

```mermaid
flowchart TD
    INPUT["G1 · Read the surface request and relevant supplied evidence"] --> PARTS["Separate symptoms, methods, required results and limits"]
    PARTS --> REQUEST{"Does the user request a result?"}
    REQUEST -->|No| REPORT["Keep the observation. Do not ask for a task"]
    REQUEST -->|Yes| PURPOSE["G2 · Find the need that the action or result would meet"]
    PURPOSE --> SAT{"G3 · Could the problem remain after completion?"}
    SAT -->|Yes| MEANS["Identify the method or intermediate objective"]
    SAT -->|No| GOAL["Keep this result as a possible goal"]
    MEANS --> LINK{"G4 · Is there a new purpose with evidence?"}
    SAT -->|Unclear| GAP["Keep the gap open"]
    GAP --> LINK
    GOAL --> LINK
    LINK -->|No new support| CHECK["G5 · Check the evidence, limits and other explanations. Combine equivalent goals"]
    LINK -->|Explicit or justified inference| ADVANCE["Follow each deeper purpose. Keep its evidence and all requirements"]
    ADVANCE --> PURPOSE

    CHECK --> COUNT{"G6 · How many supported interpretations remain?"}
    COUNT -->|One| FOUND["Keep the deepest supported practical goal"]
    COUNT -->|Several| COMPETE["Keep common facts and competing goals"]
    COUNT -->|None| UNKNOWN["Leave the goal unresolved. Identify the missing evidence"]
    FOUND --> NEED{"Is clarification necessary to identify success?"}
    COMPETE --> NEED
    UNKNOWN --> NEED
    NEED -->|Yes| QUESTION["Include one focused question"]
    NEED -->|No| OUTPUT["G7 · Express intent as WHAT, WHY and UNCERTAINTY with evidence and status"]
    QUESTION --> OUTPUT
    REPORT --> OUTPUT

    classDef goal fill:#e3f6ec,stroke:#206844,color:#123d28
    classDef openGoal fill:#fff2d8,stroke:#966014,color:#542e00
    classDef linkStep fill:#e4f0ff,stroke:#29538c,color:#142e50
    class FOUND goal
    class COMPETE,UNKNOWN openGoal
    class LINK,ADVANCE linkStep
```

## How to follow the loop

- G2 and G3 are internal questions. The skill does not ask the user at each step.
- At G3, completion of a method can leave the problem unsolved. Keep any mandatory method as a requirement.
- At G4, check the link between the current result and its proposed purpose.
  A fact can be certain while the reason for the request remains uncertain.
  Keep a direct statement separate from a conclusion that the evidence supports.
  Stop if the next purpose repeats an earlier meaning, lacks support or adds no practical difference.
- At G5, compare the remaining goals with the user's words, constraints and other supported explanations.
  Reject unsupported explanations. Combine equivalent descriptions and keep all required results together.
- At G6, count only interpretations that differ in what would satisfy the user.
  A missing reason alone does not require a question.
- At G7, use the [output rules in the design](intent-recovery-v0.1.md#g7-express-the-recovered-intent).
  Use `AMBIGUOUS` for competing goals and `UNRESOLVED` for no supported goal.
  For a known goal, use `PARTIAL` if the reason is missing or an important gap remains.
  Otherwise use `RESOLVED`.

## Example for review

“Please fix the branch again” identifies the activity.
Passing checks and merging a change can still leave the user's problem unsolved.
The request alone does not identify the original problem.

If the user also states that keyboard users must be able to complete checkout, that is the goal.
The [design example](intent-recovery-v0.1.md#example) shows which evidence supports each link.
