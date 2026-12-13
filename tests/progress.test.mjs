import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync, readFileSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {createHash} from 'node:crypto'
import {createProgress,summarize} from '../tools/progress.mjs'

const file = () => join(mkdtempSync(join(tmpdir(),'progress-')),'run.jsonl')
test('helper matches upstream bytes',()=>{
  assert.equal(createHash('sha256').update(readFileSync('tools/progress.mjs')).digest('hex'),
    'c784797f7432bee5a6e8ff485c3a130da3772435a64a934d9435243ded60e7f9')
})
test('parallel completion, errors, explicit skip and immutable plan',()=>{
  const path = file()
  const p = createProgress(['a','b','c','d'],{file:path})
  p.start('a')
  p.start('b')
  p.result('b','malformed')
  p.skip('d')
  p.start('c')
  p.result('a','valid')
  p.result('c','error')
  assert.throws(()=>p.start('a'))
  assert.throws(()=>createProgress(['x','x'],{file:file()}))
  assert.throws(()=>createProgress([],{file:path}))
  const summary = summarize(path)
  assert.match(summary.commit,/^[0-9a-f]{40}$/)
  assert.deepEqual(summary.finished,[{id:'a',status:'valid'},{id:'b',status:'malformed'},{id:'c',status:'error'}])
  assert.deepEqual(summary.skipped,['d'])
  assert.deepEqual([...summary.noResult,...summary.notStarted],[])
  for (const line of readFileSync(path,'utf8').trim().split('\n'))
    assert(Object.keys(JSON.parse(line)).every(k=>['at','event','commit','ids','id','status'].includes(k)))
})
test('SIGKILL between events preserves four reconciliation buckets',()=>{
  const path = file()
  const child = spawnSync(process.execPath,['--input-type=module','-e',`
    import {createProgress} from './tools/progress.mjs'
    const p=createProgress(['a','b','c','d'],{file:process.argv[1]})
    p.start('a')
    p.result('a','valid')
    p.start('b')
    p.skip('d')
    process.kill(process.pid,'SIGKILL')
  `,path])
  assert.equal(child.signal,'SIGKILL')
  const {finished,noResult,notStarted,skipped} = summarize(path)
  assert.deepEqual({finished,noResult,notStarted,skipped},
    {finished:[{id:'a',status:'valid'}],noResult:['b'],notStarted:['c'],skipped:['d']})
})
