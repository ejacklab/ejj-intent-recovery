import {spawnSync} from 'node:child_process'
import {join} from 'node:path'
import {mkdtempSync, readdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
import test from 'node:test'
import assert from 'node:assert/strict'
import {summarize} from '../tools/progress.mjs'

// Transport probes only. Neither executable supplies model answers.
if (process.env.REFERENCE_DIR) {
  for (const [driver,status] of [['/usr/bin/false','error'],['/usr/bin/true','malformed']]) {
    test('runner reconciles '+status+' and skip',()=>{
      const dir = join(mkdtempSync(join(tmpdir(),'probe-')),'out')
      const result = spawnSync(process.execPath,['tools/evaluate.mjs',dir,process.env.REFERENCE_DIR,'666'],
        {env:{...process.env,MODEL_DRIVER:driver},encoding:'utf8'})
      assert.equal(result.status,1,result.stderr)
      assert.deepEqual(readdirSync(dir),['progress.jsonl'])
      const summary = summarize(join(dir,'progress.jsonl'))
      assert.deepEqual(summary.skipped,['666','review'])
      assert.deepEqual(summary.finished,[{id:'literal',status},{id:'prior',status},{id:'candidate',status}])
    })
  }
}
