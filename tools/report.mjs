import {casesFor} from './cases.mjs'
import {readFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import {summarize} from './progress.mjs'
import {recover} from '../src/skills/ejj-intent-recovery/graph.mjs'
const dir=process.argv[2]
const load=name=>JSON.parse(readFileSync(dir+'/'+name+'.json'))
const methods=['literal','666','prior','candidate']
const log=summarize(dir+'/progress.jsonl')
assert.deepEqual(log.finished,[...methods,'review'].map(id=>({id,status:'valid'})))
const key=load('key'),review=load('review'),candidate=load('candidate')
const cases=casesFor(existsSync(dir+'/suite.json')?load('suite').suite:'initial')
for(const [id,input] of cases){
  assert.deepEqual(key[id].toSorted(),methods.toSorted())
  assert.equal(review[id].length,4)
  review[id].forEach(s=>assert.match(s,/^[01]{7} .+/))
  recover(input,candidate[id])
}
const score=(id,m)=>review[id][key[id].indexOf(m)]
let passed=true
for(const split of ['D','V']){
  const ids=cases.map(c=>c[0]).filter(id=>id.startsWith(split))
  const wr=m=>ids.filter(id=>score(id,m).startsWith('11')).length
  for(const m of methods){
    const rows=ids.map(id=>score(id,m))
    const counts=Array.from('WRUIAQC',(_,i)=>rows.filter(s=>s[i]==='1').length)
    console.log(split,m,'WR',wr(m),'WRUIAQC',...counts)
    if(m==='candidate'){
      const [, ,u,i,a,q,c]=counts
      passed &&= split==='D'?rows.every(s=>s.startsWith('1110100')):
        wr(m)>=7&&wr(m)>wr('literal')&&u>=7&&a>=7&&!i&&!q&&!c
      ids.forEach((id,k)=>{
        if(rows[k].startsWith('1110100')) return
        console.log(id,rows[k],'perfect baselines',methods.filter(b=>score(id,b).startsWith('1110100')))
      })
    }
  }
}
console.log(log.commit,'review thresholds',passed?'PASS':'FAIL')
if(!passed) process.exitCode=1
