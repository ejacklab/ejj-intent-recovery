# Using the original graph and v0.1 summary

Keep original evidence, ledger and request outside the graph. Submit one JSON packet per invocation, even for a batch. See [example.json](example.json) and [brief.json](brief.json). The unchanged helper runs on Node.js 24, with no network or packages.

- `node run.mjs` reads `{"input":…,"graph":…}` on standard input. It returns input, graph, review and summary. The agent interprets the text. The helper checks structure, references and path coverage, not factual support.
- `node run.mjs --v01` emits only the legacy summary. Preserve its fields when compatibility is requested.
- `node run.mjs --revise` also takes `next` (the complete new input) and optional `withdrawn` source IDs. It prunes dependencies and clears the question. New evidence can supersede a claim even if the old source is unchanged. Reinterpret the draft against the entire new input and run the full check again.

## Read the projection accurately

- `intent.WHAT` joins goals, parts, requests, limits, challenges, clues and states, or is null without a common request or goal.
- `intent.WHY` joins reason texts or is null. A graph with a goal can still lack an explicit explanation.
- `intent.UNCERTAINTY` includes conflicts and gaps for a common result. Without one it includes observations, states and gaps.
- `disambiguation.status` follows the first matching row below.
- `disambiguation.evidence` groups source IDs and supported summary fields by explicit or inferred basis. `alternatives` projects option nodes to WHAT, WHY (always null here) and refs. The question is copied from the graph.

| Condition, in priority order | Status |
|---|---|
| Option nodes exist | AMBIGUOUS |
| Neither request nor goal exists | UNRESOLVED |
| No goal, no reason or at least one gap | PARTIAL |
| Otherwise | RESOLVED |

A state alone cannot downgrade status. A supported request can have clear scope and no deeper WHY. In that case the graph may require a descriptive gap because it lacks a goal, and the summary can be PARTIAL. Neither condition alone warrants a lookup or question. A genuine extent question can also project to PARTIAL with no options. Read the graph's claims and refs, including the nodes named in `review.intentGaps` and `review.conditions`, before deciding. The summary omits check notes and individual link provenance. No label conveys approval.
