# Value-Focused Thinking in EJJ Intent Recovery

**EJJ definition v1.0 · Reference revision 1.1 · Intent Recovery 2.0**
**Pinned skill baseline** [ae81143adcc08cc6c4d2c0593c2fe85ae66f7463](https://github.com/ejacklab/ejj-intent-recovery/blob/ae81143adcc08cc6c4d2c0593c2fe85ae66f7463/src/skills/ejj-intent-recovery/SKILL.md)

This reference fixes what VFT means in this skill. The version belongs to the EJJ definition. The academic method, skill release and graph format retain their own identities. The stories below teach the method. Never use their details as evidence about a new user.

## Start with the bridge

A village chief asks for a stronger steel bridge. The wooden one keeps breaking. What does the chief want?

Preserve the steel bridge request and the history of breakage. You do not yet know where anyone is going. An answer about a hospital would be a guess.

Now the chief explains that patients need to cross the river to reach the hospital. Learning that the hospital is on the opposite bank explains the route. It adds no further objective. Then the chief explains that patients need prompt treatment in emergencies. Now we have evidence that what matters is reliable access to care in time.

The chief says a two-hour trip is too long. That rules out one delay without specifying a precise target. Repeated breakdowns and recurring emergencies support a need for reliability. Mark reliability as an inference unless the chief states it directly.

Imagine the bridge is built perfectly but a flood blocks the approach road. The bridge could meet its engineering specification while patients still arrive too late. The flood is a possibility. Nobody established that the road is currently flooded.

Keep the steel bridge as the requested means. Keep prompt, reliable access to care as the supported end. Record the road as a possible limitation. Do not substitute another project. Remove the evidence about urgency and the claim about timely treatment must disappear with it.

Adapted from the repository’s [bridge trace](https://github.com/ejacklab/ejj-intent-recovery/blob/ae81143adcc08cc6c4d2c0593c2fe85ae66f7463/docs/design/vft-case-traces.md#the-bridge-in-six-stages). Its six stages are successive pieces of evidence. They set no required depth.

## What VFT means here

Value-Focused Thinking starts with what matters to the people affected by a decision. Express those values as objectives. Examine how proposed actions contribute to those objectives and what would count as success in this situation.

EJJ applies this idea to **recovering intent**. Identify whose need matters, the requested action, the result that would satisfy the user, why it matters where supported, and what must remain true. Keep conclusions tied to evidence. The wider decision-analysis method can also guide the creation and evaluation of alternatives. This skill stops at interpretation.

| Concept | Meaning | Bridge example |
|---|---|---|
| Decision frame | People, subject, time, conditions and decision boundaries | Patients needing emergency care across the river |
| Value | Something that matters to those people | Timeliness and reliability |
| Fundamental objective | An outcome valued in its own right within this frame | Patients can obtain prompt, reliable emergency care |
| Means objective | An outcome that contributes to a further objective | Patients can cross the river reliably |
| Requested action | The assignment, including any specified method | Build the stronger steel bridge |
| Reason | A practical obstacle or consequence connecting the request to the goal | Repeated failures can interrupt access to care |
| Part of success | A property or component of an objective | Access must be timely and reliable |

An objective can be an end in one decision and a means in another. Ask **“Why does this matter here?”** If the supported answer points to a further outcome, follow that link. If evidence shows the outcome matters in its own right, retain it as an end. If the evidence simply runs out, stop without promoting the last known step to a fundamental objective. Use this question to examine evidence. Do not repeatedly question the user.

## Why EJJ chose this approach

Users can specify a solution precisely while leaving its purpose unstated. Agents can also receive the necessary facts and still frame the wrong decision. These problems require different responses.

In the repository’s [rehearsal case](https://github.com/ejacklab/ejj-intent-recovery/blob/ae81143adcc08cc6c4d2c0593c2fe85ae66f7463/docs/research/intent-framing.md#what-failed-in-this-project), a model recorded two start times but asked which group to serve. It assumed one room layout had to serve both groups throughout. Its graph had no contribution links, so there was no path on which to test the assumption. The first useful step was to compare the times and check whether a shared constraint really forced a choice. Separate times alone also do not prove that a changeover is feasible.

This is why EJJ **frames the situation before tracing objectives**. Framing tests the premise. VFT explains why each means matters. One evidence graph preserves shared aims, independent duties and the source of each link. JavaScript checks the structure. It cannot decide whether the interpretation is true.

The [early framing pilot](https://github.com/ejacklab/ejj-intent-recovery/blob/ae81143adcc08cc6c4d2c0593c2fe85ae66f7463/results/framing.md) scored 11/12 on the full graph in both arms. The [later supplied-brief study](https://github.com/ejacklab/ejj-intent-recovery/blob/ae81143adcc08cc6c4d2c0593c2fe85ae66f7463/results/brief/report.md) reported 8/8 independent graphs and 7/8 summaries. Neither isolated the effect of reading this guide. Treat improved consistency as a hypothesis.

## How to apply it

1. **Frame the decision.** Read the whole supplied brief and current request. Identify the beneficiary, prior failures, current state, time and scope. Apply corrections only to affected claims. Preserve independent duties.
2. **Describe success.** What would still be wrong if nothing changed? What could still fail after perfect completion? If success already holds, separate unnecessary conditional work from any remaining verification or delivery duty.
3. **Trace supported purposes.** Follow each requested action through intermediate results to supported ends. Cite direct claims. Explain inferences and qualify uncertain ones. Preserve the exact request if the deeper reason is unknown.
4. **Test every means against each end.** Could the means succeed but the end fail? That tests sufficiency. Could the end hold without this means? That tests necessity. If the evidence establishes a counterexample to either property, record **no** for that property. Record **yes** only when it is established within the stated scope. Otherwise use **open**. An unverified alternative route or a merely speculative failure can leave a check open. Preserve mandatory methods even if alternatives might work.
5. **Assess missing information.** Consider two plausible values. Would the user's intended result, scope or binding requirement change? If so, identify the precise gap and affected sources. If only readiness would change, retain the clear intent and record the unknown state.
6. **Check what survived.** Compare the answer with the original words, obligations and counterevidence. First check for a useful permitted original under the 2.0 workflow. Ask one focused question only if the user must settle the remaining material difference. Stop when no new supported distinction remains. No fixed number of whys or branches is required.

### Map meaning to the graph

| Question | Representation |
|---|---|
| What does the user ask for? | Preserve the action in `request` and its restrictions in `limit`. |
| What does it help achieve? | Use `helps` to connect means and ends. Check indirect paths to goals as well. |
| What does success include? | Use `includes` for a goal and its component parts. |
| What explains the need? | Use `reason` for the supporting obstacle or consequence. Repeating the goal adds no explanation. |
| What could defeat the proposed means? | Use `challenge` and a `challenges` link. Keep hypothetical events conditional. |
| What is unresolved? | Use `state` for conditions and `gap` for missing intent. Preserve compatible objectives and genuine alternatives. |
| What supports the interpretation? | Keep source IDs in `refs`. Mark inferences and explain their basis. |

[SKILL.md](../SKILL.md) governs the full output contract. This guide adds no fields. See the packaged [ramp example](../example.json) and [caption example](../brief.json).

## Two applications

**Clear objective, remaining duty.** A theatre asks for readable captions, adjustment only if needed and a signed report before curtain time. The stage manager confirms tonight’s captions are readable from the back row. The adjustment is unnecessary. The signed report remains required. The afternoon performance’s problem explains the concern without overriding today’s evidence.

**Missing reference.** The user says “Keep the second option.” An old rollout list says beta users. The visible discussion mentions a revision. The precise gap is the audience assigned to option 2 in the latest applicable revision. If the original correction says internal staff only, preserve that restriction. Do not invent confidentiality as the reason. If the correction cannot be verified, ask which audience option 2 covers now. If the user already says “Keep the rollout internal-staff only,” no lookup is needed to interpret it.

### Where Context Discovery fits

The VFT interpreter uses only the supplied packet. The 2.0 coordinator can send the request, unresolved claim, source references and remaining lookup allowance to a separate Context Discovery skill. Return relevant original passages with locations and qualifications, or report what remains open. Reassess the request using the updated evidence. A missing nonessential reason, unknown deployment state or empty clarification field cannot by itself decide whether to search. Neither skill grants approval to act.

See the [retrieval boundary](https://github.com/ejacklab/ejj-intent-recovery/blob/ae81143adcc08cc6c4d2c0593c2fe85ae66f7463/docs/releases/supplied-brief.md#boundary-for-future-context-discovery). Only the coordinator requests retrieval. The original VFT interpreter never searches by itself. Read [how to choose evidence](context-concept.md) on the discovery path.

## Sources and maintenance

- **Original theory.** Ralph L. Keeney, [Value-Focused Thinking: A Path to Creative Decisionmaking](https://www.jstor.org/stable/j.ctv322v4g7), Harvard University Press, 1992. Starting from values and distinguishing ends from means.
- **Applied VFT.** Morais, Alencar, Costa and Keeney, [Using Value-Focused Thinking in Brazil](https://doi.org/10.1590/S0101-74382013000100005), 2013, §§2 and 6. How objectives can reveal possibilities beyond familiar actions.
- **Decision framing.** Vieira and colleagues, [Using Value-Focused Thinking in an Integrated Process to Support Decisions](https://doi.org/10.1590/0101-7438.2023.043.00276110), 2024, §§3.2.2 and 3.3.14. Purpose, perspective, scope and why each objective matters.
- **EJJ adaptation.** [Research rationale](https://github.com/ejacklab/ejj-intent-recovery/blob/ae81143adcc08cc6c4d2c0593c2fe85ae66f7463/docs/research/intent-framing.md), [algorithm](https://github.com/ejacklab/ejj-intent-recovery/blob/ae81143adcc08cc6c4d2c0593c2fe85ae66f7463/docs/design/vft-intent-loop.md), [structure comparison](https://github.com/ejacklab/ejj-intent-recovery/blob/ae81143adcc08cc6c4d2c0593c2fe85ae66f7463/docs/design/vft-structure-comparison.md) and [runtime flow](https://github.com/ejacklab/ejj-intent-recovery/blob/ae81143adcc08cc6c4d2c0593c2fe85ae66f7463/docs/design/intent-recovery-process-flow.md). The evidence rules, graph format, clarification policy and retrieval boundary are EJJ design decisions.

Revision 1.1 clarifies the direction of both checks, the bridge evidence, the caption timeline and the boundary between reasoning and retrieval. It keeps the VFT definition unchanged. For a new definition revision, record the changed rule, rationale, example affected and corresponding commit. Preserve this revision for reproduction. If a later skill contract conflicts with this reference, follow the active skill contract and flag the mismatch. The linked sources are for verification. Routine use requires only the packaged material.
