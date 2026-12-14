import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

export function casesFor(suite) {
  assert(['initial','confirmation'].includes(suite),'unknown suite')
  execFileSync('sha256sum',['-c','tests/vft/frozen.sha256'])
  const read=name=>JSON.parse(readFileSync('tests/vft/'+name+'.json'))
  let cases=read('cases')
  if(suite==='confirmation') {
    execFileSync('sha256sum',['-c','tests/vft/confirmation.sha256'])
    cases=[...cases.slice(0,4),...read('confirmation')]
  }
  assert.deepEqual(cases.map(c=>c[0]),['D1','D2','D3','D4','V1','V2','V3','V4','V5','V6','V7','V8'])
  for(const [,input,criterion] of cases) {
    assert(typeof input.request==='string'&&input.request.trim())
    assert(typeof criterion==='string'&&criterion.trim())
  }
  return cases
}
