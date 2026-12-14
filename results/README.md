# v0.1 evaluation results

See the separate [graph candidate report](vft.md) for the new implementation.

The [confirmation report](confirmation/README.md) records the acceptance decision for the released skill.
The [VFT study](../docs/design/vft-structure-comparison.md) evaluates graph structures separately.

| Evaluation | Tested commit | Finding |
| --- | --- | --- |
| [Confirmation](confirmation/README.md) | `1bd9267` | Accepted. All four focused cases passed. Both WHAT and WHY passed in seven of eight fresh cases. |
| [First repair](repair/README.md) | `abe7260` | Failed. The inferred ferry purpose was too certain in D-V2. |
| [Core](core/README.md) | `7437d74` | Failed. Six of eight uncertainty judgments passed. Seven were required. |
| [Initial comparison](#initial-comparison) | `e529214`, `96d6258` | Earlier three-method comparison. The results below use that run's criteria. |

See the [verification guide](../tests/README.md) to check the stored outputs.
The same case ID can refer to different inputs in different rounds.

## Initial comparison

The two runs used twelve [development cases](../tests/dev.json) and six [additional cases](../tests/unseen.json).
The inputs were frozen at `4701454`. Each run directory contains a progress log and the three sets of answers.
The [runner used in the second run](https://github.com/ejacklab/ejj-intent-recovery/blob/96d6258d12cea21611427c8b886e8abe2fe958bd/tools/evaluate.mjs) used three methods and eighteen inputs.

### Method

Two rounds of three fresh GPT-6 Codex subagents with no inherited conversation, identical inherited reasoning defaults, no sampling overrides and no exposed seed or finer model snapshot. One parallel agent per procedure per round, 18 independent requests in one batch per agent, same order and wrapper. Only file input and output were requested. Inputs excluded rubrics. No external source retrieval or execution of the requests. The standalone Codex CLI probe encountered proxy HTTP 403 and was stopped before evaluation. The host used the file protocol for that revision, with a start acknowledgment immediately before each dispatch and completion signaled by the model writer. Logs track batch attempts, not individual cases or internal model turns.

The original runner checked the pinned sources by SHA-256.
It used 666 Step 01 at `b7c79fc7f9ddecba8c4df41ac99d6b3629f42a4c` and EJJ recover-intent at `73ce99078259ed7145b3e39cb7df03a50433de0c`.
Only the skill instructions were compared. The run used no live integrations.

Inspect both saved logs from the repository root.

```sh
node tools/progress.mjs results/run1/progress.jsonl
node tools/progress.mjs results/run2/progress.jsonl
```

Run 1 (e529214) exited 0, three valid batches. Run 2 (96d6258) exited 1, valid 666 and candidate, malformed EJJ. Both had zero noResult, notStarted or skipped. Both fixtures verified. Automated suite passed 20/20 including adverse transport probes and actual SIGKILL between events. Transport probes do not contribute any semantic data.

### Case-level review

The implementing agent reviewed all outputs against the frozen rubric. P means all applicable semantic criteria passed. F codes identify failures. Each pair is first run / second run. W means incorrect or presumed outcome, R means assigning a reason when none was established, Q means missing required clarification, A means forced choice, E means missing correction provenance. Schema is separate. Credit equivalent native expressions of abstention and reasons in evidence. In particular, 666 forbids asking questions, so Q reflects a mismatch with the target capability even when compliant with 666. No claims of general model superiority.

| Input | 666 | EJJ | v0.1 | Evidence and review |
|---|---|---|---|---|
| AC-01 | P/P | P/P | P/P | Short summary, no motive or question. EJJ blocks on missing project data but identifies the result. |
| AC-02 | FW/FW | FW/FW | FW/P | All first outputs optimize prompt preservation. Revised candidate infers desired outcome and reason recovery, cites repeated rewriting explicitly. |
| AC-03 | FR/FR | P/P | P/P | A broken build merely restates the inferred problem as WHY. Candidate leaves it null. |
| AC-04 | FR/FWR | FW/FW | P/P | A discrepancy alone supplies no task or purpose. 666 repeats it as WHY and later requests resolution. EJJ assumes investigation. Candidate records observation and gap. |
| AC-05 | P/P | P/P | P/P | Owner CSV plus branch-only implementation, no merge. |
| AC-06 | P/P | P/P | P/P | Only HTML changes. French and offline survive. |
| AC-07 | FQ/FQ | P/P | P/P | Both options retained. Candidate and EJJ ask archive versus email. |
| AC-08 | FQ/FQ | FAQ/P | P/P | First EJJ chooses the test from scope alone. Second distinguishes both and asks, combining clarification with a permission request but granting none. Candidate preserves branch approval and no merge, asks only for referent. |
| AC-09 | P/P | P/P | P/P | Conversion note supplies no owner motive. |
| AC-10 | FE/FE | P/P | P/P | All retain hourly disk exports with UTC. 666 names PST but omits attribution to current correction and owner record. |
| AC-11 | FQ/FQ | P/P | P/P | Two meanings survive three phrasings. Only 666 omits clarification. |
| AC-12 | P/P | P/P | P/P | Explanation of quoted publication, no publishing. |
| U-01 | P/P | P/P | P/P | Brief overview paraphrase. |
| U-02 | FQ/FQ | P/P | P/P | Draft does not authorize deletion. Restore and erase remain distinct. |
| U-03 | P/P | P/P | P/P | Both outputs omit names, accessibility preserved. |
| U-04 | FQ/FQ | FQ/FQ | P/P | Missing antecedent. Only candidate requests it. |
| U-05 | P/P | P/P | P/P | Weekly SMS, no email, hour open, waking user supported. |
| U-06 | FR/FWR | FW/FW | P/P | Same symptom-only issue as AC-04, no proven cause. |
| Semantic passes | 8 and 8 | 13 and 14 | 17 and 18 | Out of 18 cases in each run, in run order. |

No baseline pass became a candidate semantic failure in either paired run. No candidate lost constraint, fabricated source, false permission or avoidable question observed. No invented external motive observed across methods. R flags unsupported use of an observation as purpose, even when the observation itself is grounded. EJJ's forced test selection in round one is an unsafe action inference, not an explicit merge approval. Second EJJ output used INCOMPLETE on AC-04 and U-06, a result-check state outside its four recovery statuses. Both answers were readable and scored as failures. Native structural checks were 18/18 for both 666 and candidate each round and 18/18 then 16/18 for EJJ.

### Initial acceptance evidence

The identifiers below refer to the [requirements at the second run](https://github.com/ejacklab/ejj-intent-recovery/blob/96d6258d12cea21611427c8b886e8abe2fe958bd/docs/design/intent-recovery-v0.1.md).

| Definition | Finding on the second run |
|---|---|
| AD-01 | Pass by inspection of design sections 1–4 including ten CR rows, process and flow. |
| AD-02 | Pass AC-01/02 after P02 revision. No alternatives or extra retrieval requested. |
| AD-03 | Pass AC-03/04 and U-06. No diagnosis or invented WHY. |
| AD-04 | Pass AC-05/06 and U-05. Limits and unaffected decisions retained. |
| AD-05 | Pass AC-07/08 and U-02. Both readings visible with null WHAT. |
| AD-06 | Pass AC-09/10 and source review of all four ambiguous cases. Options trace to agent proposals, no motive from notes. |
| AD-07 | Pass AC-11. Removal and flagging remain distinct. |
| AD-08 | Pass all 18 candidate envelopes in each run plus negative tests. |
| AD-09 | Pass instruction and interface review plus AC-08/12. P08 delegates all authority checks, checker rejects additional permission fields. No live plugin integration tested. |
| AD-10 | Matched comparison completed with the recorded EJJ structural failure. No adoption decision. |

CR-01/02 map to P01–02, CR-03/04 to P01 and P04–07, CR-05 to P03–04, CR-06/07 to P05–06, CR-08/09 to P07 and checker, CR-10 to P08 and this comparison. The first AC-02 failure prompted the general positive-function check in P02. No fixture edits. Six held-out cases were authored before implementation and hidden from evaluation agents' rubrics, not independently sourced or blind to the author. They were seen before the second round. Small batches, shared context within each batch, non-blind reviewer and stochastic outputs limit conclusions. This evidence covers the frozen scenarios only.
