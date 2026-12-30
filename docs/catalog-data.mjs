// Used only when taking a new reference snapshot. Normal builds use data/*.json.
// Supply the JSON results from a blank project's read-only MCP queries.
// Only public UI fields are retained. Project identifiers and paths are dropped.
import {readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
const input=process.argv[2]
if(!input)throw Error('Expected the folder of public, version-matched controls')
const read=name=>JSON.parse(readFileSync(join(input,name+'.json'),'utf8'))
const clean=(k,v)=>typeof v==='number'?Number(v.toFixed(6)):v
const save=(name,rows)=>writeFileSync(fileURLToPath(new URL('data/'+name+'.json',import.meta.url)),
  '[\n'+rows.map(row=>'  '+JSON.stringify(row,clean)).join(',\n')+'\n]\n')
function params(items,inspector=false){
 return items.map(p=>({
    id:p.id,label:p.label,kind:p.kind,unit:p.unit||undefined,
    choices:p.options?.length?p.options:p.choices?.length?p.choices:undefined,
    display:p.display,presets:p.presets,help:p.help,
    min:p.min,max:p.max,value:inspector?p.initial:p.start??p.value
 }))
}
const effects=read('fxparams')
save('effects',effects.map(({id,name,category,description,parameters,controls})=>{
 if(controls!==parameters.length)throw Error('Incomplete effect '+id)
 return {id,name,category,description,params:params(parameters)}
}))
const cuts=read('transitions')
save('cuts',cuts.kinds.map((id,i)=>({id,name:cuts.labels[i],category:cuts.categories[i]})))
const packs=read('packs').collections
save('packs',read('pack-info').map(({id,pack,kind,name,duration,about,effects,parameters})=>({
  id,pack,kind,name,collection:packs.find(x=>x.id===pack).name,about,duration,
  effects:effects.map(e=>e.id),params:kind==='effect'?[]:params(parameters)
})))
save('controls',Object.entries(read('field-info')).map(([kind,items])=>({kind,params:params(items,true)})))
save('actions',Object.entries(read('tools')).map(([name,t])=>({name,readOnly:!!t.annotations.readOnlyHint})))
