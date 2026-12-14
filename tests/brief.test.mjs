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

test('material state and its evidence survive the v0.1 projection',()=>{
  const {summary}=recover(input,graph)
  assert.match(summary.intent.WHAT,/Visibility of the match board is unverified/)
  assert.deepEqual(summary.disambiguation.evidence.find(row=>row.ref==='old'),
    {ref:'old',basis:'inference',supports:['WHAT']})
  assert.equal(summary.disambiguation.question,null)
})
test('a satisfied condition preserves the separate required deliverable',()=>{
  const next={...input,context:{...input.context,report:'Visibility is adequate. I still require a signed report.'}}
  const g={...graph,nodes:[...graph.nodes.slice(0,-1),
    claim('now','state','No adjustment is needed.','report'),
    claim('signed','request','Supply a signed report.','report')]}
  const result=recover(next,g)
  assert.match(result.summary.intent.WHAT,/No adjustment is needed/)
  assert.match(result.summary.intent.WHAT,/signed report/)
  assert.equal(result.summary.disambiguation.status,'RESOLVED')
})
test('state alone cannot supply a missing goal or imply a request',()=>{
  const g={nodes:[state,claim('unknown','gap','Purpose not established.','request')],edges:[],checks:[],question:null}
  const {summary}=recover(input,g)
  assert.equal(summary.intent.WHAT,null)
  assert.equal(summary.disambiguation.status,'UNRESOLVED')
  assert(summary.intent.UNCERTAINTY.includes(state.text))
})

import {cpSync,mkdtempSync,readFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {execFileSync} from 'node:child_process'

test('copied skill accepts both packets and both summaries pass the archived checker',async t=>{
  const root=mkdtempSync(join(tmpdir(),'brief-skill-'))
  t.after(()=>rmSync(root,{recursive:true,force:true}))
  const cwd=join(root,'.agents/skills/ejj-intent-recovery')
  cpSync('src/skills/ejj-intent-recovery',cwd,{recursive:true})
  const checker=execFileSync('git',['show','46be469c45af482540715a509d6bf9338517a110:tools/check.mjs'])
  const {check:legacy}=await import('data:text/javascript;base64,'+checker.toString('base64'))
  for (const file of ['example.json','brief.json']){
    const packet=readFileSync(join(cwd,file))
    const run=flag=>JSON.parse(execFileSync(process.execPath,['run.mjs',flag],{cwd,input:packet}))
    const {input,review,summary}=run('--graph')
    assert.deepEqual(summary,run('--v01'))
    legacy(summary,input)
    if(file==='brief.json'){
      assert.deepEqual(review.conditions,['now'])
      assert.equal(summary.disambiguation.status,'RESOLVED')
      assert.match(summary.intent.WHAT,/No adjustment is needed/)
      assert.match(summary.intent.WHAT,/signed readability report/)
    }
  }
})

import {existsSync,writeFileSync} from 'node:fs'
import {spawn,spawnSync} from 'node:child_process'
import {once} from 'node:events'
import {setTimeout as sleep} from 'node:timers/promises'
import {summarize} from '../tools/progress.mjs'

test('the brief runner records malformed input and skips unpaired reviews',{timeout:10000},async t=>{
  const root=mkdtempSync(join(tmpdir(),'brief-transport-'))
  const out=join(root,'run'),stage=join(root,'private'),call=join(stage,'brief1')
  const worker=spawn(process.execPath,['tools/brief-study.mjs','run',out,stage,'regression','base1'])
  const exit=once(worker,'exit')
  t.after(()=>{
    if(worker.exitCode===null)worker.kill()
    rmSync(root,{recursive:true,force:true})
  })
  async function wait(file){
    for(let i=0;i<400&&!existsSync(join(call,file));i++){
      assert.equal(worker.exitCode,null,'runner stopped early')
      await sleep(10)
    }
    assert(existsSync(join(call,file)))
  }
  await wait('task.txt')
  writeFileSync(join(call,'start'),'')
  await wait('ready')
  writeFileSync(join(call,'answer.json'),'{')
  writeFileSync(join(call,'done'),'')
  assert.equal((await exit)[0],1)
  const log=summarize(join(out,'progress.jsonl'))
  assert.deepEqual(log.finished,[{id:'brief1',status:'malformed'}])
  assert.deepEqual(log.skipped,['base1','graph','summary'])
  assert(!existsSync(join(out,'key.json')))
  assert.notEqual(spawnSync(process.execPath,['tools/brief-study.mjs','report',out]).status,0)
})
