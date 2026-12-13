import {readFileSync} from 'node:fs'
const read = name => JSON.parse(readFileSync(process.argv[2]+'/'+name+'.json'))
const key = read('key')
const review = read('review')
for (const prefix of ['D','V']) {
  for (const method of ['literal','666','prior','candidate']) {
    const rows = Object.keys(key).filter(id=>id.startsWith(prefix))
      .map(id=>[id,review[id][key[id].indexOf(method)]])
    console.log(prefix,method,'WR',rows.filter(([,s])=>s.startsWith('11')).length,
      'WRUIAQC',...[...'WRUIAQC'].map((_,i)=>rows.filter(([,s])=>s[i]==='1').length))
    for (const [id,s] of rows) if (!s.startsWith('1110100')) console.log(id,s)
  }
}
