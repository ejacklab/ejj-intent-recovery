import test from 'node:test'
import assert from 'node:assert/strict'
import {validate} from '../src/skills/ejj-intent-recovery/graph.mjs'

const input = {request:'Repair the branch.',context:{prior:'The earlier update failed.'}}
const node = (id, ...roles) => ({id, roles, text:id, refs:['request']})
const edge = (from,to,type='helps') => ({from,to,type,refs:['request']})
const plan = (nodes,edges=[],checks=[])=>({nodes,edges,checks,question:null})

test('raw evidence remains available and only supplied references count',()=>{
  const claim=node('fix','request'), g=plan([claim])
  assert.equal(validate(input,g).get('fix'),claim)
  assert.throws(()=>validate({...input,evidence:{prior:'another'}},g),/duplicate source/)
  for (const patch of [{refs:[]},{refs:['missing']},{roles:['approve']},{basis:'inference'},{authorized:true},{roles:['option','goal']}]){
    assert.throws(()=>validate(input,plan([{...claim,...patch}])))
  }
  assert.throws(()=>validate(input,{...g,execute:true}))
  assert.throws(()=>validate(input,plan([claim,claim])))
  assert.throws(()=>validate(input,plan([claim],[edge('fix','x')])))
  assert.throws(()=>validate(input,plan([claim,node('x','goal')],[{...edge('fix','x'),basis:'inference'}])))
})

import {forest,views} from '../src/skills/ejj-intent-recovery/graph.mjs'

test('all 4096 directed four-node shapes round trip, independent of order',()=>{
  const ids=['a','b','c','d']
  const pairs=ids.flatMap(a=>ids.filter(b=>a!==b).map(b=>[a,b]))
  let cyclic=0
  for(let m=0;m<4096;m++){
    const arcs=pairs.filter((_,i)=>m&(1<<i))
    const f=forest(ids,arcs)
    if(f.cycles.length) cyclic++
    assert.deepEqual(f,forest(ids.toReversed(),arcs.toReversed()))
    assert.deepEqual(f.branches.map(b=>b.id).sort(),ids)
    const decoded=f.branches.flatMap(b=>b.children.map(c=>[c.id??c.ref,b.id]))
    assert.deepEqual(decoded.sort(),arcs)
  }
  assert.equal(cyclic,3553)
})
test('shared part remains one identity in its own hierarchy',()=>{
  const g=plan([node('a','goal'),node('b','goal'),node('c','part')],[edge('a','c','includes'),edge('b','c','includes')])
  validate(input,g)
  const v=views(g)
  assert.equal(v.purposes.branches.length,2)
  assert.deepEqual(v.parts.branches[1].children,[{ref:'c'}])
})

import {revise,consolidate} from '../src/skills/ejj-intent-recovery/graph.mjs'
test('corrections remove dependent links and preserve independently supported requests',()=>{
  const g=plan([node('fix','request'),{...node('old','goal'),refs:['prior']}],[edge('fix','old')])
  const r=revise(input,g,{...input,context:{prior:'Correction',other:'Keep the labels'}})
  assert.deepEqual(r.stale,['prior'])
  assert.deepEqual(r.draft.nodes,[g.nodes[0]])
  assert.deepEqual(r.draft.edges,[])
  assert.equal(g.nodes.length,2)
  assert.deepEqual(revise(input,g,input,['prior']).draft,r.draft)
})
test('merge only declared equivalents, retaining sources and deduplicating edges',()=>{
  const g=plan([node('fix','request'),node('a','goal'),{...node('b','goal'),refs:['prior']}],
    [edge('fix','a'),{...edge('fix','b'),refs:['prior']}])
  const x=consolidate(input,g,{b:'a'})
  assert.equal(x.nodes.length,2)
  assert.deepEqual(x.nodes[1].refs,['request','prior'])
  assert.deepEqual(x.edges,[{...edge('fix','a'),refs:['request','prior']}])
  assert.throws(()=>consolidate(input,g,{a:'b',b:'a'}))
})

import {inspect} from '../src/skills/ejj-intent-recovery/graph.mjs'
const check=(from,to)=>({from,to,sufficiency:'open',necessity:'open',note:'No guarantee supplied.',refs:['request']})
test('crossing and requested bridge each need checks against care',()=>{
  const g=plan([node('bridge','request','limit'),node('cross','means'),node('care','goal'),node('flood','challenge')],
    [edge('bridge','cross'),edge('cross','care'),edge('flood','bridge','challenges')],[check('cross','care')])
  assert.throws(()=>inspect(input,g),/missing checks bridge:care/)
  const c=check('bridge','care')
  g.checks.push(c)
  c.sufficiency='yes'
  assert.throws(()=>inspect(input,g),/challenge/)
  c.sufficiency='no'
  c.note='The flooded road can still delay care.'
  inspect(input,g)
  assert.equal(c.necessity,'open')
})
test('a valued means retains both roles and a cycle supplies no goal',()=>{
  const g=plan([node('map','request','goal'),node('home','goal')],[edge('map','home')],[check('map','home')])
  assert.deepEqual(inspect(input,g).purposes.roots,['home'])
  const loop=plan([node('a','means'),node('b','means')],[edge('a','b'),edge('b','a')])
  assert.deepEqual(inspect(input,loop).purposes.cycles,[['a','b']])
})

import {recover} from '../src/skills/ejj-intent-recovery/graph.mjs'
test('terminal requests stay partial and observations remain unresolved',()=>{
  const fix=plan([node('fix','request'),node('unknown','gap')])
  assert.equal(recover(input,fix).summary.disambiguation.status,'PARTIAL')
  const report=plan([node('report','observation'),node('missing','gap')])
  const s=recover(input,report).summary
  assert.equal(s.disambiguation.status,'UNRESOLVED')
  assert.equal(s.intent.WHAT,null)
  report.question='Act?'
  assert.throws(()=>recover(input,report))
  assert.throws(()=>recover(input,plan([node('fix','request')])))
})
test('joint goals and alternative readings are distinct',()=>{
  const joint=plan([node('A','goal'),node('B','goal'),node('both','reason'),node('stay','limit')])
  const {intent,disambiguation}=recover(input,joint).summary
  assert.equal(intent.WHAT,'A B stay')
  assert.equal(disambiguation.status,'RESOLVED')
  const choice=plan([node('A','option'),node('B','option'),node('which','gap')])
  assert.throws(()=>recover(input,choice))
  choice.question='A or B?'
  const s=recover(input,choice).summary
  assert.equal(s.intent.WHAT,null)
  assert.equal(s.disambiguation.alternatives.length,2)
  assert.equal(s.disambiguation.status,'AMBIGUOUS')
  assert.throws(()=>recover(input,{...choice,question:'A? B?'}))
})
test('projection distinguishes inferred goals from explicit requirements',()=>{
  const g=plan([{...node('use','goal'),basis:'inference',note:'The reported barrier directly prevents use.'},node('size','limit')])
  const s=recover(input,g).summary
  assert.equal(s.disambiguation.status,'PARTIAL')
  assert.equal(s.intent.WHY,null)
  assert.deepEqual(s.disambiguation.evidence.map(e=>e.basis),['inference','explicit'])
})

import {mkdtempSync,cpSync,readFileSync,rmSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
test('standalone project copy processes graph, projection and correction, rejects bad packets',t=>{
  const project=mkdtempSync(join(tmpdir(),'vft-'))
  t.after(()=>rmSync(project,{recursive:true,force:true}))
  const cwd=join(project,'.agents/skills/ejj-intent-recovery')
  cpSync('src/skills/ejj-intent-recovery',cwd,{recursive:true})
  assert.match(readFileSync(join(cwd,'SKILL.md'),'utf8'),/^---\nname: ejj-intent-recovery\ndescription: .+\n---/)
  const packet=JSON.parse(readFileSync(join(cwd,'example.json')))
  const call=(mode,p)=>spawnSync(process.execPath,['run.mjs',mode],{cwd,input:JSON.stringify(p),encoding:'utf8'})
  const full=JSON.parse(call('--graph',packet).stdout)
  assert.deepEqual(full.input,packet.input)
  assert.deepEqual(full.review.purposes.roots,['g'])
  assert.deepEqual(JSON.parse(call('--v01',packet).stdout),full.summary)
  const changed=call('--revise',{...packet,next:{request:'Correction.'}})
  assert.deepEqual(JSON.parse(changed.stdout).draft.nodes,[])
  const bad=call('--graph',{...packet,authorized:true})
  assert.equal(bad.status,1)
  assert.equal(bad.stdout,'')
})

test('ordered DAGs round trip and shared IDs do not create extra outcomes',()=>{
  const ids=['a','b','c','d','e']
  const pairs=ids.flatMap(a=>ids.filter(b=>a<b).map(b=>[a,b]))
  for(let m=0;m<1024;m++){
    const arcs=pairs.filter((_,i)=>m&(1<<i))
    const f=forest(ids,arcs)
    assert.deepEqual(f.cycles,[])
    assert.deepEqual(f.branches.flatMap(b=>b.children.map(c=>[c.id??c.ref,b.id])).sort(),arcs)
  }
})
test('a malformed replacement cannot erase evidence silently',()=>{
  const g=plan([node('repair','request'),node('why','gap')])
  assert.throws(()=>revise(input,g,{request:'new',evidence:{request:'shadow'}}))
  assert.throws(()=>revise(input,g,{}))
})
test('a challenge to one goal does not disprove a different goal',()=>{
  const g=plan([node('bridge','request'),node('cross','goal'),node('care','goal'),node('road','challenge')],
    [edge('bridge','cross'),edge('bridge','care'),edge('road','bridge','challenges')],
    [{...check('bridge','cross'),sufficiency:'yes',note:'The bridge spans the river.'},
      {...check('bridge','care'),sufficiency:'no',note:'The far road can flood.'}])
  inspect(input,g)
})
test('prior urgent conditions survive a compatibility projection',()=>{
  const g=plan([node('care','goal'),node('urgent','part'),node('reliable','part')],
    [edge('care','urgent','includes'),edge('care','reliable','includes')])
  assert.match(recover(input,g).summary.intent.WHAT,/urgent/)
})
test('changed evidence invalidates only affected checks',()=>{
  const g=plan([node('a','request'),node('b','goal'),node('c','request'),node('d','goal')],
    [edge('a','b'),{...edge('c','d'),refs:['prior']}],[check('a','b'),check('c','d')])
  assert.deepEqual(revise(input,g,{request:input.request}).draft.checks,[check('a','b')])
})
test('an exit from a cycle remains reachable without elevating cycle members',()=>{
  const g=plan([node('a','means'),node('b','means'),node('r','goal')],
    [edge('a','b'),edge('b','a'),edge('b','r')],[check('a','r'),check('b','r')])
  const result=recover(input,g)
  assert.deepEqual(result.review.purposes.cycles,[['a','b']])
  assert.equal(result.summary.intent.WHAT,'r')
})

test('a material counterexample survives review without becoming an intent gap',()=>{
  const g=plan([node('bell','request'),node('help','goal'),node('empty','reason'),node('unanswered','challenge')],
    [edge('bell','help'),edge('unanswered','bell','challenges')],[{...check('bell','help'),sufficiency:'no'}])
  const s=recover(input,g).summary
  assert.match(s.intent.WHAT,/unanswered/)
  assert.deepEqual(s.intent.UNCERTAINTY,[])
  assert.equal(s.disambiguation.status,'RESOLVED')
})
test('original observation remains in summaries without a proposed outcome',()=>{
  const g=plan([node('clock','observation'),node('missing','gap')])
  assert.deepEqual(recover(input,g).summary.intent.UNCERTAINTY,['clock','missing'])
})

test('conflicting requirements preserve both constraints and require a priority question',()=>{
  const g=plan([node('pick','request'),node('deadline','limit'),node('cost','limit'),
    node('conflict','conflict'),node('flexibility','gap')])
  assert.throws(()=>recover(input,g),/priority question/)
  g.question='Which limit can change, if either?'
  const s=recover(input,g).summary
  assert.equal(s.disambiguation.status,'PARTIAL')
  assert.match(s.intent.WHAT,/deadline cost/)
  assert.deepEqual(s.intent.UNCERTAINTY,['conflict','flexibility'])
})
test('relevant clues stay visible without assigning a cause',()=>{
  const g=plan([node('explain','request','goal'),node('changeA','clue'),node('changeB','clue')])
  const s=recover(input,g).summary
  assert.equal(s.intent.WHY,null)
  assert.equal(s.intent.WHAT,'explain changeA changeB')
  assert.equal(s.disambiguation.question,null)
})

test('revisions invalidate checks for a changed nested condition but leave other ends intact',()=>{
  const g=plan([node('r','request'),node('a','goal'),node('b','goal'),node('p','part'),
      {...node('detail','part'),refs:['prior']}],
    [edge('r','a'),edge('r','b'),edge('a','p','includes'),edge('p','detail','includes')],
    [check('r','a'),check('r','b')])
  inspect(input,g)
  assert.deepEqual(revise(input,g,input,['prior']).draft.checks,[check('r','b')])
})
test('recheck upstream requests when a challenge to an intermediate step is withdrawn',()=>{
  const g=plan([node('r','request'),node('m','means'),node('a','goal'),node('b','goal'),
      {...node('barrier','challenge'),refs:['prior']}],
    [edge('r','m'),edge('m','a'),edge('r','b'),edge('barrier','m','challenges')],
    [check('r','a'),check('m','a'),check('r','b')])
  inspect(input,g)
  assert.deepEqual(revise(input,g,input,['prior']).draft.checks,[check('r','b')])
})
