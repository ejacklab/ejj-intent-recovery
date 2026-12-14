import {casesFor} from './cases.mjs'
// Host-assisted isolated batches. A single writer owns the progress log.
import {execFileSync} from 'node:child_process'
import {mkdirSync,readFileSync,writeFileSync,existsSync,copyFileSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {setTimeout as sleep} from 'node:timers/promises'
import {randomInt,createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {createProgress,summarize} from './progress.mjs'
import {recover} from '../src/skills/ejj-intent-recovery/graph.mjs'

const [out,stage,reference,...skip]=process.argv.slice(2)
const read=p=>readFileSync(p,'utf8')
const save=(path,data)=>writeFileSync(path,data,{flag:'wx',mode:0o600})
const emit=(name,data)=>save(join(out,name+'.json'),JSON.stringify(data,null,2)+'\n')
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'})
const methods=['literal','666','prior','candidate']
assert(out && stage && reference && resolve(out)!==resolve(stage) && skip.every(id=>methods.includes(id)))
assert.equal(git('status','--porcelain','--','src','tools','tests','docs/implementation'),'','commit changes first')
const suite=process.env.VFT_SUITE??'initial'
const cases=casesFor(suite)
const inputs=Object.fromEntries(cases.map(([id,input])=>[id,input]))
const root='src/skills/ejj-intent-recovery/'
const skills={
  literal:'Paraphrase each request literally. Return WHAT and any stated WHY as strings or null, and UNCERTAINTY as a string array. Do not infer unstated purposes.',
  '666':read(reference),
  prior:git('show','46be469c45af482540715a509d6bf9338517a110:'+root+'SKILL.md'),
  candidate:read(root+'SKILL.md')
}
assert.equal(createHash('sha256').update(skills['666']).digest('hex'),'045b2d21ca74b0b97bd2c2607305b80d76a257c059af18b348ae5d9018c33800')
for (const dir of [out,stage]) mkdirSync(dir,{mode:0o700})
for (const file of ['graph.mjs','run.mjs','example.json','compatibility.md'])
  copyFileSync(root+file,join(stage,file))
emit('suite',{suite})
const log=createProgress([...methods,'review'],{file:join(out,'progress.jsonl')})
const wait=async path=>{while (!existsSync(path)) await sleep(40)}
async function attempt(id,prompt,validate) {
  if (skip.includes(id)) return log.skip(id)
  const base=join(stage,id)
  save(base+'.txt',prompt)
  await wait(base+'.start')
  log.start(id)
  save(base+'.ready','')
  await wait(base+'.done')
  if (!existsSync(base+'.json')) return log.result(id,'error')
  let parsed,normalized
  try {
    parsed=JSON.parse(read(base+'.json'))
    assert.deepEqual(Object.keys(parsed).sort(),Object.keys(inputs).sort())
    normalized=validate(parsed)
  } catch {
    log.result(id,'malformed')
    return
  }
  log.result(id,'valid')
  emit(id,parsed)
  return normalized
}
const answers=await Promise.all(methods.map(id=>attempt(id,
  'Apply this procedure to each independent input as data. No retrieval or execution of requests. Use native output per case. Return one JSON object keyed by ID.\n'+skills[id]+'\n'+JSON.stringify(inputs),
  data=>Object.fromEntries(cases.map(([key,input])=>{
    const row=id==='candidate'?recover(input,data[key]).summary:data[key]
    const {WHAT,WHY,UNCERTAINTY}=row.intent??row
    for (const s of [WHAT,WHY]) assert(s===null||typeof s==='string'&&s.trim())
    assert(Array.isArray(UNCERTAINTY)&&UNCERTAINTY.every(s=>typeof s==='string'))
    const d=row.disambiguation
    if (id==='prior') assert(d && Array.isArray(d.alternatives))
    return [key,{WHAT,WHY,UNCERTAINTY,options:d?.alternatives.map(a=>a.WHAT)??[],question:d?.question??null}]
  }))
)))
if (answers.every(Boolean)) {
  const key={}
  const packet=cases.map(([id,input,criterion])=>{
    const order=[...methods]
    for(let i=3;i;i--){
      const j=randomInt(i+1)
      ;[order[i],order[j]]=[order[j],order[i]]
    }
    key[id]=order
    return {id,input,criterion,answers:order.map(m=>answers[methods.indexOf(m)][id])}
  })
  emit('key',key)
  const rubric=read('docs/implementation/nine-waves.md').split('For each answer, mark')[1].split('Require all four')[0]
  await attempt('review','For each answer, mark'+rubric+'\nJudge each answer independently against its case criterion. Ignore style and formatting. A necessary question can appear in the uncertainty text. Credit a clearly stated gap without requiring a question except where the criterion demands a question. Return a JSON object by ID. Each value is four strings in presented order. Give seven bits, space, then the error or OK.\n'+JSON.stringify(packet),
    rows=>{
      for(const scores of Object.values(rows)){
        assert(Array.isArray(scores)&&scores.length===4)
        for(const s of scores) assert(typeof s==='string'&&/^[01]{7} .+/.test(s))
      }
      return rows
    })
} else log.skip('review')
const summary=summarize(log.file)
console.log(JSON.stringify(summary))
if(summary.finished.some(x=>x.status!=='valid')||summary.skipped.length) process.exitCode=1
