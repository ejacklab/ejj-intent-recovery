// No text interpretation here. The caller supplies semantic claims and source IDs.
import assert from 'node:assert/strict'
import {isDeepStrictEqual} from 'node:util'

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
const kinds = new Set(['request','goal','means','part','reason','limit','observation','gap','option','challenge','conflict','clue','state'])
export const has = (n, role) => n.roles.includes(role)

function sourceIds(input) {
  fields(input, ['request'], ['context','evidence'])
  assert(typeof input.request === "string" && input.request.trim(), "expected nonempty request")
  const sources = new Set(['request'])
  for (const key of ['context','evidence']) {
    if (!Object.hasOwn(input,key)) continue
    const group = input[key]
    fields(group, [], Object.keys(group ?? {}))
    for (const id of Object.keys(group)) {
      text(id)
      assert(!sources.has(id), 'duplicate source ' + id)
      const value=group[id]
      assert(value!=null && (typeof value!=='string' || value.trim()) &&
        (typeof value!=='object' || Object.keys(value).length), 'empty source '+id)
      sources.add(id)
    }
  }
  return sources
}

export function validate(input, graph) {
  const sources = sourceIds(input)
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
    if (['option','gap','observation','challenge','conflict','clue','state'].some(r=>has(n,r)))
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


// A revision produces a working draft, never a final interpretation.
// Reconsider even a retained claim when a new statement changes its meaning.
export function revise(input, graph, next, withdrawn = []) {
  validate(input,graph)
  sourceIds(next)
  assert(Array.isArray(withdrawn), "withdrawn must be an array")
  const sources = i=>new Map([['request',i.request], ...Object.entries(i.context??{}), ...Object.entries(i.evidence??{})])
  const old = sources(input), current = sources(next)
  const stale = new Set(withdrawn)
  for (const key of stale) assert(old.has(key),'unknown withdrawn source')
  for (const [key,value] of old)
    if (!current.has(key) || !isDeepStrictEqual(value,current.get(key))) stale.add(key)
  const retained = row=>row.refs.every(ref=>!stale.has(ref))
  const nodes = graph.nodes.filter(retained)
  const ids = new Set(nodes.map(n=>n.id))
  const connected = row=>retained(row) && ids.has(row.from) && ids.has(row.to)
  const edges = graph.edges.filter(connected)
  // Recheck a pair when a removed link lies on its old path or challenges its means.
  const removed = graph.edges.filter(e=>!connected(e))
  const arcs = graph.edges.filter(e=>e.type==='helps').map(e=>[e.from,e.to])
  const allIds = graph.nodes.map(n=>n.id)
  const before = adjacency(allIds,arcs)
  const components = adjacency(allIds,graph.edges.filter(e=>e.type==='includes').map(e=>[e.from,e.to]))
  const checks = graph.checks.filter(c=>{
    if (!connected(c)) return false
    const reached = walk(c.from,before), parts = walk(c.to,components)
    return !removed.some(e=>{
      if (e.type==='challenges') return e.to!==c.to && reached.has(e.to) && walk(e.to,before).has(c.to)
      if (e.type==='includes') return parts.has(e.from)
      return reached.has(e.from) && walk(e.to,before).has(c.to)
    })
  })
  return structuredClone({input:next,stale:[...stale],draft:{nodes,edges,checks,question:null},
    added:[...current.keys()].filter(key=>!old.has(key)||stale.has(key))})
}

// Only the interpreter can declare equivalence. Preserve distinct justifications.
export function consolidate(input, graph, aliases) {
  const ids = validate(input,graph)
  const mapping = new Map(Object.entries(aliases))
  for (const [id,target] of mapping) {
    assert(ids.has(id) && ids.has(target) && !mapping.has(target),'invalid alias')
  }
  const canonical = id=>mapping.get(id)??id
  const groups = new Map()
  for (const n of graph.nodes) {
    const id = canonical(n.id)
    if (!groups.has(id)) groups.set(id,structuredClone(ids.get(id)))
    if (id===n.id) continue
    const base = groups.get(id)
    assert((base.basis??'explicit')===(n.basis??'explicit'),'separate different evidence bases')
    base.roles = [...new Set([...base.roles,...n.roles])]
    base.refs = [...new Set([...base.refs,...n.refs])]
    if (n.note) base.note=[base.note,n.note].filter(Boolean).join(' ')
  }
  function remap(rows) {
    const seen=new Map()
    for (const r of rows) {
      const from=canonical(r.from), to=canonical(r.to)
      if (from===to) continue
      const key=[from,r.type,to].join(':')
      const prev=seen.get(key)
      if (!prev) seen.set(key,{...r,from,to})
      else {
        for (const k of ['basis','sufficiency','necessity'])
          assert.equal(prev[k]??'explicit',r[k]??'explicit','conflicting evidence')
        prev.refs=[...new Set([...prev.refs,...r.refs])]
        if (r.note) prev.note=[prev.note,r.note].filter(Boolean).join(' ')
      }
    }
    return [...seen.values()]
  }
  const draft={nodes:[...groups.values()],edges:remap(graph.edges),checks:remap(graph.checks),question:graph.question}
  validate(input,draft)
  return draft
}

export function inspect(input,graph) {
  const ids=validate(input,graph)
  const {nodes,edges,checks}=graph
  const select=type=>edges.filter(e=>e.type===type)
  const map=adjacency([...ids.keys()],select('helps').map(e=>[e.from,e.to]))
  const required=new Set()
  for (const n of nodes) {
    if (has(n,'part')) assert(edges.some(e=>e.type==='includes' && e.to===n.id),'unattached part')
    if (has(n,'challenge')) assert(edges.some(e=>e.type==='challenges' && e.from===n.id),'unattached challenge')
    if (has(n,'means')) assert(map.get(n.id).length,'means without purpose')
    for (const id of walk(n.id,map))
      if (id!==n.id && has(ids.get(id),'goal')) required.add(n.id+':'+id)
  }
  for (const c of checks) {
    assert(required.delete(c.from+':'+c.to),'unexpected or duplicate satisfaction check')
  }
  // A counterexample can defeat one end while leaving another fully covered.
  for (const challenge of select('challenges')) {
    const affected=checks.filter(c=>c.from===challenge.to)
    if (affected.length) assert(affected.some(c=>c.sufficiency!=='yes'),'resolve challenge before asserting sufficiency')
  }
  assert(!required.size,'missing checks '+[...required].join(','))
  const view=views(graph)
  assert(!view.parts.cycles.length,'circular part definition')
  return view
}

export function recover(input,graph) {
  const review=inspect(input,graph)
  const {nodes,question}=graph
  const select=role=>nodes.filter(n=>has(n,role))
  const goals=select('goal'), requests=select('request'), limits=select('limit')
  const reasons=select('reason'), gaps=select('gap'), options=select('option')
  const conditions=select('state')
  // These IDs point back to the evidence-bearing graph. They trigger no retrieval.
  review.conditions=conditions.map(n=>n.id)
  review.intentGaps=gaps.map(n=>n.id)
  const common=goals.length+requests.length
  const conflicts=select('conflict')
  if (conflicts.length) assert(common && question && gaps.length,'a binding conflict needs a priority question')
  assert(options.length!==1 && new Set(options.map(o=>o.text)).size===options.length,'need distinct alternatives')
  if (options.length || !goals.length) assert(gaps.length,'identify the missing intent')
  if (!common && !options.length) assert(!question && !reasons.length,'observation alone cannot imply intervention')
  if (!common && options.length) assert(question,'clarify the intended result')
  const status=options.length?'AMBIGUOUS': !common?'UNRESOLVED':
    (!reasons.length || gaps.length || !goals.length)?'PARTIAL':'RESOLVED'
  const alternatives=options.map(o=>({WHAT:o.text,WHY:null,refs:o.refs}))
  const lines = xs=>xs.map(n=>n.text).join(' ') || null
  const what=common?[...new Set([...goals,...select('part'),...requests,...limits,...select('challenge'),...select('clue'),...conditions])]:[]
  const evidence=[]
  function cite(xs,field) {
    for (const n of xs) for (const ref of n.refs) {
      const basis=n.basis??'explicit'
      let row=evidence.find(r=>r.ref===ref && r.basis===basis)
      if (!row) evidence.push(row={ref,basis,supports:[]})
      if (!row.supports.includes(field)) row.supports.push(field)
    }
  }
  cite(what,'WHAT')
  cite(reasons,'WHY')
  const uncertainties=common ? [...conflicts,...gaps] :
    [...select('observation'),...conditions,...gaps]
  cite(uncertainties,'UNCERTAINTY')
  const summary={
    intent:{WHAT:lines(what),WHY:lines(reasons),UNCERTAINTY:[...new Set(uncertainties.map(g=>g.text))]},
    disambiguation:{status,evidence,alternatives,question}
  }
  return {input,graph,review,summary}
}
