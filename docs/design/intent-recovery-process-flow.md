---
format_version: 1
id: ejj.intent-recovery.framed-flow
kind: principle
category: architecture-and-design
severity: consider
checks: []
references:
  - ejj.intent-recovery.vft-loop
---
# Decision framing and intent recovery

Runtime flow of the [VFT skill for supplied briefs](../releases/supplied-brief.md). See the [algorithm](vft-intent-loop.md) for the evidence rules.

## Trace the need before building the graph

```mermaid
flowchart TD
    A["Read the request and relevant supplied history"] --> B["Frame the original need, changes and current state"]
    B --> C["What would count as success here?"]
    C --> D["What remains unmet without new action?"]
    C --> E["What could still fail after perfect completion?"]
    D --> F["Check scope, timing and binding requirements"]
    E --> F
    F --> G{"Can supplied evidence settle a material gap?"}
    G -->|Yes| H["Incorporate it and revise affected claims"]
    H --> B
    G -->|No| I["Map supported goals, means, parts and gaps"]
    I --> J["Check evidence and each path to success"]
    J --> K{"Does a finding change the frame?"}
    K -->|Yes| B
    K -->|No| L["Report intent, limitations and any essential question"]
    classDef frame fill:#e3efff,stroke:#365d9c,color:#133462
    classDef goal fill:#d9f3e9,stroke:#16715d,color:#103f35
    classDef check fill:#fff1d6,stroke:#a16311,color:#603808
    class A,B,C,H frame
    class D,E,F check
    class I,J,L goal
```

Use the available evidence even when the original message is a symptom or a correction.
An open answer can pass through either comparison. Keep a known request if its purpose is unknown.
Keep a binding deliverable even when the current situation meets another goal.
Return to the frame only for new evidence or a material correction to a claim.
A repeated possibility supplies no new evidence. Stop when no supported distinction changes.

## Decide what to report

```mermaid
flowchart TD
    A["Review supported claims and open issues"] --> B{"What remains open?"}
    B -->|Exclusive readings| C["Retain the alternatives and common facts"]
    B -->|Extent of known request| D["Keep scope open without forcing a choice"]
    B -->|No supported result| E["Retain observations and unknown intent"]
    B -->|Settled result| F["Keep all supported ends, limits and obligations"]
    C --> G{"Must the user settle the intended result?"}
    D --> G
    G -->|Yes| H["Ask one focused question"]
    G -->|No| I["Keep the gap"]
    E --> I
    F --> J["Keep material conditions separate from intent gaps"]
    H --> K["Return the graph and evidence"]
    I --> K
    J --> K
    K -.->|If requested| L["Summarize with the existing v0.1 contract"]
    classDef goal fill:#d9f3e9,stroke:#16715d,color:#103f35
    class K,L goal
```

Use the first applicable status in the optional summary.
Use `AMBIGUOUS` for incompatible supported readings and `UNRESOLVED` when no result is known.
Use `PARTIAL` for a known result with missing purpose, reason or another material intent gap.
Use `RESOLVED` when result and reason are supported and no intent gap remains.
A missing reason alone requires no question. A required choice with no admissible option can leave priority unresolved.
A `state` node carries a material condition. A `gap` node preserves missing meaning.
The helper lists them by ID under `review.conditions` and `review.intentGaps`. Neither triggers retrieval.
See the [matched study](../../results/brief/report.md) for the limits of the summary.
