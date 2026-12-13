#!/usr/bin/env bash
set -euo pipefail
# Materialize pinned prompts without changing either upstream checkout.
mkdir "$1"
fetch_skill() {
  gh api "repos/$1/contents/$2?ref=$3" --jq .content | base64 --decode > "$4"
}
fetch_skill 661818yijack/666 plugin/skills/666-first-principles/SKILL.md b7c79fc7f9ddecba8c4df41ac99d6b3629f42a4c "$1/666.md"
fetch_skill ejacklab/ejj-engineering src/skills/ejj-recover-intent/SKILL.md 73ce99078259ed7145b3e39cb7df03a50433de0c "$1/ejj.md"
