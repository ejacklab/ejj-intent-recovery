import test from 'node:test'
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {existsSync,mkdtempSync,rmSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {setTimeout as sleep} from 'node:timers/promises'
import {summarize} from '../tools/progress.mjs'
import {casesFor} from '../tools/cases.mjs'

test('each independent set shares the fixed development cases only',()=>{
  const first=casesFor('initial'), other=casesFor('confirmation'), last=casesFor('holdout')
  assert.deepEqual(first.slice(0,4),other.slice(0,4))
  assert.deepEqual(first.slice(0,4),last.slice(0,4))
  assert.equal(new Set([...first,...other,...last].map(row=>row[1].request)).size,28)
  assert.throws(()=>casesFor('unverified'))
})

// No generated answers. Exercise the host protocol with a missing file and invalid JSON.
if(process.env.REFERENCE_666) test('host failure, malformed input and explicit skip suppress review',{timeout:10000},async t=>{
  const dir=mkdtempSync(join(tmpdir(),'vft-study-'))
  const out=join(dir,'results'),stage=join(dir,'private')
  const worker=spawn(process.execPath,['tools/study.mjs',out,stage,process.env.REFERENCE_666,'prior','666'])
  const exit=once(worker,'exit')
  t.after(()=>{
    if(worker.exitCode===null) worker.kill()
    rmSync(dir,{recursive:true,force:true})
  })
  const wait=async path=>{
    for(let k=0;k<300 && !existsSync(path);k++){
      assert.equal(worker.exitCode,null,'runner exited early')
      await sleep(10)
    }
    assert(existsSync(path))
  }
  for(const id of ['candidate','literal']){
    const base=join(stage,id)
    await wait(base+'.txt')
    writeFileSync(base+'.start','')
    await wait(base+'.ready')
    if(id==='literal') writeFileSync(base+'.json','{')
    writeFileSync(base+'.done','')
  }
  assert.equal((await exit)[0],1)
  const log=summarize(join(out,'progress.jsonl'))
  assert.deepEqual(log.finished,[{id:'literal',status:'malformed'},{id:'candidate',status:'error'}])
  assert.deepEqual(log.skipped,['666','prior','review'])
  assert(!existsSync(join(stage,'review.txt')))
})
