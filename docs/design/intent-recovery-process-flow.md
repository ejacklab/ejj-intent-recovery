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

Proposal for review. See the [six-step design](intent-recovery-v0.1.md) and the [accepted v0.1 skill](../../src/skills/ejj-intent-recovery/SKILL.md).

For the later proposal, see the [Value-Focused Thinking loop](vft-intent-loop.md).
The diagram below preserves the earlier six-step proposal for comparison.

What change would satisfy the need behind the user's words?
Investigate that question for every message, including an observation without an explicit request.
Then ask whether perfect completion of the original action could still leave the problem unsolved.

## Proposed flow

```mermaid
flowchart TD
    READ["G1 · Read the words and relevant supplied evidence"] --> NEED["G2 · Investigate the problem or desired change"]
    NEED --> PARTS["Distinguish the statement, requested action, possible need and satisfying result"]
    PARTS -->|Action or possible result| SAT{"G3 · Could the need remain unmet if this step succeeded?"}
    PARTS -->|Neither identified| KEEP

    SAT -->|No| GOAL["Keep a possible goal"]
    SAT -->|Yes| MEANS["Identify the method or intermediate objective"]
    SAT -->|Unclear| GAP["Keep the gap open"]
    GOAL --> LINK{"Does evidence support a new practical purpose and its link?"}
    MEANS --> LINK
    GAP --> LINK
    LINK -->|Explicit or justified inference| NEXT["Follow each distinct purpose. Keep its evidence and all limits"]
    NEXT --> SAT
    LINK -->|No new support| KEEP["G4 · Preserve known requests and requirements separately from possible goals and gaps"]

    KEEP --> CHECK["G5 · Check each link against evidence, constraints and competing explanations"]
    CHECK -->|Unexamined alternative with evidence| SAT
    CHECK -->|All paths examined| FILTER["Reject unsupported links. Combine equivalent interpretations"]
    FILTER --> COUNT{"How many interpretations of success remain?"}
    COUNT -->|One| FOUND["Keep the deepest supported goal"]
    COUNT -->|Several| MANY["Keep common facts and competing goals"]
    COUNT -->|None| KNOWN{"Is a requested result known?"}
    KNOWN -->|Yes| BOUND["Keep the request. Mark the goal unknown"]
    KNOWN -->|No| OPEN["Keep the evidence. Record the missing intent"]
    FOUND --> BACK["Check any requested method against each goal. Is it sufficient? Is it necessary?"]
    MANY --> BACK
    BACK --> ASK{"Does the intended result need clarification?"}
    BOUND --> ASK
    OPEN --> ASK
    ASK -->|Yes| QUESTION["Include one focused question"]
    ASK -->|No or observation alone| OUT["G6 · Express WHAT, WHY and UNCERTAINTY with evidence, alternatives and status"]
    QUESTION --> OUT

    classDef goal fill:#e3f6ec,stroke:#206844,color:#123d28
    classDef partial fill:#fff2d8,stroke:#966014,color:#542e00
    classDef linkStep fill:#e4f0ff,stroke:#29538c,color:#142e50
    class FOUND goal
    class MANY,BOUND,OPEN partial
    class LINK,NEXT,BACK linkStep
```

## How to read the decisions

- G1 and G2. A complaint can indicate a need. Keep a possible explanation separate from a supported conclusion.
- G3. Apply the satisfaction test at each level. A completed activity can leave the problem unsolved.
  Follow a link only if a statement or a justified inference supports it.
  Stop when the link lacks evidence, repeats a meaning or adds no practical difference.
- G4. A missing purpose does not erase a known request. Keep mandatory methods, deliverables and limits.
- G5. Return to G3 only for an alternative with new meaning that has evidence and still needs examination.
  Count different conditions for success. Keep jointly required results together.
  Do not count intermediate steps or different reasons for the same result as separate goals.
  For each supported goal, compare the original action with the condition for success.
  If the problem can remain, keep the goal and reject the assumption that the action is sufficient.
  If a different method could meet the need, still keep any method that the user requires.
  If there was no proposed action, use only the evidence for the goal.
  Use the observation-only path at the final question decision only if neither a request nor a goal has support.
  A missing reason alone needs no question.
- G6. Use the [output rules](intent-recovery-v0.1.md#g6-express-the-result) only after the investigation.
  Competing goals give `AMBIGUOUS`. Use `UNRESOLVED` if neither a goal nor a requested result has support.
  A known request with an unknown goal gives `PARTIAL`.
  A known goal also gives `PARTIAL` if the reason is missing or a material gap remains.
  Otherwise use `RESOLVED`.

## The bridge and the branch

A steel bridge can carry every ambulance across the river while a flooded road still delays treatment.
Likewise, a change can pass every check and merge while users still cannot achieve their original goal.
The [two cases](intent-recovery-v0.1.md#the-bridge-and-the-branch) illustrate why G5 returns to the original action before G6 expresses intent.

## Traced examples

- [Branch repair](intent-recovery-v0.1.md#example-1-branch-repair) preserves the requested activity when the goal is unknown.
- [Cancelled orders](intent-recovery-v0.1.md#example-2-cancelled-orders) examines a possible need without assuming a reporting rule.
- [Toy bins](intent-recovery-v0.1.md#example-3-toy-bins) derives an unstated goal from a required method and a reported obstacle.
