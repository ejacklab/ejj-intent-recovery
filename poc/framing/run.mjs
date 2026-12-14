// Host-assisted paired pilot. Run at the repository root. No model API or credentials.
import {execFileSync} from 'node:child_process'
import {existsSync,readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs'
import {resolve,join} from 'node:path'
import {randomInt} from 'node:crypto'
import {setTimeout as sleep} from 'node:timers/promises'
import assert from 'node:assert/strict'
import {createProgress,summarize} from '../../tools/progress.mjs'
import {recover} from '../../src/skills/ejj-intent-recovery/graph.mjs'

const [mode,out,stage]=process.argv.slice(2)
const base='1a21fb972aeb73e2bc3a7c159597c272f548f272'
const dir='poc/framing/', skill='src/skills/ejj-intent-recovery/'
const read=p=>readFileSync(p,'utf8')
const json=p=>JSON.parse(read(p))
const save=(p,s)=>writeFileSync(p,s,{flag:'wx',mode:0o600})
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'})
const arms=['current','framed'], views=['graph','summary']
const ids=[...arms,...views]
execFileSync('sha256sum',['-c',dir+'frozen.sha256'])
const cases=json(dir+'cases.json')
const inputs=Object.fromEntries(cases.map(([id,input])=>[id,input]))
assert.equal(Object.keys(inputs).length,12)
const original=git('show',base+':'+skill+'SKILL.md')
const insert=read(dir+'frame.md')+'\n'
const marker='## Investigate before summarizing'
const framed=original.replace(marker,insert+marker)
assert.notEqual(original,framed)
assert.equal(framed.replace(insert,''),original)
assert.equal(original,read(skill+'SKILL.md'))
git('diff','--exit-code',base,'--',skill,'tools/progress.mjs')
const file=name=>join(out,name+'.json')
const load=name=>json(file(name))
const emit=(name,value)=>save(file(name),JSON.stringify(value,null,2)+'\n')
const sameKeys=value=>assert.deepEqual(Object.keys(value).sort(),Object.keys(inputs).sort())
function validate(id,data) {
  sameKeys(data)
  for(const [k,input] of cases){
    if(arms.includes(id)) recover(input,data[k])
    else {
      assert(Array.isArray(data[k]) && data[k].length===2)
      for(const row of data[k]) assert(typeof row==='string' && /^(PASS|FAIL) .+/.test(row))
    }
  }
}
async function run(){
  assert(out && stage && resolve(out)!==resolve(stage))
  assert.equal(git('status','--porcelain','--',dir,skill,'tools/progress.mjs'),'')
  for(const d of [out,stage]) mkdirSync(d,{mode:0o700})
  const log=createProgress(ids,{file:join(out,'progress.jsonl')})
  const wait=async p=>{while(!existsSync(p)) await sleep(50)}
  async function call(id,text){
    const p=join(stage,id)
    mkdirSync(p,{mode:0o700})
    if(arms.includes(id)) for(const f of ['run.mjs','graph.mjs','example.json','compatibility.md']) copyFileSync(skill+f,join(p,f))
    save(join(p,'task.txt'),text)
    await wait(join(p,'start'))
    log.start(id)
    save(join(p,'ready'),'')
    await wait(join(p,'done'))
    const path=join(p,'answer.json')
    if(!existsSync(path)) return log.result(id,'error')
    let data
    try {data=json(path);validate(id,data)} catch {log.result(id,'malformed');return}
    log.result(id,'valid')
    emit(id,data)
    return data
  }
  const answers=await Promise.all(arms.map((arm,i)=>call(arm,
    'Apply the following procedure independently to every input. Use no other evidence. Return one graph per ID.\n'+
    [original,framed][i]+'\n'+JSON.stringify(inputs))))
  if(answers.every(Boolean)){
    const key={}, tasks={}
    for(const view of views){
      key[view]={}
      const rows=cases.map(([id,input,criterion])=>{
        const order=randomInt(2)?arms:arms.toReversed()
        key[view][id]=order
        const pair=order.map(arm=>{
          const graph=answers[arms.indexOf(arm)][id]
          return view==='graph'?graph:recover(input,graph).summary
        })
        return {id,input,criterion,pair}
      })
      tasks[view]='Evaluate both answers independently using all visible fields. '+
        read(dir+'protocol.md').match(/A pass requires[\s\S]*?Explain failures\./)[0]+
        ' Return a JSON object mapping each ID to two strings in presented order. Each string begins with PASS or FAIL, a space and a short evidence-based explanation.\n'+JSON.stringify(rows)
    }
    emit('key',key)
    await Promise.all(views.map(v=>call(v,tasks[v])))
  } else views.forEach(v=>log.skip(v))
  const state=summarize(log.file)
  console.log(state)
  if(state.skipped.length||state.finished.some(x=>x.status!=='valid'))process.exitCode=1
}
function report(){
  const log=summarize(join(out,'progress.jsonl'))
  assert.deepEqual(log.finished,ids.map(id=>({id,status:'valid'})))
  git('diff','--exit-code',log.commit,'--',dir,skill,'tools/progress.mjs')
  const key=load('key')
  ids.forEach(id=>validate(id,load(id)))
  console.log('Tested',log.commit)
  for(const view of views){
    const scores=load(view),count=[0,0],changes=[[],[],[],[]]
    sameKeys(key[view])
    for(const [id] of cases){
      const order=key[view][id]
      assert.deepEqual(order.toSorted(),arms)
      const pass=arms.map((arm,i)=>{
        const ok=scores[id][order.indexOf(arm)].startsWith('PASS ')
        if(ok) count[i]++
        return Number(ok)
      })
      changes[pass[0]*2+pass[1]].push(id)
    }
    const [miss,gain,loss,both]=changes
    console.log(view,{current:count[0],framed:count[1],gain,loss,miss,both})
  }
}
if(mode==='run')await run()
else if(mode==='report')report()
else if(mode==='check')console.log('12 inputs, unchanged baseline, one reversible insertion')
else throw Error('check | run OUT STAGE | report OUT')
