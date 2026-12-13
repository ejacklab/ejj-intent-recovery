import assert from 'node:assert/strict'

function shape(value, keys) {
  assert(value && typeof value === 'object' && !Array.isArray(value))
  assert.deepEqual(Object.keys(value).sort(), keys.split(' ').sort())
}
function text(s) {
  assert(typeof s === 'string' && s.trim() && s.trim().toLowerCase() !== 'null')
}
function list(xs, min = 0) {
  assert(Array.isArray(xs) && xs.length >= min && new Set(xs).size === xs.length)
  xs.forEach(text)
}
export function triple(i) {
  shape(i, 'WHAT WHY UNCERTAINTY')
  if (i.WHAT !== null) text(i.WHAT)
  if (i.WHY !== null) text(i.WHY)
  list(i.UNCERTAINTY)
}

export function check(output, input) {
  text(input.request)
  const ids = ["request", ...Object.keys(input.context ?? {}), ...Object.keys(input.evidence ?? {})]
  list(ids,1)
  shape(output, 'intent disambiguation')
  const {intent:i, disambiguation:d} = output
  triple(i)
  shape(d, 'status evidence alternatives question')
  const {status, evidence, alternatives, question} = d
  const observed = new Set(ids)
  const cite = ref => assert(observed.has(ref), 'unknown reference')
  const fields = Object.keys(i).filter(k => i[k]?.length)
  const covered = new Set()
  assert(Array.isArray(evidence))
  for (const e of evidence) {
    shape(e, 'ref supports basis')
    cite(e.ref)
    assert(['explicit','inference'].includes(e.basis))
    list(e.supports, 1)
    for (const k of e.supports) {
      assert(fields.includes(k))
      covered.add(k)
    }
  }
  assert.equal(covered.size, fields.length)
  assert(Array.isArray(alternatives))
  if (status === 'AMBIGUOUS') {
    assert(alternatives.length >= 2 && i.UNCERTAINTY.length)
    if (!i.WHAT) assert(question)
    const seen = new Set()
    for (const a of alternatives) {
      shape(a, 'WHAT WHY refs')
      text(a.WHAT)
      if (a.WHY !== null) text(a.WHY)
      list(a.refs, 1)
      a.refs.forEach(cite)
      seen.add(JSON.stringify([a.WHAT,a.WHY]))
    }
    assert.equal(seen.size, alternatives.length)
  } else {
    assert.equal(alternatives.length, 0)
    if (!i.WHAT) assert(i.UNCERTAINTY.length)
    assert.equal(status, !i.WHAT ? 'UNRESOLVED' : !i.WHY || i.UNCERTAINTY.length ? 'PARTIAL' : 'RESOLVED')
  }
  if (question !== null) {
    text(question)
    assert(i.UNCERTAINTY.length && /^[^?]+\?$/.test(question))
  }
}
