# Optional v0.1 projection

Return exactly `intent` and `disambiguation`. Use the original graph for evidence review.

- `intent.WHAT` combines the supported goals, their parts, requests, binding limits, material counterexamples, relevant clues and material state qualifications. Use null without a common request or goal.
- `intent.WHY` gives the practical reasons, or null when unsupported.
- `intent.UNCERTAINTY` lists conflicts and gap texts. With no common result include observations and state descriptions here to avoid implying a request. Use an empty array when there are none.
- `disambiguation.status` is `AMBIGUOUS` for incompatible alternatives. Otherwise use `UNRESOLVED` without WHAT, `PARTIAL` with a gap or missing WHY, and `RESOLVED` otherwise.
- `disambiguation.evidence` gives each source as `ref`, the array of populated fields it `supports` and its `basis`. Separate explicit and inferred claims.
- `disambiguation.alternatives` gives each option as `WHAT`, nullable `WHY` and `refs`. Use an empty array without options.
- `disambiguation.question` copies the question or null.

The graph review lists `conditions` and `intentGaps` by node ID. Follow those IDs to the original claims, sources and inference notes. State alone cannot require a question or change status. A consumer must use the graph to distinguish individual evidence links. The short form retains the original fields and omits check notes.

No status grants permission.
