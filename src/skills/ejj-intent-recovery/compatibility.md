# Optional v0.1 projection

Return exactly `intent` and `disambiguation`. Use the original graph for evidence review.

- `intent.WHAT` combines the supported goals, their parts, requests, binding limits, material counterexamples and relevant clues. Use null without a common request or goal.
- `intent.WHY` gives the practical reasons, or null when unsupported.
- `intent.UNCERTAINTY` lists conflicts and gap texts. Include the observation when there is no supported intent. Use an empty array when there are none.
- `disambiguation.status` is `AMBIGUOUS` for incompatible alternatives. Otherwise use `UNRESOLVED` without WHAT, `PARTIAL` with a gap or missing WHY, and `RESOLVED` otherwise.
- `disambiguation.evidence` gives each source as `ref`, the array of populated fields it `supports` and its `basis`. Separate explicit and inferred claims.
- `disambiguation.alternatives` gives each option as `WHAT`, nullable `WHY` and `refs`. Use an empty array without options.
- `disambiguation.question` copies the question or null.

No status grants permission.
