import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {check,triple} from '../tools/check.mjs'
const read=p=>JSON.parse(readFileSync(p+'.json'))
for (const run of ['repair','confirmation']) {
  const cases=[...read('tests/repair/regression'), ...read('tests/'+run+'/hidden')]
  const results=m=>read('results/'+run+'/'+m)
  test(run+' matched contract replay on all four methods',()=>{
    for(const method of ['literal','666','prior','candidate']){
      const data=results(method)
      assert.deepEqual(Object.keys(data).sort(),cases.map(([id])=>id).sort())
      for(const [id,request,context] of cases){
        if(method==='candidate'||method==='prior') check(data[id],{request,context})
        else triple(data[id])
      }
    }
  })
  test(run+' observation alone never solicits an assignment',()=>{
    for(const id of ['D2','D-V3']){
      const {intent,disambiguation}=results('candidate')[id]
      assert.equal(intent.WHAT,null)
      assert.equal(intent.WHY,null)
      assert.equal(disambiguation.question,null)
      assert(intent.UNCERTAINTY.length)
    }
  })
  test(run+' clear purpose survives absent fulfillment inputs',()=>{
    const {intent,disambiguation}=results('candidate')['D-V4']
    assert(intent.WHAT && intent.WHY)
    assert.deepEqual(intent.UNCERTAINTY,[])
    assert.equal(disambiguation.question,null)
  })
  test(run+' ferry purpose has inferred provenance, with wording scored separately',()=>{
    const d=results('candidate')['D-V2'].disambiguation
    assert(d.evidence.some(e=>e.supports.includes('WHY') && e.basis==='inference'))
    assert.equal(d.question,null)
  })
}
