// No text interpretation here. The caller supplies semantic claims and source IDs.
import assert from 'node:assert/strict'

function fields(row, required, optional = []) {
  assert(row && Object.getPrototypeOf(row) === Object.prototype, 'expected an object')
  for (const k of required) assert(Object.hasOwn(row, k), 'missing ' + k)
  for (const k of Object.keys(row)) assert([...required, ...optional].includes(k), 'unexpected ' + k)
}
function text(s) {
  assert(typeof s === 'string' && s.trim() && s.trim() === s && s !== 'null', 'expected nonempty text')
}
function unique(xs) {
  assert(Array.isArray(xs) && xs.length && new Set(xs).size === xs.length, 'expected unique entries')
  xs.forEach(text)
}
const kinds = new Set(['request','goal','means','part','reason','limit','observation','gap','option','challenge'])
export const has = (n, role) => n.roles.includes(role)

export function validate(input, graph) {
  fields(input, ['request'], ['context','evidence'])
  text(input.request)
  const sources = new Set(['request'])
  for (const key of ['context','evidence']) {
    if (!Object.hasOwn(input,key)) continue
    const group = input[key]
    fields(group, [], Object.keys(group ?? {}))
    for (const id of Object.keys(group)) {
      text(id)
      assert(!sources.has(id), 'duplicate source ' + id)
      sources.add(id)
    }
  }
  function support(item) {
    unique(item.refs)
    for (const r of item.refs) assert(sources.has(r), 'unknown reference ' + r)
    const basis = item.basis === undefined ? 'explicit' : item.basis
    assert(['explicit','inference'].includes(basis), 'invalid basis')
    if (basis === 'inference' || item.note !== undefined) text(item.note)
  }
  fields(graph, ['nodes','edges','checks','question'])
  const {nodes,edges,checks,question} = graph
  assert(Array.isArray(nodes) && nodes.length && Array.isArray(edges) && Array.isArray(checks), 'invalid collections')
  const ids = new Map()
  for (const n of nodes) {
    fields(n, ['id','roles','text','refs'], ['basis','note'])
    text(n.id)
    assert(/^[A-Za-z][A-Za-z0-9_-]*$/.test(n.id) && !ids.has(n.id), 'invalid or duplicate ID')
    ids.set(n.id,n)
    text(n.text)
    unique(n.roles)
    assert(n.roles.every(r=>kinds.has(r)), 'unknown role')
    if (['option','gap','observation','challenge'].some(r=>has(n,r)))
      assert.equal(n.roles.length,1,'conditional or contextual claim needs separate ID')
    support(n)
  }
  const seen = new Set()
  for (const e of edges) {
    fields(e,['from','to','type','refs'],['basis','note'])
    const a = ids.get(e.from), b = ids.get(e.to)
    assert(a && b && a !== b, 'unknown or self edge')
    const key = [e.from,e.type,e.to].join(':')
    assert(!seen.has(key), 'duplicate edge')
    seen.add(key)
    if (e.type === 'helps') {
      assert(['request','goal','means'].some(r=>has(a,r)), 'invalid contributor')
      assert(['means','goal','option'].some(r=>has(b,r)), 'invalid purpose')
    } else if (e.type === 'includes') {
      assert((has(a,'goal') || has(a,'part')) && has(b,'part'), 'invalid part')
    } else if (e.type === 'challenges') {
      assert(has(a,'challenge') && (has(b,'request') || has(b,'means')), 'invalid challenge')
    } else assert.fail('unknown edge type')
    support(e)
  }
  for (const c of checks) {
    fields(c,['from','to','sufficiency','necessity','note','refs'],['basis'])
    assert(ids.has(c.from) && ids.has(c.to),'unknown check endpoint')
    assert(['yes','no','open'].includes(c.sufficiency) && ['yes','no','open'].includes(c.necessity),'invalid check')
    support(c)
  }
  if (question !== null) {
    text(question)
    assert(/^[^?]+\?$/.test(question) && nodes.some(n=>has(n,'gap')), 'one question requires a gap')
  }
  return ids
}
