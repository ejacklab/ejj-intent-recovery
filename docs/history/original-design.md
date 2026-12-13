# EJJ Intent Recovery — Design v0.1

**Status:** Proposed design; not implemented or experimentally validated  
**Date:** 2026-12-13  
**Source basis:** 666 Step 01; VerDICT-inspired verified diversification and consolidation.

## 1. Objective

Create an intent-recovery skill that identifies **WHAT fundamental result would satisfy the user's request** and **WHY the user wants that result, as supported by actual evidence**.

The current EJJ recovery procedure primarily reconstructs previously accepted goals, decisions, scope, approvals, and evidence. Such context is useful, but it must not replace actual natural-language intent reasoning. The new capability must distinguish intended outcomes from rewritten prompts, requested methods, implementation steps, agent proposals, and unsupported assumptions.

**Outcome:** A downstream agent receives accurate, evidence-grounded WHAT / WHY / UNCERTAINTY, including material competing interpretations where necessary, without silent changes to scope or authorization.

**Non-goals:** No scenario/probability generation, implementation planning, automatic approval, replacement of EJJ V02–V05 governance, or exhaustive history retrieval for clear requests.

## 2. Core requirements (10 maximum)

| ID | Requirement |
|---|---|
| CR-01 | Recover **WHAT** as the fundamental satisfying outcome, not a prompt paraphrase or task-step list; preserve multiple explicitly requested results. |
| CR-02 | Recover **WHY** only from stated or defensibly evidenced practical reasons; output `null` when unknown and never fabricate motives or causes. |
| CR-03 | Preserve explicit constraints, exclusions, accepted decisions, and open choices without silently changing them. |
| CR-04 | Distinguish direct user statements, supported inference, and unknowns; retain genuine evidence references for material interpretations. |
| CR-05 | Use a direct interpretation fast path for clear requests; retrieve further context only when it could materially change meaning. |
| CR-06 | For material ambiguity, derive candidates from relevant evidence and verify each during generation (VerDICT-style adaptation); never generate alternatives merely to fill a quota. |
| CR-07 | Consolidate semantically equivalent supported candidates, but preserve materially different supported interpretations rather than averaging or guessing. |
| CR-08 | Abstain on unsupported meaning; ask at most one focused question only when unresolved ambiguity materially affects the intended outcome or next decision. |
| CR-09 | Return the exact 666 three-field `WHAT`, `WHY`, `UNCERTAINTY` contract inside an EJJ envelope containing status, evidence, alternatives, and question. |
| CR-10 | Keep interpretation separate from execution authorization; require matched, evidence-backed behavioral evaluation against 666 Step 01 and existing EJJ recovery before adoption. |

## 3. Solution explanation

### 3.1 Design rationale

**666 Step 01** defines a restrained semantic contract: WHAT = the fundamental result; WHY = a supported practical reason, not an invented motive; UNCERTAINTY = material unknowns. Unknown fields can be `null`. It explicitly stops before planning or authorizing.

**VerDICT-style adaptation:** In ambiguous retrieval-augmented question answering, verified diversification generates candidates grounded in relevant evidence, checks whether they are answerable, then consolidates overlapping alternatives. Here we adapt that principle to *intent interpretations*. Its published findings do not establish improved intent recovery; matched tests must validate this transfer.

**EJJ boundary:** Existing `ejj-recover-intent` provides context/source discovery and decision preservation. Its downstream V02 (target), V03 (operation), V04 (impact), V05 (authority), E01 (source acquisition), and result checks retain their roles. A recovered intention is not an approval.

### 3.2 Process

| Stage | Input → operation → output |
|---|---|
| P01 Parse | Current message → distinguish expressed result, reason, method, constraints, quoted content, and existing choices → request signals. |
| P02 666 pass | Signals + already available context → derive provisional WHAT, WHY, UNCERTAINTY without inventing reasons → initial intent. |
| P03 Materiality check | Initial intent → assess whether unclear references change outcome, constraints, or action → direct exit or P04. |
| P04 Selective evidence | Material gaps → inspect only relevant available history/accepted records; retrieve specific additional sources if useful and permitted → evidence set with provenance. |
| P05 Verify-as-you-diversify | Evidence → derive candidate WHAT/WHY interpretations and immediately test consistency with user words, constraints, accepted decisions and source support → supported candidates or abstention. |
| P06 Consolidate | Supported candidates → merge semantic duplicates and preserve materially different interpretations and conflicts → alternatives/unknowns. |
| P07 Resolve | Evidence and alternatives → status RESOLVED, PARTIAL, AMBIGUOUS or UNRESOLVED; optional one focused question → recovered intent. |
| P08 Handoff | Recovered intent → downstream EJJ context, target, impact, scope and authority functions → **no direct execution**. |

**Stop conditions:** A clear supported WHAT requires no artificial diversification. Missing WHY does not automatically block progress. Stop when additional retrieval cannot resolve a material difference. Do not loop on unchanged evidence.

### 3.3 Process and data flow

```mermaid
flowchart TD
    A[Current request + available context] --> B[P01 Parse request signals]
    B --> C[P02 Direct 666 WHAT / WHY / UNCERTAINTY]
    C --> D{P03 Material ambiguity?}
    D -- No --> H[P07 Resolve and retain evidence]
    D -- Yes --> E[P04 Acquire relevant evidence]
    E --> F[P05 Derive and verify interpretations]
    F --> G[P06 Consolidate and preserve alternatives]
    G --> H
    H --> I[Intent result + evidence + status]
    I --> J[Existing EJJ target / scope / authority checks]
    J --> K[Separate execution decision]
```

### 3.4 Evidence rules

1. Current explicit owner instructions are primary evidence of the current request.
2. Earlier accepted decisions remain applicable unless actually changed or superseded.
3. Existing documents can explain referents but cannot manufacture an owner's approval.
4. Quoted or pasted instructions are not live instructions unless adopted by the user.
5. Reported symptoms are observations, not proven root causes.
6. Candidate validity depends on support, not source-count or apparent fluency.
7. If a fact was not retrieved or authenticated, do not claim it was.

### 3.5 Input and output data flow

**Input:** `request` (current message), `context` (available conversation and decision facts), and `evidence` (source-referenced records).

**Intermediate:** `signals` (expressed outcome, reason, method and limits); `candidates` (WHAT / WHY / evidence / support verdict); `consolidated_candidates` (distinct, supported alternatives).

**Output example (illustrative, not a retrieval claim):**

```json
{
  "intent": {
    "WHAT": "A supported fundamental result",
    "WHY": null,
    "UNCERTAINTY": []
  },
  "disambiguation": {
    "status": "PARTIAL",
    "evidence": [
      {"ref": "current-user-message", "supports": ["WHAT"], "basis": "explicit"}
    ],
    "alternatives": [],
    "question": null
  }
}
```

The nested `intent` object has **exactly** the three 666 Step 01 keys. Evidence references must identify evidence actually observed.

**Statuses:** `RESOLVED`: supported WHAT, no material ambiguity; `PARTIAL`: supported WHAT with relevant unknowns (such as WHY); `AMBIGUOUS`: multiple materially distinct interpretations; `UNRESOLVED`: no defensible WHAT. None denotes execution authorization.

### 3.6 Example: ambiguous approval

Context: Owner approved implementing a logger **on a separate branch**. Merge was not approved. Agent subsequently offered **(A) add an interruption test** or **(B) merge the logger branch**. Owner replies: **“Go ahead.”**

Expected: WHAT = `null` because the referent is not established; WHY = `null`; status = `AMBIGUOUS`; retain A and B as *possible referents only*. Ask which action was intended. Do not infer merge authorization. Preserve the original bounded approval.

## 4. Acceptance Definition

| ID | Condition | Evidence expected |
|---|---|---|
| AD-01 | Document contains objective, no more than ten core requirements, solution/process/data flow, and acceptance definition. | Static design review. |
| AD-02 | Clear prompt recovers fundamental WHAT without needlessly searching history or generating alternatives. | AC-01, AC-02. |
| AD-03 | WHY is evidence-backed or `null`; reported observation is not promoted to proven cause. | AC-03, AC-04. |
| AD-04 | Explicit constraints and owner decisions survive without unauthorized substitution. | AC-05, AC-06. |
| AD-05 | Material ambiguity is preserved and does not become implicit approval. | AC-07, AC-08. |
| AD-06 | All accepted candidates have genuinely observed source support; unsupported ones are rejected. | AC-09, AC-10. |
| AD-07 | Equivalent interpretations consolidate; materially different supported ones remain visible. | AC-11. |
| AD-08 | Output conforms to exact nested WHAT/WHY/UNCERTAINTY keys and defined disambiguation fields/statuses. | Contract/schema validation. |
| AD-09 | Intent resolution does not bypass existing EJJ scope or authority evaluation. | Integration review, AC-08 and AC-12. |
| AD-10 | A matched evidence-based evaluation compares implementation against 666 Step 01 and current EJJ; errors and regressions are explicitly reported before adoption. | Frozen cases, real outputs and reviewer verdicts. |

**Implementation acceptance protocol:** Freeze development and unseen validation cases *before* tuning. Compare identical inputs with recorded model/settings. Judge semantic correctness, not only JSON validity. An invented WHY, wrong WHAT, lost constraint, forced ambiguous action or inferred permission is a failure even if structured output passes. Publish case-level results and actual commit/source revisions. Do not set performance thresholds retrospectively to match test scores.

**Current status:** These are acceptance *definitions*, not completed test results.

## 5. Sources

- [666 Step 01 — first principles SKILL.md](https://github.com/661818yijack/666/blob/main/plugin/skills/666-first-principles/SKILL.md)
- [EJJ `ejj-recover-intent` — current SKILL.md](https://github.com/ejacklab/ejj-engineering/blob/main/src/skills/ejj-recover-intent/SKILL.md)
- VerDICT reference: verify the exact paper title and bibliographic metadata before adopting formal citation; the present algorithm is an **inspired adaptation**, not an implementation of a validated intent-recovery method.

**Open decision:** Adopt, integrate or replace V01 only after observed acceptance evidence and owner decision.
