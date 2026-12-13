import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {check,triple} from '../tools/check.mjs'
import {summarize} from '../tools/progress.mjs'

const read = path=>JSON.parse(readFileSync(path+'.json'))
const records = name=>read('results/core/'+name)
const methods=['literal','666','prior','candidate']
test('core benchmark coverage, contracts and blind mapping',()=>{
  const rows=['dev','hidden'].flatMap(split=>read('tests/core/'+split))
  const ids=rows.map(([id])=>id)
  assert.equal(new Set(ids).size,14)
  const log=summarize('results/core/progress.jsonl')
  assert.deepEqual(log.finished,[...methods,'review'].map(id=>({id,status:'valid'})))
  for (const method of methods) {
    const data=records(method)
    assert.deepEqual(Object.keys(data).sort(),[...ids].sort())
    for (const [id,request,context] of rows) {
      if (['prior','candidate'].includes(method)) check(data[id],{request,context})
      else triple(data[id])
    }
  }
  for (const id of ids) {
    assert.deepEqual(records('key')[id].sort(),[...methods].sort())
    const scores=records('review')[id]
    assert.equal(scores.length,4)
    for (const score of scores) assert.match(score,/^[01]{7} .+/)
  }
})
test('duplicate source names cannot disguise provenance',()=>{
  const row=records('candidate').D1
  assert.throws(()=>check(row,{request:'x',context:{request:'y'}}))
  assert.throws(()=>check(row,{request:'x',context:{a:'x'},evidence:{a:'y'}}))
})
