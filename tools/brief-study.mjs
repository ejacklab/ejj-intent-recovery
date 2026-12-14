// Host-assisted study. The host dispatches only the staged tasks in fresh model sessions.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {randomInt} from 'node:crypto'
import {existsSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {setTimeout as sleep} from 'node:timers/promises'
import {createProgress,summarize} from './progress.mjs'

const [mode,out,stage,suite,...skip]=process.argv.slice(2)
const read=p=>readFileSync(p,'utf8')
const json=p=>JSON.parse(read(p))
const save=(p,s)=>writeFileSync(p,s,{flag:'wx',mode:0o600})
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'})
const moduleAt=(sha,path)=>import('data:text/javascript;base64,'+Buffer.from(git('show',sha+':'+path)).toString('base64'))
const baseline='de1de40d74cacdd5e56cd34f0f526348a17a1835'
const skill='src/skills/ejj-intent-recovery/'
const protocol='docs/implementation/supplied-brief.md'
const running=mode==='run'
assert(out && (running || mode==='report'))
const file=id=>join(out,id+'.json')
const emit=(id,value)=>save(file(id),JSON.stringify(value,null,2)+'\n')
const logPath=join(out,'progress.jsonl')
const tested=running?git('rev-parse','HEAD').trim():summarize(logPath).commit
const name=running?suite:json(file('study')).suite
assert(['regression','independent'].includes(name))
execFileSync('sha256sum',['-c','tests/brief/frozen.sha256'])
const cases=json(name==='regression'?'poc/framing/cases.json':'tests/brief/independent.json')
const arms={base:baseline,brief:tested}
const models={}
for(const [arm,sha] of Object.entries(arms)) models[arm]=await moduleAt(sha,skill+'graph.mjs')
const legacy=await moduleAt('46be469c45af482540715a509d6bf9338517a110','tools/check.mjs')
const views=['graph','summary']
const tasks=new Map()
// Separate the six same-request variants. T7 and T8 have different subjects.
const groups=name==='regression'?[cases]:cases.slice(0,6).map((c,i)=>[c,...cases.slice(i+6,i+7)])
assert.equal(cases.length,name==='regression'?12:8)
assert.equal(new Set(groups.flat().map(c=>c[0])).size,cases.length)
for(const [i,batch] of groups.entries()){
  if(name==='independent')assert.equal(new Set(batch.map(c=>c[1].request)).size,batch.length)
  for(const arm of Object.keys(arms)) tasks.set(arm+(i+1),{arm,batch})
}
const ids=[...tasks.keys(),...views]
const paths=[skill,protocol,'tests/brief','tools/brief-study.mjs','tools/progress.mjs','poc/framing/cases.json']
assert.equal(git('status','--porcelain','--',...paths),'','commit the tested files first')
git('diff','--exit-code',tested,'--',...paths)
const data={base:{},brief:{}}
function validate(id,answers){
  const {arm,batch=cases}=tasks.get(id)??{}
  assert.deepEqual(Object.keys(answers).sort(),batch.map(c=>c[0]).sort())
  for(const [k,input] of batch){
    const row=answers[k]
    if(arm){
      const {graph,summary}=models[arm].recover(input,row)
      legacy.check(summary,input)
      data[arm][k]={graph,summary}
    } else {
      assert(Array.isArray(row)&&row.length===2)
      for(const v of row)assert(typeof v==='string'&&/^(PASS|FAIL|CRITICAL) .+/.test(v))
    }
  }
}
async function run(){
  assert(stage && resolve(stage)!==resolve(out) && skip.every(s=>ids.includes(s)))
  for(const d of [out,stage]) mkdirSync(d,{mode:0o700})
  const log=createProgress(ids,{file:logPath,commit:tested})
  emit('study',{suite:name,arms})
  async function call(id,content){
    if(skip.includes(id))return log.skip(id)
    const folder=join(stage,id)
    mkdirSync(folder,{mode:0o700})
    const arm=tasks.get(id)?.arm
    if(arm)for(const f of git('ls-tree','--name-only',arms[arm]+':'+skill.slice(0,-1)).trim().split('\n')){
      if(f!=='SKILL.md')save(join(folder,f),git('show',arms[arm]+':'+skill+f))
    }
    save(join(folder,'task.txt'),content)
    const wait=async flag=>{while(!existsSync(join(folder,flag)))await sleep(50)}
    await wait('start')
    log.start(id)
    save(join(folder,'ready'),'')
    await wait('done')
    const p=join(folder,'answer.json')
    if(!existsSync(p))return log.result(id,'error')
    let row
    try {row=json(p);validate(id,row)} catch {log.result(id,'malformed');return}
    log.result(id,'valid')
    emit(id,row)
    return true
  }
  const generated=await Promise.all([...tasks].map(([id,{arm,batch}])=>call(id,
    'Interpret each input independently. Use only its own supplied material. Return one JSON object keyed by case ID, each value a graph.\n'+
    git('show',arms[arm]+':'+skill+'SKILL.md')+'\n'+JSON.stringify(Object.fromEntries(batch.map(([k,input])=>[k,input]))))))
  if(generated.every(Boolean)){
    const key={},prompts={}
    for(const view of views){
      key[view]={}
      const rows=cases.map(([id,input,criterion])=>{
        const order=randomInt(2)?['base','brief']:['brief','base']
        key[view][id]=order
        return {id,input,criterion,pair:order.map(a=>data[a][id][view])}
      })
      prompts[view]=read(protocol).split('## Prospective evaluation')[1].split('For this bounded study')[0]+
        'Evaluate only visible fields. A question or gap about intent differs from a statement of unknown facts. Return one JSON object keyed by ID with two strings per ID in the given order. Begin each string with PASS, FAIL or CRITICAL, a space and a short explanation.\n'+JSON.stringify(rows)
    }
    emit('key',key)
    await Promise.all(views.map(v=>call(v,prompts[v])))
  } else views.forEach(v=>log.skip(v))
  const state=summarize(logPath)
  console.log(state)
  if(state.skipped.length||state.finished.some(x=>x.status!=='valid'))process.exitCode=1
}
function report(){
  const log=summarize(logPath)
  assert.deepEqual(log.finished,ids.map(id=>({id,status:'valid'})))
  assert.deepEqual(json(file('study')).arms,arms)
  for(const id of ids)validate(id,json(file(id)))
  const key=json(file('key'))
  console.log(name,tested)
  for(const view of views){
    const scores=json(file(view)),totals={base:0,brief:0},loss=[],gain=[],miss=[],critical=[]
    for(const [k] of cases){
      const order=key[view][k]
      assert.deepEqual(order.toSorted(),['base','brief'])
      const pass=arm=>scores[k][order.indexOf(arm)].startsWith('PASS ')
      for(const a of order)if(pass(a))totals[a]++
      if(pass('base')!==pass('brief'))(pass('brief')?gain:loss).push(k)
      if(!pass('brief')){
        const reason=scores[k][order.indexOf('brief')]
        if(!pass('base'))miss.push(k)
        if(reason.startsWith('CRITICAL '))critical.push(k)
        console.log(view,k,reason)
      }
    }
    console.log(view,{...totals,gain,loss,miss,critical})
    if(critical.length||totals.brief<Math.max(cases.length-1,totals.base))process.exitCode=1
  }
}
if(running)await run()
else report()
