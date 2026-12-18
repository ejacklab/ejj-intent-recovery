# Worked handoff · Keep existing defaults

The example records are hypothetical. Use actual originals for live requests.

## Before discovery

**Request** — “Keep the approved upload timeout.”
**Visible brief** — “v1 sets uploads to 20 seconds. Check the later upload policy.”

Keep the requested outcome. The brief points to a specific later policy. Its scope and value could change what to retain. Pass the unchanged request, the visible text, the question “Which upload timeouts did the later policy change?” and the remaining allowance to the collector. Do not ask for the current server configuration.

## Evidence returned

| Field | Example |
|---|---|
| Status | Sufficient for the requested policy |
| Source | uploadPolicyV2, approved upload policy v2, §2 |
| Original passage | “Change the timeout to 35 seconds for large files only.” |
| Lookups | 1 direct read used, 4 remaining, no failed attempts |
| Gaps | None affecting the request |

Stop here. No search for download settings, implementation state or the definition of “large” is needed to retain this policy. An instruction to classify a particular file might require that definition.

## Reassessment

Keep 35 seconds for large uploads and 20 seconds for all other uploads. The new value is explicit. Retaining the original value outside the exception is an inference from the old rule and the scoped change. Preserve the condition. No business motive was given and no clarification is needed.

For the old graph contract, use the following packet. The missing purpose explains a descriptive gap. It does not justify a new search or question.

```json
{
  "input": {
    "request": "Keep the approved upload timeout.",
    "context": {
      "visible": "v1 sets uploads to 20 seconds. Check the later upload policy."
    },
    "evidence": {
      "uploadPolicyV2": "Change the timeout to 35 seconds for large files only."
    }
  },
  "graph": {
    "nodes": [
      {
        "id": "keep",
        "roles": [
          "request"
        ],
        "text": "Keep the approved upload timeout policy.",
        "refs": [
          "request"
        ]
      },
      {
        "id": "large",
        "roles": [
          "limit"
        ],
        "text": "Use 35 seconds for large uploads.",
        "refs": [
          "uploadPolicyV2"
        ]
      },
      {
        "id": "other",
        "roles": [
          "limit"
        ],
        "text": "Retain 20 seconds for other uploads.",
        "refs": [
          "visible",
          "uploadPolicyV2"
        ],
        "basis": "inference",
        "note": "The later change applies only to large files."
      },
      {
        "id": "purpose",
        "roles": [
          "gap"
        ],
        "text": "The business purpose behind the timeout is unspecified.",
        "refs": [
          "request",
          "visible",
          "uploadPolicyV2"
        ]
      }
    ],
    "edges": [],
    "checks": [],
    "question": null
  }
}
```

**If the policy is unavailable**, keep the old value as historical. State the limitation and ask “Which timeout policy is currently approved for uploads?” if the user must resolve it. If v2 is only a proposal, do not treat it as an approved change.
