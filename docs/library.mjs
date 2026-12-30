import {readFileSync} from 'node:fs'
import {esc,icon} from './figures.mjs'
import * as copy from './descriptions.mjs'
const data=name=>JSON.parse(readFileSync(new URL('data/'+name+'.json',import.meta.url),'utf8'))
const fx=data('effects'), joins=data('cuts'), packs=data('packs'), controlData=data('controls')
const targets=new Map([...'stroke shadow pack_foldedNote pack_orbitType pack_chalk pack_message pack_laminate'.split(' ').map(id=>[id,'Text layer']),['pack_cyanPrint','Camera'],['motionBlur','Image layer']])
const ref=(id,title)=>`<a class="permalink" href="#${id}" aria-label="Link to ${esc(title)}">${icon('link',15)} Link</a>`
const preset=p=>{
 if(p.kind==='toggle')return p.value?'On':'Off'
 if(p.kind==='choice'&&p.choices?.[p.value])return p.choices[p.value]
 return p.value
}
function effectField(p){
 if(p.display==='percent'&&p.max>p.min)
    return {...p,unit:'%',min:0,max:100,value:Number((100*(p.value-p.min)/(p.max-p.min)).toFixed(2))}
 if(p.presets?.length)
    return {...p,range:[...p.presets.map(item=>item.label),'Custom ('+p.min+' to '+p.max+')'].join(' / '),value:p.presets.find(item=>item.value===p.value)?.label??p.value}
 return p
}
const domain=p=>p.range|| (p.choices?.length?p.choices.join(' / '):p.kind==='toggle'?'Off / On':p.min+' to '+p.max)
function table(params,caption='Range',values=true){
 if(!params.length)return ''
 return `<div class="scroll-table"><table><thead><tr><th>Control</th><th>${esc(caption)}</th>${values?'<th>Default</th>':''}</tr></thead>
 <tbody>${params.map(p=>`<tr><td>${esc(p.label)}${p.unit?' ('+esc(p.unit)+')':''}</td><td>${esc(domain(p))}</td>${values?'<td>'+esc(preset(p))+'</td>':''}</tr>`).join('')}</tbody></table></div>`
}
export function fields(group,keys,style='defaults'){
 const params=controlData.find(x=>x.kind===group).params
 const rows=keys.split(' ').map(name=>{
    const p=params.find(v=>v.id===name)
    if(!p)throw Error('Unknown control '+group+' '+name)
    return p
 })
 return table(rows,'Values',style==='defaults')
}
const sanitize=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'')
export function filters(noun,types,category,amount){
 return `<div class="filter-bar">
 <div><label class="query">${icon('search',17)}<input type="search" placeholder="Filter ${noun}" aria-label="Filter ${noun}" spellcheck="false" autocomplete="off"></label>
 <select aria-label="${category}"><option value="">All ${category.toLowerCase()}</option>${[...new Set(types)].sort().map(c=>`<option>${esc(c)}</option>`).join('')}</select>
 <span role="status" data-count>${amount} / ${amount}</span></div>
 <p hidden>No matches. <button class="reset-filter" type="button">Clear filters</button></p>
 </div>`
}
export function gallery(which,register){
 const effects=which==='effects', rows=effects?fx:joins, name=effects?'effects':'transitions'
 const detail=rows.map(({name,id,category,description,params=[]})=>{
    const file=`${effects?'fx':'join'}-${id}`
    const image=`gallery/${file}.png`
    const about=copy[which][id]||description
    if(!about)throw Error('Missing description for '+id)
    const owner=targets.get(id)||'Scene Output'
    const controls=params.map(p=>p.label).join(' · ')
    register(file,name,about+' '+controls,[name+' '+category,category+' '+name,id],category)
    const media=effects?
      `<div class="effect-preview"><img loading="lazy" width="512" height="288" src="${image}" alt="${esc(name+' on '+owner)}">
      <div><button type="button" aria-pressed="false" class="show-original">${icon('columns-2',15)} <span>Show original</span></button>${ref(file,name)}</div></div>`:
      `<div class="join-preview"><video muted playsinline controls preload="none" poster="${image}" width="512" height="288" data-movie="gallery/${file}.mp4" aria-label="${esc(name)}, two seconds with no sound"></video><div><a href="gallery/${file}.mp4">Open video ${icon('arrow-up-right',14)}</a>${ref(file,name)}</div></div>`
    return `<details class="entry" id="${file}" data-group-name="${esc(category)}" data-match="${esc(sanitize([name,about,category,controls,id].join(' ')))}">
     <summary><img src="${image}" width="512" height="288" alt="" loading="lazy"><span><strong>${esc(name)}</strong><small>${esc(category)}</small></span>${icon('chevron-down',16)}</summary>
     <div class="open-entry">${media}<div><p>${esc(about)}</p>${effects?
        `<p class="target">Example layer · <strong>${esc(owner)}</strong></p>${table(params.map(effectField))}`:
        `<p class="target">Centered on a cut at 1 second · 1 second transition</p>
        <a href="transitions.html#time-the-change-to-a-beat">Change the timing ${icon('arrow-right',14)}</a>`}</div></div></details>`
 }).join('')
 return `<div class="collection" data-filter>${filters(name,rows.map(r=>r.category),'Categories',rows.length)}<div class="gallery">${detail}</div></div>`
}
const types={effect:'Effect',world:'Sky',mesh:'3D object',surface:'Material',stack:'Effect stack',type:'Text preset',transition:'Transition','2d':'2D layer'}
export function pack(key,register){
 return `<div class="inventory">${packs.filter(x=>x.pack===key).map(({id,kind,collection,name,about,duration,params,effects})=>{
    const group=types[kind], target=kind==='effect'?fx.find(f=>f.id===id):null
    register('item-'+id,name,about,[name+' pack',id],collection)
    const extras=effects.map(k=>`<a href="catalogue.html#fx-${k}">${esc(fx.find(f=>f.id===k).name)}</a>`)
    return `<details id="item-${id}"><summary><strong>${esc(name)}</strong><small>${esc(group)}</small>${icon('chevron-down',16)}</summary>
    <div><p>${esc(about)}</p>
    ${target?`<p><a href="catalogue.html#fx-${id}">See the effect and its controls ${icon('arrow-right',14)}</a></p>`:''}
    ${duration>0?`<p>Initial length · ${+(duration/60).toFixed(2)} seconds (${duration} ticks)</p>`:''}
    ${extras.length?'Includes '+extras.join(', '):''}${table(params)}${ref('item-'+id,name)}</div></details>`
 }).join('')}</div>`
}
export function mcp(guide,register){
 const items=data('actions'), docs=new Map()
 let cat=''
 for(const s of guide.trim().split(/\r?\n/)){
   if(!s.trim())continue
   if(s.startsWith('# ')){cat=s.slice(2);continue}
   const [id,desc]=s.split('|')
   if(!cat||!desc||docs.has(id))throw Error('Invalid tool description '+s)
   docs.set(id,{cat,desc})
 }
 if(docs.size!==items.length)throw Error('Expected '+items.length+' MCP definitions, found '+docs.size)
 const tools=[...docs].map(([name,{cat,desc}])=>{
  const data=items.find(t=>t.name===name)
  if(!data)throw Error('Unknown action '+name)
  register('tool-'+name,name,desc,[name.replaceAll('_',' ')],cat)
  return `<div id="tool-${name}" data-group-name="${esc(cat)}" data-match="${esc(sanitize([cat,name,name.replaceAll('_',' '),desc,data.readOnly?'read only':''].join(' ')))}">
   <div><a href="#tool-${name}"><code>${name}</code></a> <small>${esc(cat)}${data.readOnly?' · Read-only':''}</small></div>
   <p>${esc(desc)}</p></div>`
 }).join('')
 return `<section data-filter class="actions">${filters('tools',[...docs.values()].map(item=>item.cat),'Groups',items.length)}${tools}</section>`
}

const layerTypeNames={output:'Scene Output',text:'Text',solid:'Solid',ellipse:'Ellipse',image:'Image',video:'Video',camera:'Camera',feed:'Camera Feed',cube:'Cube',sphere:'Sphere',cylinder:'Cylinder',floor:'Floor',point:'Point light',directional:'Directional light'}
export function propertyIds(){
 const tables=Object.entries(layerTypeNames).map(([id,title])=>{
   const group=controlData.find(x=>x.kind===id)
   const rows=group.params.filter(p=>p.id!=='text'&&!(id==='feed'&&p.id==='source')).map(p=>{
     const note=p.id==='inCamera'?'Index of the target camera, or 0 for Canvas':p.choices?.length?p.choices.map((label,i)=>i+' = '+label).join(', '):p.kind==='toggle'?'0 = Off, 1 = On':domain(p)
     return '<tr><td><code>'+esc(p.id)+'</code></td><td>'+esc(p.label)+'</td><td>'+esc(note)+'</td></tr>'
   }).join('')
   return '<div data-ids="'+id+'"><h3>'+esc(title)+'</h3><div class="scroll-table"><table><thead><tr><th>Property ID</th><th>Inspector</th><th>Values</th></tr></thead><tbody>'+rows+'</tbody></table></div></div>'
 })
 const options=Object.entries(layerTypeNames).map(([id,name])=>'<option value="'+id+'">'+esc(name)+'</option>').join('')
 return '<section class="property-index"><label hidden>Layer type <select>'+options+'</select></label>'+tables.join('')+'</section>'
}

// Scene documents use named targets. The import format above uses numeric indices.
// Keep the two dictionaries separate even when the Inspector labels match.
const effectControls=[
  {id:'enabled',label:'Enabled',kind:'toggle'},
  {id:'scope',label:'Apply to'},
  {id:'order',label:'Effect order',kind:'integer',min:-999,max:999}
]
function documentField(p){
  let range
  if(p.id==='scope')range='"@output", camera ID or 2D layer ID'
  else if(p.id==='source')range='Camera ID'
  else if(p.id==='inCamera')range='"canvas" or camera ID'
  else if(p.kind==='text')range='Text, up to 512 characters'
  else if(p.kind==='toggle')range='true or false'
  else if(p.choices?.length)range=p.choices.map(label=>JSON.stringify(label)).join(', ')
  else range=(p.kind==='integer'?'Integers from ':'')+p.min+' to '+p.max+(p.unit?' '+p.unit.trim():'')
  return [p.id,p.label,range]
}

export function documentProperties(){
 const names={...layerTypeNames,spot:'Spot light',audio:'Audio'}
 const groups=[
  ...controlData.map(({kind,params})=>({
    section:kind==='output'?'output':'layers',kind,label:names[kind],group:'Layers and Scene Output',fields:params.map(documentField)
  })),
  ...fx.map(({id,name,category,params})=>({
    section:'effects',kind:id,label:name,group:'Effects · '+category,fields:effectControls.concat(params).map(documentField)
  }))
 ]
 // A spot light and the Stage spot effect both use the kind "spot".
 const choices=new Map(),index={}
 for(const {section,kind,label,group,fields} of groups){
   const key=section+':'+kind
   if(!label||index[key]||new Set(fields.map(([id])=>id)).size!==fields.length)
     throw Error('Invalid declarative property group '+key)
   index[key]=fields
   if(!choices.has(group))choices.set(group,[])
   choices.get(group).push([key,label])
 }
 const options=[...choices].map(([name,rows])=>
   `<optgroup label="${esc(name)}">${rows.sort((a,b)=>a[1].localeCompare(b[1],'en')).map(([id,label])=>
    `<option value="${esc(id)}"${id==='layers:text'?' selected':''}>${esc(label)}</option>`).join('')}</optgroup>`).join('')
 // Inert page data works over file:// as well as HTTP. Avoid a closing script tag in a control label.
 const data=JSON.stringify(index).replaceAll('<','\\u003c')
 return `<section class="doc-fields" aria-label="Declarative properties" hidden>
   <script type="application/json" data-fields>${data}</script>
   <div class="field-tools">
    <label>Layer or effect<select>${options}</select></label>
    <label>Find a property<span class="query">${icon('search',16)}<input type="search" placeholder="Name or ID" autocomplete="off" spellcheck="false"></span></label>
   </div>
   <div class="field-summary"><code></code><span role="status"></span></div>
   <table><thead><tr><th scope="col">Property ID</th><th scope="col">Inspector</th><th scope="col">Values</th></tr></thead><tbody id="field-results"></tbody></table>
   <button type="button" aria-controls="field-results" data-more hidden></button>
   <p hidden>No matching properties. <button type="button" class="reset-filter">Clear search</button></p>
 </section>
 <noscript><p>To use the local lookup, enable JavaScript. You can also <a href="#read-the-live-schema">request the property list through MCP</a>.</p></noscript>`
}

// Orbit is the same clean source for every preset. Times in the table are
// relative to the preset's first key, 18 ticks after this sample starts.
const motions=data('motion')
export function motionGroup(group,register){
 const entries=motions.filter(m=>m.group===group)
 if(!entries.length)throw Error('Empty motion group '+group)
 return '<div class="inventory motions">'+entries.map(m=>{
    const id='move-'+m.id, url='gallery/motion-'+m.id+'.mp4'
    const fields=m.tracks.map(t=>t.label).join(' and ')
    register(id,m.name,m.about+' '+fields,[m.name+' preset',m.name+' motion'],'Motion / '+group)
    const times=[...new Set(m.tracks.flatMap(t=>t.points.map(p=>p[0])))].sort((a,b)=>a-b)
    const table=times.map(t=>{
       const values=m.tracks.map(track=>{
          const pt=track.points.find(k=>k[0]===t)
          return '<td>'+(pt?esc(pt[1]):'<span aria-label="No key">—</span>')+'</td>'
       }).join('')
       return `<tr><td><button type="button" class="seek-key" aria-label="See tick ${t} of ${esc(m.name)}" data-tick="${t}" aria-pressed="false">${icon('diamond',13)} ${t}</button></td>${values}</tr>`
    }).join('')
    return `<details id="${id}"><summary><strong>${esc(m.name)}</strong><small>${m.ticks} ticks · ${+(m.ticks/60).toFixed(2)} s</small>${icon('chevron-down',16)}</summary>
    <div><p>${esc(m.about)}</p>
    <video preload="none" controls muted playsinline width="640" height="360" poster="gallery/${group==='Text'?'words':'orbit'}.png" data-movie="${url}" aria-label="${group==='Text'?'Into the light':'Orbit'} with ${esc(m.name)}. Silent clip.${m.id==='flash'?' Contains two flashes.':''}"></video>
    <div class="scroll-table"><table><thead><tr><th>Tick</th>${m.tracks.map(t=>'<th>'+esc(t.label)+'</th>').join('')}</tr></thead><tbody>${table}</tbody></table></div>
    <div class="move-links"><a href="${url}">Open video ${icon('arrow-up-right',13)}</a>${ref(id,m.name)}</div>
    </div></details>`
 }).join('')+'</div>'
}
