---
format_version: 1
id: ejj.intent-recovery.vft-loop
kind: principle
category: architecture-and-design
severity: consider
checks: []
references:
  - ejj.intent-recovery.vft-structures
  - ejj.intent-recovery.vft-traces
---
# Frame the decision before building the objective graph

This design adds decision framing to Value-Focused Thinking (VFT).
First establish the situation in which the request makes sense. Then trace the objectives that matter in that situation.
See the [runtime flow](intent-recovery-process-flow.md) and [original framing pilot](../../poc/framing/protocol.md).
The [research note](../research/intent-framing.md) explains the basis and limits of this proposal.
The [supplied brief candidate](../../src/skills/ejj-intent-recovery/SKILL.md) implements this design. See the [release limits](../releases/supplied-brief.md).

## Establish the situation

```mermaid
flowchart TD
    A["Keep the request and supplied records"] --> B["Identify the subject, people and relevant period"]
    B --> C["Trace the original need and earlier failures"]
    B --> D["Trace later decisions and current conditions"]
    C --> E["Compare claims for the same subject and time"]
    D --> E
    E --> F{"Does a correction apply?"}
    F -->|Yes| G["Revise only the affected claims"]
    F -->|No or unclear| H["Keep independent evidence and unresolved conflicts"]
    G --> I["Describe the current situation and possible need"]
    H --> I
    classDef evidence fill:#e3efff,stroke:#365d9c,color:#133462
    classDef goal fill:#d9f3e9,stroke:#16715d,color:#103f35
    class A,C,D evidence
    class I goal
```

A frame describes whose need is at issue, the relevant circumstances and what would count as success.
It can be incomplete. Use these properties to guide investigation. Set no fixed questionnaire.
Keep observations, failed attempts, quoted examples and unmatched material even when there is no request.

Read the whole supplied record. Follow links by event, affected person, place, revision or decision.
Look back to the original problem. Follow its consequences through the latest available evidence.
Check adjacent activities when they change scope. Do not set a fixed message window or assume a future outcome.
Keep the source, speaker, time and scope where known. A recent claim about another subject cannot settle this one.
When credible accounts conflict, preserve the disagreement until evidence resolves it.

The caller can supply relevant records it may read. The skill identifies which missing fact matters.
It does not retrieve history, select solutions, grant permission or execute work.
New evidence can reopen a frame. Reuse unaffected claims with their sources.

## Challenge the need for change

```mermaid
flowchart TD
    A["For each supported reading, state a possible success condition"] --> B["What holds now?"]
    A --> C["What would hold without new action?"]
    A --> D["What could still fail after perfect completion?"]
    B --> E["Compare each claim with its evidence"]
    C --> E
    D --> E
    E --> F["Keep the need, remaining gap and independent obligations"]
    classDef evidence fill:#e3efff,stroke:#365d9c,color:#133462
    classDef goal fill:#d9f3e9,stroke:#16715d,color:#103f35
    class B,C,D evidence
    class F goal
```

Do this before generating options, even when the request has no known purpose or graph links.
Use an open finding when there is no basis for a comparison.
A possible future remains conditional. A present measurement alone cannot establish continued success.

| Evidence | Interpretation |
| --- | --- |
| Success already holds for the period in scope | A conditional change may be unnecessary. Keep any independent obligation to verify, deliver or maintain. |
| Another means could achieve success | The proposed method may be unnecessary. Keep it if binding. The goal can still be unmet. |
| The assignment was withdrawn | Record which obligation ended. Check how the withdrawal affects the current words. Do not substitute a new assignment. |
| The requested activity could finish while the problem persists | Retain the request and explain the limit on success. |
| No reliable observation of the state | Leave the state open. No conclusion about the need for intervention follows. |

For example, a display can already be readable while a signed confirmation is still due.
If the brief says to adjust it only when necessary, the evidence can settle the adjustment and leave confirmation outstanding.

## Establish which outcomes can coexist

```mermaid
flowchart TD
    A["Compare purpose, time, subject and obligations"] --> B{"Does evidence settle the scope?"}
    B -->|Yes| C["Keep all applicable outcomes"]
    B -->|No| D{"Does the same scope rule out coexistence?"}
    D -->|Yes| E["Keep the supported exclusive readings"]
    D -->|No or unknown| F["Keep scope open without forcing a choice"]
    C --> G["Retain common facts and limits"]
    E --> G
    F --> G
    classDef open fill:#fff1d6,stroke:#a16311,color:#603808
    class F open
```

Test the premise shared by the apparent choices. A physical conflict at one instant does not establish a conflict across time.
Keep compatible goals together only when the evidence supports joint scope.
Do not enumerate every possible combination or assume the initial list is exhaustive.
If only the extent of a common request is unknown, keep that request with a scope gap.
If the user requires one exclusive result, retain the actual alternatives.

A choir needs rows at 10. Dancers need a clear floor at 2. The times permit consideration of separate uses.
The times alone establish neither the assigned sessions nor the ability to change the layout.
If no assignment resolves scope, ask which rehearsals need preparation.
A current assignment covering both removes that question.
An explicit limit of one simultaneous booking requires a choice if the user has not made it.

## Follow each supported link

```mermaid
flowchart TD
    A["Review all candidate readings"] --> W{"New or changed claim?"}
    W -->|Yes| B["Check the claim and the link"]
    B --> C{"Evidence?"}
    C -->|Absent or contradicted| D["Set the claim aside"]
    C -->|Statement or justified inference| E["Retain the link and its basis"]
    E --> F["Trace purposes and parts"]
    F --> G["Challenge each reading"]
    D --> H["Recheck affected claims"]
    G --> H
    H --> W
    W -->|No| I["Check overall success"]
    classDef step fill:#e3efff,stroke:#365d9c,color:#133462
    classDef gap fill:#fff1d6,stroke:#a16311,color:#603808
    classDef goal fill:#d9f3e9,stroke:#16715d,color:#103f35
    class E,F step
    class D gap
    class I goal
```

Before building the graph, check whether an available source could settle a material gap in the frame.
If so, incorporate it and repeat the affected comparisons. Otherwise, preserve the gap and proceed.
Build the graph from the reviewed frame. A new contradiction about the situation reopens the frame.
Revisit only claims affected by a changed meaning or dependency. A known conflict alone cannot restart the loop.

For an objective, look for evidence of what makes it important here.
Follow every supported contribution that adds practical meaning.
For a fundamental objective, identify its distinct parts. Keep those links separate from contributions.

Keep the source, the claim and the connection between them. For an inference, explain how the facts support the connection.
A plausible reading needs evidence. Keep it conditional while a material alternative remains.
A circular explanation cannot establish an objective. Examine any independent link out of the cycle.

A correction can withdraw a link. Recheck dependent claims and keep those that have independent support.
Recheck a claim only when its meaning, evidence or dependencies change.
Combine equivalent claims and keep all their sources. Keep conflicting readings separate.
Stop when no new supported meaning or change remains. There is no fixed depth.

## Check the condition for success

```mermaid
flowchart TD
    B{"Valued in its own right?"}
    B -->|Yes| C["Keep the goal and its parts"]
    B -->|No or unclear| D["Keep known facts and gaps"]
    C -->|Means specified| F{"Can perfect completion miss the goal?"}
    C -->|No means specified| J
    F -->|Counterexample| G["Insufficient"]
    F -->|Full need covered| H["Sufficient in scope"]
    F -->|Unclear| I["Open"]
    D --> J["Check limits and alternatives"]
    G --> J
    H --> J
    I --> J
    J -->|New support or conflict| L["Return to the evidence loop"]
    J -->|No change| M["Keep the result and gaps"]
    classDef goal fill:#d9f3e9,stroke:#16715d,color:#103f35
    classDef open fill:#fff1d6,stroke:#a16311,color:#603808
    class C,M goal
    class D,I open
```

Repeat the early comparisons for each means and every goal it serves, including indirect paths.
For each means, assume that it works perfectly. Check the original action again after the goal becomes clear.
If the user gave no means, check the evidence for the goal directly.
Check whether the goal could hold without the specified means. Preserve any required method in all cases.
This check does not select a solution.

If an attempt failed, identify the capability that the user still needs.
Keep evidence about possible causes as clues. Do not assert a cause without support.
A counterexample can disprove sufficiency. It cannot establish a new motive.
A path can end because evidence ran out. Require positive evidence before calling its last node fundamental.
Keep an earlier objective if the evidence shows that it also matters in its own right.

## Read the graph in two ways

```mermaid
flowchart TD
    K["Requested steel bridge"] -->|Helps| X["Reliable crossing"]
    X -->|Helps| H["Reach the hospital"]
    H -->|Helps| T["Patients can obtain appropriate care"]
    T -->|Includes| Q["Prompt treatment in emergencies"]
    T -->|Includes| R["Reliable access whenever needed"]
    U["Chief rejects a two-hour journey"] -.->|Challenges sufficiency| K
    V["Hypothetical flooded road"] -.->|Challenges sufficiency| X
    classDef goal fill:#d9f3e9,stroke:#16715d,color:#103f35
    classDef means fill:#e3efff,stroke:#365d9c,color:#133462
    classDef counter fill:#fff1d6,stroke:#a16311,color:#603808
    class K,X,H means
    class T,Q,R goal
    class U,V counter
```

| Relation | Meaning | Evidence in the bridge story |
| --- | --- | --- |
| Helps | A means contributes to an end. | The hospital is across the river. |
| Includes | A part specifies what the user values. | The chief states the need for prompt care. |
| Inferred part | Supplied facts support an unstated condition. | Repeated failures and recurring need support reliability. |
| Challenges | A condition can prevent success. | The chief says a two-hour trip leaves the problem unsolved. |

Read forward to find the purpose. Read back from each goal to check the original request.
Use a tree when each item belongs to one parent. Use a forest for separate objectives.
Refer to the same ID when a means or a part is shared.
The [display procedure](vft-structure-comparison.md#what-changed-on-the-second-run) preserves cycles without treating them as proof.

## Express the result after review

```mermaid
flowchart TD
    A["Review the supported readings"] --> B{"Incompatible results?"}
    B -->|Yes| C["Keep common facts and alternatives"]
    B -->|No| D["Keep joint goals and requests"]
    C --> E{"Is clarification essential?"}
    D --> E
    E -->|Yes| F["Include one question"]
    E -->|No| G["Keep gaps visible"]
    F --> H["Report intent and evidence"]
    G --> H
    H -.->|If v0.1 output is required| I["Express WHAT, WHY and UNCERTAINTY"]
    classDef result fill:#d9f3e9,stroke:#16715d,color:#103f35
    class H result
```

Use the graph to check the framed interpretation. Use the v0.1 fields only to summarize the result for an existing consumer.
Keep each source with the claim it supports. Distinguish explicit evidence from inference.

| View | Content |
| --- | --- |
| WHAT | Supported ends, known requests and binding conditions. Label a known request when its purpose remains open. |
| WHY | The supported reason, obstacle or purpose. Qualify a material inference. Use `null` if no reason has support. |
| UNCERTAINTY | Missing meaning and unresolved alternatives. Keep the original observation if no intent is established. |

For a [v0.1 response](https://github.com/ejacklab/ejj-intent-recovery/blob/46be469c45af482540715a509d6bf9338517a110/src/skills/ejj-intent-recovery/SKILL.md#contract), use the first applicable status.

1. `AMBIGUOUS` applies when supported readings require different results. Retain the common facts and each distinct alternative.
2. `UNRESOLVED` applies when neither a goal nor a requested result has support. Keep the observation and the gap.
3. `PARTIAL` applies when a result is known but its purpose or another material detail remains open.
4. `RESOLVED` applies when the result and reason have support and no material gap remains.

Ask only if the user must settle a difference in the intended result.
Keep open scope as a gap when there is a common request and no exclusive choice.
Keep a limit on whether the means can succeed separate from a gap in intent.
A missing execution fact can qualify a check without requiring a question.
Use a `state` node to carry each material qualification into the summary. Check notes alone do not appear there.
A `gap` identifies missing meaning. A change to the state alone does not require clarification.
When the user requires a choice and every option violates a binding limit, keep the unresolved priority.
Ask which limit can change, if any. A missing input alone does not establish a conflict.
A bare observation or a missing reason alone needs no question.
A short summary can omit the exact links between several means and ends.
Keep the graph for review. The optional v0.1 JSON shape is unchanged. The native graph adds a state role.
