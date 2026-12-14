---
format_version: 1
id: ejj.intent-recovery.supplied-brief
kind: principle
category: architecture-and-design
severity: consider
checks: []
references:
  - ejj.intent-recovery.intent-framing
---
# When does the brief establish intent?

The brief can establish what counts as success while leaving open whether the condition holds or a proposed action will achieve it.
For each missing fact, consider two plausible answers. Would they change the user's intended outcome, scope or binding obligations?
If both imply the same requirement, preserve it and state any material limit on judging success.
Ask only when the supplied evidence leaves a decision about the intended result for the user.

## Basis for the distinction

Morais et al. distinguish a valued end, a means of reaching it and an attribute for measuring achievement
([2013, §2, pp. 75–76][ends]). Vieira et al. put the option of maintaining the current state within the decision about scope
([2024, §3.2.2, p. 11][scope]). They use the decision frame to bound which objectives a document can support
([§§3.3.2–3.3.3, p. 15][documents]). These articles describe human decision analysis.
The rule above is a proposed adaptation for interpreting supplied evidence.

## What the framing pilot exposed

In [E1–E3][cases], the east display must be readable from the lobby for tonight's opening. Adjustment depends on need.
E1 confirms readability, so no adjustment is needed. E2 reports last month's west display.
Either possible state of the east display leaves the same conditional instruction in force.
E3 adds a signed confirmation due before opening. That duty survives verified readability.

In E2 the [current graph][current] recorded the unknown condition as a reason and the [framed graph][framed] as a gap.
The [summary code][projection] counts a gap against resolution and omits check notes from the summary.
The [pilot][pilot] reports `RESOLVED` and `PARTIAL` respectively. Both passed because status was outside the frozen criterion.
Both graphs preserved uncertainty about hearing the bakery bell from the back (B). Both summaries lost it.
Both graphs already lacked the missing departure time for the last ferry (W).
These failures warrant separate checks for interpretation and summary fidelity.

## How to examine a long supplied brief

The [Lost in the Middle authors][position] vary the location of an answer passage among other documents.
[LongMemEval][memory] provides histories with only evidence sessions as well as longer histories, dated sessions,
marked evidence turns and questions requiring abstention. Adapt those controls as follows.

1. Record the decisive passages, speakers, dates, subjects and obligations before review. Compare the same request with just the relevant passages and with the full brief.
2. Vary where the evidence falls by moving unrelated material around it. Preserve the order of corrections and the meaning of time references.
   The supported conclusions should remain stable.
3. Separately remove an observation or change a binding instruction. The first can leave achievement unknown.
   The second can change the required outcome. Check that independently supported claims survive both changes.
4. Review the full interpretation and short answer separately for source support, obligations, material unknowns, intent status and the need for a question.
   Distinguish a supplied fact the reader missed from one the brief never supplied.

These comparisons test use of supplied material. They cannot establish retrieval quality, a sufficient context length or reliable performance on new tasks.
The [12-case pilot][limits] did not test long histories. The article links below point to archived transcriptions.

[ends]: https://github.com/johnurbanik/prospector/blob/1a9558edcdef8aac9deb9f4f06c6a8ed2385085e/research/texts/2013_morais_using_value_focused_thinking_in_brazil.txt#L99-L114
[scope]: https://github.com/johnurbanik/prospector/blob/1a9558edcdef8aac9deb9f4f06c6a8ed2385085e/research/texts/2024_vieira_using_value_focused_thinking_in_an_integrated_process_t.txt#L486-L501
[documents]: https://github.com/johnurbanik/prospector/blob/1a9558edcdef8aac9deb9f4f06c6a8ed2385085e/research/texts/2024_vieira_using_value_focused_thinking_in_an_integrated_process_t.txt#L727-L737
[cases]: https://github.com/ejacklab/ejj-intent-recovery/blob/de1de40d74cacdd5e56cd34f0f526348a17a1835/poc/framing/cases.json#L51-L84
[current]: https://github.com/ejacklab/ejj-intent-recovery/blob/de1de40d74cacdd5e56cd34f0f526348a17a1835/results/framing-01/current.json#L507-L549
[framed]: https://github.com/ejacklab/ejj-intent-recovery/blob/de1de40d74cacdd5e56cd34f0f526348a17a1835/results/framing-01/framed.json#L600-L664
[projection]: https://github.com/ejacklab/ejj-intent-recovery/blob/de1de40d74cacdd5e56cd34f0f526348a17a1835/src/skills/ejj-intent-recovery/graph.mjs#L247-L282
[pilot]: https://github.com/ejacklab/ejj-intent-recovery/blob/de1de40d74cacdd5e56cd34f0f526348a17a1835/results/framing.md#L45-L55
[limits]: https://github.com/ejacklab/ejj-intent-recovery/blob/de1de40d74cacdd5e56cd34f0f526348a17a1835/results/framing.md#L69-L80
[position]: https://github.com/nelson-liu/lost-in-the-middle/blob/29b8a6d042ce29abccee3db1a73171a107d7e6af/README.md#L44-L101
[memory]: https://github.com/xiaowu0162/LongMemEval/blob/9e0b455f4ef0e2ab8f2e582289761153549043fc/README.md#L72-L88
