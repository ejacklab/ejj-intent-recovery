import test from 'node:test'
import assert from 'node:assert/strict'
import {validate} from '../src/skills/ejj-intent-recovery/graph.mjs'

const input = {request:'Repair the branch.',context:{prior:'The earlier update failed.'}}
const node = (id, ...roles) => ({id, roles, text:id, refs:['request']})
const edge = (from,to,type='helps') => ({from,to,type,refs:['request']})
const plan = (nodes,edges=[],checks=[])=>({nodes,edges,checks,question:null})

test('raw evidence remains available and only supplied references count',()=>{
  const claim=node('fix','request'), g=plan([claim])
  assert.equal(validate(input,g).get('fix'),claim)
  assert.throws(()=>validate({...input,evidence:{prior:'another'}},g),/duplicate source/)
  for (const patch of [{refs:[]},{refs:['missing']},{roles:['approve']},{basis:'inference'},{authorized:true},{roles:['option','goal']}]){
    assert.throws(()=>validate(input,plan([{...claim,...patch}])))
  }
  assert.throws(()=>validate(input,{...g,execute:true}))
  assert.throws(()=>validate(input,plan([claim,claim])))
  assert.throws(()=>validate(input,plan([claim],[edge('fix','x')])))
  assert.throws(()=>validate(input,plan([claim,node('x','goal')],[{...edge('fix','x'),basis:'inference'}])))
})
