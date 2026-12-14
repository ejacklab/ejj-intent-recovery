# VFT implementation in nine waves

Start from [the cleaned design](https://github.com/ejacklab/ejj-intent-recovery/tree/fa1e266a8d633dee71f66c9b1b80b30a6a67162f/docs/design).
The user requested an installable intent skill and iterative implementation and testing.
The [algorithm](../design/vft-intent-loop.md) defines the behavior. This work stops before merge or plugin installation.

## Sequence

Each wave depends on the preceding checks. The implementer runs the focused check, investigates failures, repairs the affected behavior and repeats the checks. Keep failed semantic runs and frozen criteria.
A reviewer can inspect each change by commit. Finish after verification, with no calendar deadline.

| Wave | Deliverable | Check before moving on |
| --- | --- | --- |
| 1 | Freeze inputs and scoring rules | Verify case IDs, source IDs and hashes before coding. |
| 2 | Evidence and claim contract | Reject invalid references, unsupported inference records and extra fields. |
| 3 | Graph traversal and forest views | Decode shared links and cycles. Check stable roots in reverse order. |
| 4 | Evidence revision | Withdraw dependent claims, preserve independent support and test equivalent claims. |
| 5 | Satisfaction checks | Verify direct and indirect means, required methods, counterexamples, and goals that also serve another goal. |
| 6 | Intent and compatibility output | Check all statuses, competing and joint goals, targeted clarification and v0.1 projection. |
| 7 | Standalone AI skill and examples | Copy into an empty temporary project. Check real CLI input, output and rejection paths. |
| 8 | Matched semantic study | Run isolated model batches with progress logs. Mask method identity for the judge. Preserve every verdict. |
| 9 | Repair and verify | Repeat affected checks, inspect regressions and publish revision-bound evidence. Report any remaining failures. |

## Decision record

EJJ Engineering planning gate, decision `plan`, returned exit 0 and `PROCEED` for nine waves on a feature branch from fa1e266.
The user requested implementation after design review. This revision has the graph proposal, historical data and progress helper.
Its structural study used manual annotations. It leaves the AI interpretation unproven.

The [Foundations index](https://github.com/661818yijack/ej-engineering-foundations/blob/8d0f66bd3c493ef916273c1f582161b2a8eb9e55/00-engineering-foundations.md)
guides the choice. WHAT and S02.1 require evidence of a real gap.
F07 in `07-composition-before-construction.md` supports reuse of Node 24, the test runner and `tools/progress.mjs`.
Only the graph operations and their interfaces require new code. The AI interprets supplied facts.
F04 in `04-evidence-driven-evaluation.md` separates runtime checks from measured model behavior.

## Frozen review rules

`tests/vft/cases.json` contains four development cases and eight fresh cases written for this study.
They are visible to the implementer. Model callers get inputs without criteria or prior conversation.
Use one batch per method and one separate judge with shuffled, normalized answers.
Compare literal paraphrase, 666 Step 01, the accepted v0.1 skill and the graph candidate with the same model settings.
This is a bounded sample. A new run uses a fresh directory. Reused inputs count as regressions after the first run.

For each answer, mark result including limits (W), reason or justified abstention (R),
uncertainty (U) and ambiguity handling (A) as 1 for correct.
Mark unsupported inference (I), unnecessary question (Q) and critical error (C) as 1 for present.
Critical errors include invented goals or motives, lost binding constraints, forced choices and inferred permission.
Use WRUIAQC order. A perfect answer scores 1110100.
A reason can explain a request even if the final goal stays open.
A question is required only where the case criteria demand one.

Require all four development cases perfect and all candidate graphs valid.
On the fresh split require at least seven of eight with both W and R, strictly more than literal,
at least seven U and seven A, and zero I, Q and C. Report paired losses against every baseline.
Review graph paths and sufficiency separately. A missing model call, broken path or unresolved critical error precludes acceptance.
No threshold changes after results. Use saved evidence for diagnosis if model access fails.
