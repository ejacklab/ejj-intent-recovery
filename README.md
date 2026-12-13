# EJJ Intent Recovery

**Status:** Design draft v0.1; no implementation or behavioral validation.

Purpose: Recover the fundamental **WHAT** the user wants and the evidenced **WHY**, instead of merely paraphrasing a prompt or reconstructing project context.

Based on [666 Step 01](https://github.com/661818yijack/666/blob/main/plugin/skills/666-first-principles/SKILL.md) and a proposed adaptation of VerDICT-style evidence-grounded diversification and consolidation. The latter is a design hypothesis, not a proven performance result for intent recovery.

## Structure

```text
README.md
docs/
  design/
    intent-recovery-v0.1.md
  acceptance/
    cases-v0.1.md
src/
  skills/
    README.md
tests/
  README.md
```

- [Design document](docs/design/intent-recovery-v0.1.md): objective, ten core requirements, solution, process/data flow, acceptance definition.
- [Behavioral acceptance cases](docs/acceptance/cases-v0.1.md): proposed cases and test protocol.
- `src/skills/`: reserved for implementation **after** design acceptance.
- `tests/`: reserved for frozen executable fixtures and evaluation outputs.

Understanding intent **never grants permission to execute**. EJJ's existing target, scope, authorization, impact and result-verification components remain separate.

No skill is installed or implemented by this commit.
