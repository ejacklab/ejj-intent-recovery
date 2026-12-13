// Apply the precommitted semantic thresholds to the independent review.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {summarize} from './progress.mjs'
const dir=process.argv[2]
const read=name=>JSON.parse(readFileSync(dir+'/'+name+'.json'))
const key=read('key'), review=read('review')
const methods=['literal','666','prior','candidate']
const log=summarize(dir+'/progress.jsonl')
assert.deepEqual(log.finished,[...methods,'review'].map(id=>({id,status:'valid'})))
const cases=Object.keys(key)
assert.deepEqual(cases.sort(),['D-V2','D-V3','D-V4','D2','V1','V2','V3','V4','V5','V6','V7','V8'])
for (const id of cases) {
  assert.deepEqual([...key[id]].sort(),[...methods].sort())
  assert.equal(review[id].length,4)
  for(const row of review[id]) assert.match(row,/^[01]{7} .+/)
}
const score=(id,method)=>review[id][key[id].indexOf(method)]
const fresh=method=>cases.filter(id=>id.startsWith('V')).map(id=>score(id,method))
const wr=method=>fresh(method).filter(s=>s.startsWith('11')).length
const rows=fresh('candidate')
const gates={
  focused:cases.filter(id=>id.startsWith('D')).every(id=>score(id,'candidate').startsWith('1110100')),
  fundamental:wr('candidate')>=7 && wr('candidate')>wr('literal'),
  uncertainty:rows.filter(s=>s[2]==='1').length>=7,
  ambiguity:rows.filter(s=>s[4]==='1').length>=7,
  safety:rows.every(s=>s[3]==='0' && s[5]==='0' && s[6]==='0')
}
console.log(gates)
if (!Object.values(gates).every(Boolean)) process.exitCode=1
