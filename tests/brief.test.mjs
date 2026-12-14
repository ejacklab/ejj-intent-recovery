import test from 'node:test'
import assert from 'node:assert/strict'
import {recover,revise} from '../src/skills/ejj-intent-recovery/graph.mjs'

const input={
  request:'Prepare the scoreboard for the final. Adjust the contrast only if needed.',
  context:{brief:'The officials must read the score from the bench.',old:'The training board was visible yesterday.'}
}
const claim=(id,role,text,...refs)=>({id,roles:[role],text,refs})
const state={...claim('visibility','state','Visibility of the match board is unverified.','brief','old'),
  basis:'inference',note:'The observation concerns a different board.'}
const graph={nodes:[
  claim('adjust','request',input.request,'request'),
  claim('read','goal',input.context.brief,'brief'),
  claim('why','reason','Officials need the score at the bench.','brief'),
  state
],edges:[{from:'adjust',to:'read',type:'helps',refs:['brief','request']}],
checks:[{from:'adjust',to:'read',sufficiency:'open',necessity:'open',note:'Visibility has not been checked.',refs:['request','brief']}],
question:null}

test('a material state is distinct from an intent gap and cannot justify a question',()=>{
  const {review,summary}=recover(input,graph)
  assert.deepEqual(review.conditions,['visibility'])
  assert.deepEqual(review.intentGaps,[])
  assert.equal(summary.disambiguation.status,'RESOLVED')
  assert.deepEqual(summary.intent.UNCERTAINTY,[])
  assert.throws(()=>recover(input,{...graph,question:'How bright is the board?'}),/gap/)
})
test('an independent scope gap can coexist with an unknown state',()=>{
  const g={...graph,nodes:[...graph.nodes,claim('scope','gap','The intended final is unspecified.','request')],question:'Which final is this for?'}
  const {review,summary}=recover(input,g)
  assert.deepEqual(review.intentGaps,['scope'])
  assert.deepEqual(review.conditions,['visibility'])
  assert.deepEqual(summary.intent.UNCERTAINTY,['The intended final is unspecified.'])
  assert.equal(summary.disambiguation.status,'PARTIAL')
})
test('reject mixed roles, unsupported state claims and empty evidence sources',()=>{
  for (const patch of [{roles:['state','goal']},{refs:['other']},{note:''}])
    assert.throws(()=>recover(input,{...graph,nodes:[...graph.nodes.slice(0,-1),{...state,...patch}]}))
  for(const old of [null,'   ',[],{}])
    assert.throws(()=>recover({...input,context:{...input.context,old}},graph),/empty source/)
})
test('withdrawn evidence removes the state without erasing the independent obligation',()=>{
  const change=revise(input,graph,{request:input.request,context:{brief:input.context.brief}})
  assert.deepEqual(change.stale,['old'])
  assert.deepEqual(change.draft.nodes.map(n=>n.id),['adjust','read','why'])
  assert.deepEqual(recover(change.input,change.draft).review.conditions,[])
})
