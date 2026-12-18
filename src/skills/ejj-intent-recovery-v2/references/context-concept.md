# Why recover working context?

On a continuing project, “keep the old rule” can refer to a shipped behavior, an accepted exception or yesterday’s proposal. The engineer knows which discussion matters. A fresh ChatGPT Work or Codex session may see only part of it. Discovery gives the next step the original evidence needed to distinguish those possibilities.

## What makes a source worth reading?

Imagine two plausible answers to a missing fact. Would they change the task, its boundaries, a requirement or the authority to act? If so, find the closest original that can distinguish them. Otherwise leave the detail alone. This keeps a simple request cheap and gives short, ambiguous follow-ups room for investigation.

| Source | Question it can settle |
| --- | --- |
| Current request | What exactly was asked, changed or excluded? |
| Recent conversation | Which option was discussed, corrected or accepted? |
| Project goal | Which outcome or audience makes the reference meaningful? |
| Active requirements | Which duties, exceptions and acceptance criteria still apply? |
| Codebase and documentation | What do the selected revision, tests and design actually say? |

These are alternatives to consider. The current request can suffice on its own. A newer message can change one requirement while leaving others intact. A test describes an expectation. Its presence alone cannot establish that it ran.

## Why read originals?

A file path, search hit or generated summary can point the way. A missing condition can reverse the answer. In a small 30-question comparison reported by the owner, generated summaries omitted an implementation exception. Treat that result as motivation to check decisive passages. It gives no general speed or accuracy guarantee.

For example, a guide says “retry failed uploads”. The implementation excludes uploads whose body cannot be replayed. Keep the guard and its surrounding branch with the file location and revision. Preserve the guide separately if the requirement remains disputed.

## How far should you go?

- **L0.** “Compare the two options above, no edits.” If both proposals are visible, retain their wording and the exclusion. No repository search is needed.
- **L1.** “Which validation applies to the import endpoint?” Load the applicable endpoint definition or requirement. A similarly named export validator belongs to a different task.
- **L2.** The definition delegates validation to a named compatibility rule. Follow that reference if the rule could change which inputs are covered. Stop once the distinction is settled.

Depth describes distance from the request. The lookup allowance limits total work across all gaps. If the first check fails, the remaining allowance might still cover another original. If a decision is inaccessible, keep any visible proposal and say approval is unknown. Never infer rejection or permission from a failed read.

## What should the last read buy?

Suppose a maintainer asks whether an override survives and wants the regression assertion. A search shows the option being set and the start of a test. That setup alone leaves the expected result open. Read through the assertion before spending a lookup on another mention of the option. If you already have the guard, assertion and relevant qualifications, stop. An unused allowance is fine.

The same source can settle one question and leave another open. A local test describes the expected override. Only an applicable execution record can establish a particular CI result. If the private run is inaccessible, hand off the expectation and explain why that run remains unverified.

A test can contain many unrelated assertions. For example, a route test may register a custom handler and later check several endpoints. Follow that route to its response and find the assertion that distinguishes custom output from a default response. Both might return 200.

## What should a caller receive?

Suppose a user explicitly asks for both the approval and the current implementation of an upload exception. There is one lookup left. The approval record is private and the guard is accessible. Use the lookup on the guard, then return the useful evidence with the unresolved decision.

In an intent-only task, unknown deployment state alone would not justify that investigation. Here the user explicitly requested verification. An illustrative handoff follows.

> **Incomplete** · “Check the upload exception and who approved it.” At revision R, `upload.py` lines 42–43 read `if not body.replayable: return False`. The private decision record is inaccessible, so approval remains unknown. One lookup used, zero left. No deployment authorized by discovery.

The caller can keep the guard and handle the missing approval separately. Forwarding the same request does not reset the limit.

## Where discovery ends

Work may expose a conversation or shared document. Codex may expose a checkout with local changes. Verify what is available each time. Keep sensitive and unrelated material outside the handoff. A sufficient result is scoped to the evidence and known gaps. An incomplete result still preserves useful originals and explains the consequence of missing information.

Use the distinction between "can change the user's intent" and "could help implement the work." If a revised policy changes only large uploads, preserve the default for others. Do not invent an undecided policy for every unaffected category.

The next step can interpret the request or evaluate coverage. Finding a reference to a migration does not authorize running it or require tracing every affected component.


Adapted for intent recovery from [EJJ Context Discovery v0.3](https://github.com/ejacklab/ejj-context-discovery/blob/7caba56fb3637e5a03daa09d8f8dae52e4416123/.agents/skills/ejj-context-discovery/references/concept.md). The next passage to read must be justified by the current evidence gap.
