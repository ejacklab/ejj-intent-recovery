#!/usr/bin/env node
import {readFileSync} from 'node:fs'
import {recover,revise} from './graph.mjs'

try {
  const mode=process.argv[2]??'--graph'
  if (!['--graph','--v01','--revise'].includes(mode) || process.argv.length>3)
    throw Error('expected --graph, --v01 or --revise')
  const packet=JSON.parse(readFileSync(0,'utf8'))
  const allowed=mode==='--revise'?['input','graph','next','withdrawn']:['input','graph']
  if (Object.keys(packet).some(k=>!allowed.includes(k))) throw Error('unexpected packet field')
  const {input,graph,next,withdrawn}=packet
  const result=mode==='--revise'?revise(input,graph,next,withdrawn):recover(input,graph)
  console.log(JSON.stringify(mode==='--v01'?result.summary:result,null,2))
} catch (error) {
  console.error('Invalid intent packet. '+error.message)
  process.exitCode=1
}
