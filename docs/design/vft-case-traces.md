---
format_version: 1
id: ejj.intent-recovery.vft-traces
kind: principle
category: architecture-and-design
severity: consider
checks: []
references:
  - ejj.intent-recovery.vft-structures
  - ejj.intent-recovery.vft-loop
---
# What changed when the evidence changed?

Diagrams from the [structure comparison](vft-structure-comparison.md).
The [VFT loop](vft-intent-loop.md) uses these cases to separate means, values and gaps.

## The bridge in six stages

```mermaid
flowchart TD
    B1["B1 · The chief requests a stronger steel bridge"] --> B2["B2 · Cross to the hospital"]
    B2 --> B3["B3 · Hospital across the river"]
    B3 --> B4["B4 · Patients need prompt treatment in emergencies"]
    B4 --> B5["B5 · Two hours is too long"]
    B5 --> B6["B6 · A flood could block the road"]
    B4 --> T["Prompt, reliable access to care"]
    B6 --> X["A crossing alone is insufficient"]
    classDef goal fill:#d9f3e9,stroke:#16715d,color:#103f35
    classDef gap fill:#fff1d6,stroke:#a16311,color:#603808
    class T,B4 goal
    class B5,B6,X gap
```

| Stage | Furthest result in the walk | Interpretation of the evidence |
| --- | --- | --- |
| B1 | Steel bridge | The wooden bridge keeps breaking. Keep the request. Its deeper purpose is open. |
| B2 | Hospital access | A reliable crossing helps patients reach the hospital. |
| B3 | Hospital access | Location explains the crossing. It adds no further end. |
| B4 | Access to care | Urgency is explicit. Repeated failures and recurring need support reliability. |
| B5 | Access to care | The chief rejects the delay in the example. No time limit follows. |
| B6 | Access to care | The flood is hypothetical. It challenges the crossing's sufficiency. |

The reverse walk visited care, hospital, crossing and bridge in that order.
Removing B4 and its dependent claims left the hospital as the last node.
The remaining annotations established no fundamental goal.
Removing B5 or B6 alone kept the goal and one challenge.

## Why the first-principles question mattered

The first run used three messages about a redesign that had failed several times.
The follow-up included the earlier design instruction P0.
Solid arrows show the exchange and its stated purpose. Dotted arrows show the inferred connection.

```mermaid
flowchart TD
    Q1["Q1 · Do you know what first principles are?"] --> Q2["Q2 · Why did I ask?"]
    Q2 --> Q3["Q3 · Several redesigns were still wrong"]
    Q3 --> R["Explicit trigger · The previous designs failed"]
    P["P0 · Recover the practical goal and check the requested action"] --> G["Stated standard for the algorithm"]
    R -.-> I["Possible purpose · Check whether the redesign applies the principle"]
    G -.-> I
    I --> S["A correct definition alone cannot establish a correct redesign"]
    classDef direct fill:#e3efff,stroke:#365d9c,color:#133462
    classDef inferred fill:#fff1d6,stroke:#a16311,color:#603808
    class R,G direct
    class I inferred
```

| Replay | Result |
| --- | --- |
| Q1 and Q2 | Two questions. No stated reason for the first question. |
| Q1 through Q3 | The failed redesigns explain why the user asked. |
| P0 with Q1 and Q2 | The design objective has separate support. Its connection to the question remains open. |
| P0 with Q1 through Q3 | An inferred link connects the first question to the design objective. |
| Same evidence without the inferred link | The design objective and the explicit trigger both remain. |

Here, a reason for speaking is evidence. It need not become another objective.
The extra replay used the supplied design instruction. It did not add a new user requirement.

## What survives when the goal is missing?

```mermaid
flowchart TD
    F["F1 · Fix the branch"] --> K["Repair requested"]
    K --> G["Open · Required behavior"]
    S["S1 · Cancelled orders"] --> O["Orders still appear"]
    O --> U["Open · Reporting rule"]
    T["T1 · Label every bin"] --> P["Large matching photo on each bin front"]
    L["T2 · Children can match pictures but need reading help"] --> M["Match each toy to its picture"]
    P --> M
    M --> I["Inferred · Choose a bin unaided"]
    classDef goal fill:#d9f3e9,stroke:#16715d,color:#103f35
    classDef gap fill:#fff1d6,stroke:#a16311,color:#603808
    class I goal
    class G,U gap
```

| Case | Evidence review |
| --- | --- |
| F1 | A repair can pass checks and still miss the original purpose. The message supplies no merge requirement. |
| S1 | Visibility gives no evidence about totals. Keep the observation. Do not ask for a task. |
| T1 | The photo request alone gives no evidence of a reading problem. |
| T2 | The teacher's two observations explain how matching can remove the need for reading help. |

Removing the teacher's log removed both links and kept the photo request.
In the constructed case N1, the speaker reports a dim display and explicitly wants to read the entire message.
That goal survives without a requested remedy.

## The same arrows can have different meanings

J1 and U1 are constructed examples. They have the same node IDs and the same two directed links.
The words establish different conditions for success.

```mermaid
flowchart TD
    A["A · Send the outage alert"] --> S["S · Staff avoid the closed gate"]
    A --> V["V · Visitors avoid the closed gate"]
    S -.-> J["J1 · Both outcomes matter"]
    V -.-> J
    S -.-> U["U1 · Only one group is intended"]
    V -.-> U
    J --> B["Preserve both outcomes"]
    U --> Q["Keep both readings. Which group is on the slip?"]
    classDef joint fill:#d9f3e9,stroke:#16715d,color:#103f35
    classDef choice fill:#fff1d6,stroke:#a16311,color:#603808
    class J,B joint
    class U,Q choice
```

In J1, the speaker explicitly wants both groups to avoid the gate.
In U1, the name on a slip is unclear. Keep the common purpose of avoiding the gate.
Neither specific audience has unconditional support.

The supplied cases show the same distinction.

- M1 and M2 require pottery and the fossil gallery. Keep the group together and return by 2.
  Lunch outside remains optional.
- C1 and C2 require a corrected cover. The two images differ in star detail and color.
  Preserve the inside spread. Ask which version belongs on the cover.

These readings depend on the statements. Counting branches cannot distinguish a joint requirement from a choice.

## Stop a cycle and apply a correction

```mermaid
flowchart TD
    subgraph O["O1 and O2 · Circular reasons"]
        direction TB
        A["Improve A"] --> B["Improve B"]
        B --> A
        B -->|O2 adds a purpose| R["Read the total unaided"]
    end
    subgraph C["R1 and R2 · Correction"]
        direction TB
        L["Add labels"] -.->|R1 withdrawn| S["Readers find a shelf"]
        L -->|R2 active| T["Staff return books to the correct bay"]
    end
    classDef goal fill:#d9f3e9,stroke:#16715d,color:#103f35
    classDef old fill:#fff1d6,stroke:#a16311,color:#603808
    class R,T goal
    class S old
```

O1, O2, R1 and R2 are constructed stages.

- O1 visited A and B once each. Neither explanation gave an independent reason to value a result.
- O2 visited A, B and the reading objective. The cycle did not hide the supported exit.
- R2 removed the old link and goal. The original request for labels remained.
  Replaying without R2 restored the earlier link.

A separate probe used a map. The speaker wanted the map as a keepsake and for finding the way home.
The path ended at navigation. The evidence supported both ends.
A valued result can also help achieve another valued result.

## Record of the replay

```mermaid
flowchart TD
    E["Source statements"] --> M["Annotate with source IDs"]
    M --> L["Follow links at each stage"]
    L --> A["Compare ends with values"]
    L --> B["Compare four structures"]
    A --> C["Remove evidence and repeat"]
    classDef manual fill:#fff1d6,stroke:#a16311,color:#603808
    class M manual
```

The run covered 15 cases and 27 cumulative stages.
A stage includes the previous evidence in that case, with any explicit corrections.
An annotation gives the source, its relation and the basis for an inference.
The program checked references and followed the annotated relations.
This replay measured structural preservation. See the [initial VFT study](../../results/vft.md) and the [supplied brief comparison](../../results/brief/report.md) for model results.

| Cases | Stages | Structure of the final means network |
| --- | ---: | --- |
| B, F, T, C | 6 + 1 + 2 + 2 | Tree. Cover options are annotations. |
| Q, M | 3 + 2 | Forest with separate entries. |
| S | 1 | No objective node. Keep the evidence. |
| J, U, D | 1 + 1 + 1 | Shared means. D is the badge example. |
| O, R | 2 + 2 | Cycle with an exit in O. Revised tree in R. |
| A, N, H | 1 + 1 + 1 | Two cues for one stop, one stated need, two values with a shared part. |

For A, both tactile markers and spoken cues help the user identify a stop.
For H, privacy and equal access both include using a service without disclosing a diagnosis.
The two values fit a forest. The shared part needed one reference in the separate hierarchy.

The last-node rule treats each node with no outgoing means–end link as fundamental.
It disagreed with the manually marked values in 11 stages.
They were B1–B3, F1, T1, Q1–Q3, C1–C2 and U1.
Four were final stages. This comparison measures agreement with the annotations.
The additional conversation and map probes are outside these counts.

The bridge, branch, report and question come from the user.
The repository supplies [T and M from repair cases V3 and V7](../../tests/repair/hidden.json)
and [C from confirmation case V6](../../tests/confirmation/hidden.json).
The remaining eight cases are constructed examples.
