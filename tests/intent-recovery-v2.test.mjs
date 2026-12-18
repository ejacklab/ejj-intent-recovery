import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync, statSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {recover, revise} from '../src/skills/ejj-intent-recovery-v2/graph.mjs'

const root = new URL('../src/skills/ejj-intent-recovery-v2/', import.meta.url)
const read = name => readFileSync(new URL(name, root), 'utf8')
const packet = name => JSON.parse(read(name))
const run = (input, ...options) => JSON.parse(execFileSync(process.execPath,
  [fileURLToPath(new URL('run.mjs', root)), ...options], {input:JSON.stringify(input)}))
const handoff = () => JSON.parse(read('references/handoff.md').split('```json')[1].split('```')[0])

test('v2 package includes standalone references and local assets', () => {
  const entry = read('SKILL.md')
  assert.match(entry, /^name: ejj-intent-recovery-v2$/m)
  for (const doc of ['vft-concept','context-concept','discovery','handoff']) {
    assert.ok(entry.includes('(references/'+doc+'.md)'))
  }
  const visited = new Set()
  function visit(url) {
    if (visited.has(url.href)) return
    visited.add(url.href)
    assert.ok(url.href.startsWith(root.href) && statSync(url).isFile())
    if (url.pathname.endsWith('.md')) {
      for (const [,link] of readFileSync(url,'utf8').matchAll(/\]\(([^)]+)\)/g)) {
        if (!link.startsWith('https://')) visit(new URL(link,url))
      }
    }
  }
  visit(new URL('SKILL.md',root))
  visit(new URL('assets/icon.svg',root))
  assert.ok(read('agents/openai.yaml').includes('$ejj-intent-recovery-v2'))
})

test('ramp example preserves purpose without claiming complete access', () => {
  const p = packet('example.json')
  const result = run(p)
  assert.deepEqual(run(p,'--v01'), result.summary)
  assert.match(result.summary.intent.WHY,/wheelchair/i)
  assert.equal(result.graph.checks[0].sufficiency,'open')
  assert.equal(result.graph.question,null)
})

test('caption example keeps independent report after conditional work falls away', () => {
  const result = run(packet('brief.json'))
  assert.match(result.summary.intent.WHAT,/signed readability report/i)
  assert.equal(result.graph.checks[0].necessity,'no')
  assert.equal(result.graph.checks[0].sufficiency,'open')
})

test('scoped correction preserves the default even with a missing motive', () => {
  const p = handoff()
  const {summary} = recover(p.input,p.graph)
  assert.match(summary.intent.WHAT,/35 seconds for large/)
  assert.match(summary.intent.WHAT,/20 seconds for other/)
  assert.equal(summary.intent.WHY,null)
  assert.equal(summary.disambiguation.status,'PARTIAL')
  assert.equal(summary.disambiguation.question,null)
})

test('withdrawal removes dependent claims and retains the original request', () => {
  const {input,graph} = handoff()
  const next = {request:input.request,context:input.context}
  const draft = revise(input,graph,next)
  assert.deepEqual(draft.stale,['uploadPolicyV2'])
  assert.deepEqual(draft.draft.nodes.map(n=>n.id),['keep'])
  assert.throws(()=>recover(next,graph),/unknown reference/)
})
