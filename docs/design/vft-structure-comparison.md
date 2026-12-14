---
format_version: 1
id: ejj.intent-recovery.vft-structures
kind: principle
category: architecture-and-design
severity: consider
checks: []
references:
  - ejj.intent-recovery.vft-loop
  - ejj.intent-recovery.vft-traces
---
# Which structure fits Value-Focused Thinking?

This study compares four ways to represent the [proposed algorithm](vft-intent-loop.md).
The [case diagrams](vft-case-traces.md) show the evidence behind the examples.

## Recommendation

Keep one directed graph with a type and evidence for each link.
For review, show each objective with its branches. Use a reference when a branch occurs again.
This hybrid uses the graph as the only record of meaning.

```mermaid
flowchart TD
    E["User statements, observations and corrections"] --> G["One graph with evidence"]
    G -->|What does this help achieve?| M["Means and ends"]
    G -->|What does success include?| H["Fundamental objectives and their parts"]
    M -->|Trace each path| A["Bridge → crossing → hospital → care"]
    H -->|Show each part| B["Care must be prompt and reliable"]
    G -->|What remains open?| C["Gaps, competing readings and limits"]
    classDef primary fill:#d9f3e9,stroke:#16715d,color:#103f35
    classDef gap fill:#fff1d6,stroke:#a16311,color:#603808
    class G,A,B primary
    class C gap
```

The graph and hybrid preserved all links in every network in the study.
The hybrid adds a way to inspect them. The runs did not measure reading speed or user preference.

A review of the bridge request needs both views.
A reliable crossing helps people reach care.
Prompt treatment describes part of success. It is a different relation.

## Results of the comparison

The study used manual annotations for the evidence and links in each case.
A Python loop encoded each input, decoded it and compared the node IDs and directed links.
A structure passed only if it preserved the complete set.
The comparison used means–end links. All four structures had the same evidence and other annotations.

| Input set | Inputs | Tree | Forest | Graph | Hybrid |
| --- | ---: | ---: | ---: | ---: | ---: |
| Stages with at least one node | 26 | 16 | 21 | 26 | 26 |
| Final stage of each nonempty case | 14 | 7 | 10 | 14 | 14 |
| Five nodes in a fixed order | 1,024 | 24 | 120 | 1,024 | 1,024 |
| Four nodes, both directions allowed | 4,096 | 64 | 125 | 4,096 | 4,096 |

```mermaid
flowchart TD
    B["15 cases · 27 stages"]
    B --> C["26 nonempty networks"]
    B --> D["1 observation only"]
    C --> E["Try all four structures"]
    E --> F{"Same IDs and links?"}
    F -->|Yes| G["Count one pass"]
    F -->|No| H["Record the conflict"]
    classDef pass fill:#d9f3e9,stroke:#16715d,color:#103f35
    classDef open fill:#fff1d6,stroke:#a16311,color:#603808
    class G pass
    class D,H open
```

The final stages are a subset of the first row. The sales report remained in the evidence review.
The other two rows cover generated structures. Their frequency says nothing about the frequency of real requests.
These counts measure representation. They do not measure an AI model's ability to discover goals.

## When a tree or a forest is enough

The arrows point from each means to the end it serves.
The boxes without arrows show independent objectives.

```mermaid
flowchart TD
    subgraph A["Tree · Case A1"]
        direction TB
        T["Tactile markers"] --> I["Identify my stop unaided"]
        S["Spoken cues"] --> I
    end
    subgraph M["Forest · Case M2"]
        direction TB
        P["Attend pottery"]
        F["Visit the fossil gallery"]
    end
    classDef objective fill:#d9f3e9,stroke:#16715d,color:#103f35
    class P,F,I objective
```

| Case | Nodes | Links | Tree | Forest |
| --- | ---: | ---: | --- | --- |
| A1 | 3 | 2 | Yes | Yes |
| M2 | 2 | 0 | No | Yes |

In A1, both cues serve one objective. Each has one parent.
In M2, the class must do both activities. The two objectives have no stated means–end link.
The evidence record keeps the joint requirement, the deadline and the rule to keep the group together.

A forest can show separate ends without inventing a parent.
If a single diagram needs a heading, a title can group the ends without asserting another objective.

## Where the structure matters

In case D1, a person needs one badge for both the entrance and the lift.
Both contribute to independent access to the flat.

```mermaid
flowchart TB
    subgraph G["Means → end"]
        direction TB
        B["B · Badge"] --> E["E · Open entrance"]
        B --> L["L · Release lift"]
        E --> H["H · Reach home unaided"]
        L --> H
    end
    subgraph V["Review from the goal"]
        direction TB
        H2["H · Reach home unaided"] --> E2["E · Entrance"]
        H2 --> L2["L · Lift"]
        E2 --> B2["B · One badge"]
        L2 --> R["Reference to B"]
    end
    classDef goal fill:#d9f3e9,stroke:#16715d,color:#103f35
    classDef shared fill:#e3efff,stroke:#365d9c,color:#133462
    class H,H2 goal
    class B,B2,R shared
```

| Structure | Rule used in the run | Result for D1 |
| --- | --- | --- |
| Tree | One root. Each other node has one parent toward the end. | B needs two parents. |
| Forest | Permit separate roots. Keep the same parent rule. | B still needs two parents. |
| Graph | Store the targets of each node. | All four links remain. |
| Hybrid | Read the graph from its ends. Expand an ID once. Refer to it on later visits. | One reference restores the fourth link. |

A copy with a reference keeps the same identity. A copy without that reference can imply two badges.

## What changed on the second run

The first display started at nodes with no outgoing link.
For an uncovered cycle, it started at the first remaining ID.
Reversing the visit order changed the number of references in 468 of 4,096 networks.

```mermaid
flowchart TB
    subgraph INPUT["Smallest example found"]
        direction TB
        C["2"] --> A["0"]
        A --> B["1"]
        B --> A
        D["3 · Separate"]
    end
    subgraph READ["Revised display"]
        direction TB
        U["Entry 0"] --> V["1"]
        U --> W["2"]
        V --> R["Reference to 0"]
        Z["Entry 3"]
    end
    classDef entry fill:#d9f3e9,stroke:#16715d,color:#103f35
    classDef repeat fill:#fff1d6,stroke:#a16311,color:#603808
    class U,Z entry
    class R repeat
```

Group nodes that can reach each other. Each group is a strongly connected component.
For each component with no link to another component, choose its lowest ID as a display entry.
Follow incoming links. Keep every original link, including the links inside a cycle.

| Run | Example, forward order | Example, reverse order | Networks with different counts |
| --- | ---: | ---: | ---: |
| First | 1 | 2 | 468 |
| Revised | 1 | 1 | 0 |

Both display rules preserved all links in the 26 nonempty stages and both sets of generated networks.
The reference position can still vary. Use a stable sort for a consistent drawing.
A display entry has no special status as a user goal.

## How to repeat the comparison

```mermaid
flowchart TD
    A["Choose the allowed arrows"] --> B["Select the next subset of arrows"]
    B --> C["Build all four representations"]
    C --> D["Decode and compare in both visit orders"]
    D --> E{"Any subsets left?"}
    E -->|Yes| B
    E -->|No| F["Compare the totals and inspect failures"]
    classDef result fill:#d9f3e9,stroke:#16715d,color:#103f35
    class F result
```

1. Give each node one ID. Keep isolated nodes. Exclude links from a node to itself.
2. For IDs 0 through 4, allow each lower ID to point to each higher ID.
   The ten possible arrows give 2¹⁰ subsets.
3. For IDs 0 through 3, allow all twelve directed arrows. This gives 2¹² subsets.
   Of these, 3,553 contained a cycle. Start a walk at each ID. All 16,384 walks stopped.
4. For each subset, apply the four rules above. Reject invalid parent counts or cycles in strict trees and forests.
   Check that each reference resolves to an ID. Repeat in reverse visit order.
5. Repeat the five-node comparison with every arrow reversed.
   If either orientation counts, 47 inputs fit a tree and 188 fit a forest.
   The diamond still fails both rules.

For a separate count check, a five-node ordered tree has 4 × 3 × 2 × 1 possible parent assignments.
A forest also permits no parent at each node. This gives 5 × 4 × 3 × 2 × 1 assignments.

Morais, Alencar, Costa and Keeney distinguish the [hierarchy and the means–ends network](https://github.com/johnurbanik/prospector/blob/1a9558edcdef8aac9deb9f4f06c6a8ed2385085e/research/texts/2013_morais_using_value_focused_thinking_in_brazil.txt#L96-L102).
Vieira and colleagues describe both in [sections 3.3.16 and 3.3.17](https://doi.org/10.1590/0101-7438.2023.043.00276110).
The evidence rules, display procedure and counts here belong to this EJJ study.
