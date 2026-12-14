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

// Traversals use queues. Depth is bounded by the supplied graph, never by a WHY count.
function adjacency(ids, arcs) {
  const map = new Map(ids.map(id=>[id,[]]))
  for (const [a,b] of arcs) map.get(a).push(b)
  for (const children of map.values()) children.sort()
  return map
}
function walk(start, map) {
  const seen = new Set([start])
  for (const id of seen) for (const next of map.get(id)) seen.add(next)
  return seen
}
export function forest(ids, arcs) {
  const sorted = [...ids].sort()
  const forward = adjacency(sorted,arcs)
  const back = adjacency(sorted,arcs.map(([a,b])=>[b,a]))
  const assigned = new Set(), roots = [], cycles = []
  // Mutual reachability defines each component. Only sink components start trees.
  for (const id of sorted) {
    if (assigned.has(id)) continue
    const reach = walk(id,forward), upstream = walk(id,back)
    const component = [...reach].filter(x=>upstream.has(x)).sort()
    component.forEach(x=>assigned.add(x))
    if (component.length > 1) cycles.push(component)
    if (component.length === reach.size) roots.push(id)
  }
  const queue = new Set(roots), branches = []
  for (const id of queue) {
    const children = back.get(id).map(child=>{
      if (queue.has(child)) return {ref:child}
      queue.add(child)
      return {id:child}
    })
    branches.push({id,children})
  }
  return {roots,branches,cycles}
}

export function views(graph) {
  const select = type => graph.edges.filter(e=>e.type===type)
  const means = select('helps').map(e=>[e.from,e.to])
  const parts = select('includes').map(e=>[e.to,e.from])
  const results = graph.nodes.filter(n=>n.roles.some(r=>['request','goal','means','option'].includes(r)))
  return {
    purposes:forest(results.map(n=>n.id),means),
    parts:forest([...new Set([...parts.flat(), ...results.filter(n=>has(n,'goal')).map(n=>n.id)])],parts)
  }
}
