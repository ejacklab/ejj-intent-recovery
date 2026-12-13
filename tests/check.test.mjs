import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {check,triple} from '../tools/check.mjs'
import {summarize} from '../tools/progress.mjs'

const json = path => JSON.parse(readFileSync(path,'utf8'))
const cases = ['dev','unseen'].flatMap(name=>json('tests/'+name+'.json'))
const inputs = Object.fromEntries(cases.map(([id,request,context])=>[id,{request,context}]))
for (const run of ['run1','run2']) {
  test(run+' complete matched outputs and observed references',()=>{
    const dir = 'results/'+run+'/'
    const summary = summarize(dir+'progress.jsonl')
    assert.deepEqual(summary.finished,['666','ejj','candidate'].map(id=>({id,status:run==='run2' && id==='ejj' ? 'malformed' : 'valid'})))
    for (const {id} of summary.finished) {
      const rows = json(dir+id+'.json')
      assert.deepEqual(Object.keys(rows).sort(),Object.keys(inputs).sort())
      for (const [key,row] of Object.entries(rows)) {
        if (id==='candidate') check(row,inputs[key])
        if (id==='666') triple(row)
        if (id==='ejj') {
          assert(row.intent && row.evidence && Object.hasOwn(row,'question'))
          const invalid = run==='run2' && ['AC-04','U-06'].includes(key)
          if (invalid) assert.equal(row.status,'INCOMPLETE')
          else assert(['READY','RECOVER','BLOCKED','OWNER_DECISION_REQUIRED'].includes(row.status))
        }
      }
    }
  })
}
const sample = json('results/run1/candidate.json')
for (const [name,id,mutate] of [
  ['execution flag','AC-01',(i,d)=>d.authorized=true],
  ['additional intent key','AC-01',i=>i.method='other'],
  ['null string','AC-01',i=>i.WHY='null'],
  ['unreferenced reason','AC-01',i=>i.WHY='sales'],
  ['fabricated evidence','AC-02',(i,d)=>d.evidence[0].ref='private'],
  ['unsupported basis','AC-02',(i,d)=>d.evidence[0].basis='guess'],
  ['unobserved option','AC-08',(i,d)=>d.alternatives[0].refs=['missing']],
  ['duplicate options','AC-08',(i,d)=>d.alternatives[1]=d.alternatives[0]],
  ['multiple questions','AC-08',(i,d)=>d.question='Which? Why?'],
  ['missing question','AC-08',(i,d)=>d.question=null],
  ['forced status','AC-08',(i,d)=>d.status='RESOLVED'],
  ['unsupported resolution','U-04',(i,d)=>d.status='PARTIAL']
]) test('reject '+name,()=>{
  const row = structuredClone(sample[id])
  mutate(row.intent,row.disambiguation)
  assert.throws(()=>check(row,inputs[id]))
})
test('schema cannot establish semantic entailment',()=>{
  const row = structuredClone(sample['AC-02'])
  row.intent.WHY='An invented revenue objective'
  check(row,inputs['AC-02'])
})
