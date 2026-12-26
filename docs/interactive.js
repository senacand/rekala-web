(()=>{
'use strict'
const $=(s,el=document)=>el.querySelector(s)
const $$=(s,el=document)=>[...el.querySelectorAll(s)]
for(const f of $$('.fade-demo')){
  const scrub=$('[type=range]',f),play=$('button.square',f)
  const title=$('.fade-display b',f),end=$('[data-end]',f)
  const limit=Number(scrub.max)
  let animation=0, playFromStart=true
  function draw(tick){
    const opacity=Math.min(1,tick/Number(end.textContent))
    const percent=Math.round(100*opacity)+'%'
    scrub.value=tick
    scrub.setAttribute('aria-valuetext','Tick '+tick+', opacity '+percent)
    f.style.setProperty('--cursor',100*tick/limit+'%')
    title.style.opacity=opacity
    $('[data-opacity]',f).textContent=percent
    $('[data-at]',f).textContent='Tick '+tick
  }
  function duration(){
    const tick=Number($('[type=radio]:checked',f).value)
    playFromStart=!animation
    end.textContent=tick
    f.style.setProperty('--end',100*tick/limit+'%')
    draw(scrub.valueAsNumber)
  }
  function pause(){
    cancelAnimationFrame(animation)
    animation=0
    play.setAttribute('aria-label','Play fade')
    play.classList.remove('playing')
  }
  play.onclick=()=>{
    if(animation){pause();return}
    if(playFromStart||scrub.valueAsNumber===limit)draw(0)
    playFromStart=false
    const start=performance.now()-scrub.valueAsNumber*1000/60
    play.classList.add('playing')
    play.setAttribute('aria-label','Pause fade')
    function step(now){
      const t=Math.min(limit,Math.max(0,Math.floor((now-start)*60/1000)))
      draw(t)
      if(t===limit)pause()
      else animation=requestAnimationFrame(step)
    }
    animation=requestAnimationFrame(step)
  }
  for(const radio of $$('[type=radio]',f))radio.onchange=duration
  scrub.oninput=()=>{pause();playFromStart=false;draw(scrub.valueAsNumber)}
  scrub.onpointerdown=pause
  duration()
  for(const part of $$('[hidden]',f))part.hidden=false
}
// Two seconds of illustrative RMS levels. As in SoundEnvelope, measure
// non-overlapping windows centered on each key, keeping both endpoints.
for (const f of $$('.sound-sample')){
  const range=$('input',f)
  const hits=[[10,1,4],[23,.4,1.2],[40,.82,4.8],[70,1,3.2],[81,.52,1.1],[100,.76,5]]
  const rms=Array.from({length:120},(_,t)=>.018+hits.reduce((sum,[center,h,w])=>
    sum+h*Math.exp(-((t-center)**2)/(2*(center>t?w/2:w)**2)),0))
  const pos=t=>+(6+628*t/119).toFixed(2)
  $('[data-levels]',f).setAttribute('d',rms.map((y,t)=>{
    const n=Math.max(1,Math.round(y*34))
    return 'M'+pos(t)+' '+(37-n)+'v'+2*n
  }).join(' '))
  const update=()=>{
    const gap=range.valueAsNumber, samples=[]
    let first=0
    for (let t=0;;){
      const next=Math.min(119,t+gap)
      const end=t===119?120:Math.floor((t+next)/2)+1
      const power=rms.slice(first,end).reduce((a,v)=>a+v*v,0)
      samples.push([t,Math.sqrt(power/(end-first))])
      if(t===119)break
      first=end
      t=next
    }
    const peak=Math.max(...samples.map(([,v])=>v),.0005)
    const curve=samples.map(([t,y])=>[pos(t),+(85-78*y/peak).toFixed(2)])
    const half=gap===1?2:4
    $('[data-line]',f).setAttribute('d','M'+curve.map(p=>p.join(' ')).join(' L'))
    $('[data-diamonds]',f).setAttribute('d',curve.map(([x,y])=>'M'+x+' '+(y-half)+'l'+half+' '+half+' -'+half+' '+half+' -'+half+' -'+half+'Z').join(' '))
    const text=gap+(gap===1?' tick':' ticks')
    $('output',f).textContent=text
    range.setAttribute('aria-valuetext',text)
    $('figcaption',f).textContent=samples.length+' keys in two seconds. '+(gap<=3?'The short peaks have several keys of their own.':gap<=7?'The small peaks each add a quick change of scale.':'More of each hit falls into one measurement. The short peaks are harder to distinguish.')
  }
  range.oninput=update
  update()
  f.hidden=false
}
for(const lookup of $$('.doc-fields')){
 const data=JSON.parse($('[data-fields]',lookup).textContent)
 const select=$('select',lookup),query=$('input',lookup),table=$('table',lookup)
 const summary=$('[role=status]',lookup),kind=$('.field-summary code',lookup)
 const empty=$('p',lookup),more=$('[data-more]',lookup),limit=7
 let expanded=false
 function render(){
   const [section,type]=select.value.split(':')
   const list=data[select.value]
   kind.textContent=section==='output'?'output':section+' · kind: "'+type+'"'
   const terms=query.value.toLowerCase().trim().split(/\s+/)
   const matches=list.filter(([id,name])=>{
     const s=(id+' '+name).toLowerCase()
     return terms.every(word=>s.includes(word))
   })
   const shown=expanded?matches:matches.slice(0,limit)
   summary.textContent=matches.length+(matches.length===1?' property':' properties')
   table.hidden=matches.length===0
   empty.hidden=!table.hidden
   more.hidden=matches.length<=limit
   more.setAttribute('aria-expanded',String(expanded))
   more.textContent=expanded?'Show fewer':'Show all '+matches.length+' properties'
   $('tbody',lookup).replaceChildren(...shown.map(([id,label,values])=>{
     const row=document.createElement('tr')
     const heading=document.createElement('th')
     heading.scope='row'
     const code=document.createElement('code')
     code.textContent=id
     heading.append(code)
     row.append(heading)
     row.insertCell().textContent=label
     row.insertCell().textContent=values
     return row
   }))
 }
 function refresh(){expanded=false;render()}
 query.oninput=refresh
 select.onchange=()=>{query.value='';refresh()}
 $('.reset-filter',lookup).onclick=()=>{query.value='';refresh();query.focus()}
 more.onclick=()=>{
   expanded=!expanded
   render()
   if(!expanded)lookup.scrollIntoView({block:'start'})
 }
 render()
 lookup.hidden=false
}
for(const f of $$('.property-index')){
 const field=$('select',f)
 $('label',f).hidden=false
 field.onchange=()=>{
   for(const element of $$('[data-ids]',f))element.hidden=element.dataset.ids!==field.value
 }
 field.onchange()
}
for(const f of $$('[data-switch]')){
  function show(){
    const key=$('input:checked',f).value
    for(const panel of $$('[data-panel]',f)){
      panel.hidden=panel.dataset.panel!==key
      if(!panel.hidden)$('figcaption',f).textContent=panel.dataset.caption
    }
  }
  f.addEventListener('change',show)
  show()
}

for(const f of $$('.layer-sample')){
  const caption=$('figcaption',f),img=$('img',f)
  const descriptions=[
    'Only the scene background remains.',
    'Sky is on, but it belongs to the hidden camera. Only the background remains.',
    'The camera shows the steps and ball against the background.',
    'The camera draws the sky behind the steps. The title is hidden.',
    'Only the title and the scene background remain.',
    'Sky belongs to the hidden camera. The title stays visible above it.',
    'The title sits above the steps and ball. Their camera has no sky.',
    'The title is above the shot. The camera draws the sun behind the steps.'
  ]
  const update=()=>{
    const value=$$('input:checked',f).reduce((sum,c)=>sum+Number(c.value),0)
    img.src='gallery/layers-'+value+'.png'
    caption.textContent=img.alt=descriptions[value]
    f.classList.toggle('camera-off',!(value&2))
  }
  f.addEventListener('change',update);update()
}
const clock=t=>[Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(v=>String(v).padStart(2,'0')).join(':')
for(const f of $$('.time-sample')){
 const input=$('input',f),bars=$$('.band i',f)
 const update=()=>{
   const frame=input.valueAsNumber,local=frame-600
   bars[0].style.left=(local/240*100)+'%'
   bars[1].style.left=((local+60)/360*100)+'%'
   $('output',f).textContent=clock(frame)
   input.setAttribute('aria-valuetext',clock(frame)+' in parent')
   $('figcaption',f).textContent='Clip time '+clock(local)+'    ·    Source scene '+clock(local+60)
 }
 input.oninput=update; update()
}
for(const f of $$('.curve-sample')){
 const pos=$('input[type=range]',f)
 const draw=()=>{
   const tick=pos.valueAsNumber,x=tick/60,curve=$('input:checked',f).value
   const y=curve==='Hold'?Number(tick===60):curve==='Smooth'?x*x*(3-2*x):x
   $('.curve-window i',f).style.left=y*100+'%'
   $('output',f).textContent=clock(tick)
   pos.setAttribute('aria-valuetext',clock(tick))
   $('figcaption',f).textContent='At tick '+tick+', the ball is '+Number((y*100).toFixed(1))+'% of the way across.'
 }
 f.addEventListener('input',draw);draw()
}
for(const f of $$('.size-sample')){
 const draw=()=>{
   const [a,b]=$('[data-ratio]',f).value.split(':').map(Number)
   const lines=Number($('[data-lines]',f).value),scale=Math.min(lines/Math.min(a,b),4096/Math.max(a,b))
   const w=Math.round(a*scale/2)*2,h=Math.round(b*scale/2)*2
   const frame=$('i',f);frame.style.width=w/Math.max(w,h)*100+'%';frame.style.height=h/Math.max(w,h)*100+'%'
   $('figcaption',f).textContent= w+' × '+h+' pixels'+(Math.min(w,h)<lines?' · The longer edge reached 4096 pixels.':'')
 }
 f.onchange=draw;draw()
}
for(const filter of $$('[data-filter]')){
 const query=$('input[type=search]',filter),select=$('select',filter)
 const items=$$('[data-match]',filter),count=$('[data-count]',filter),empty=$('.filter-bar p',filter)
 const update=()=>{
   const terms=query.value.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').trim().split(/\s+/)
   let shown=0
   for(const item of items){
     item.hidden=!!((select.value && item.dataset.groupName!==select.value)||!terms.every(t=>item.dataset.match.includes(t)))
     if(!item.hidden)shown++
     else if(item.matches('details[open]'))item.open=false
   }
   count.textContent=shown+' / '+items.length
   empty.hidden=shown!==0
 }
 filter.resetList=()=>{select.value='';query.value='';update()}
 query.oninput=select.onchange=update
 $('.reset-filter',filter).onclick=()=>{filter.resetList();query.focus()}
 update()
}
for(const item of $$('.entry,.motions details')){
  const btn=$('.show-original',item),movie=$('video',item)
  if(btn){
    const image=$('.effect-preview img',item),file=image.src,alt=image.alt
    btn.onclick=()=>{
      const before=btn.getAttribute('aria-pressed')!=='true'
      btn.setAttribute('aria-pressed',String(before))
      image.src=before?'gallery/original.png':file
      image.alt=before?'Original frame before the effect':alt
      $('span',btn).textContent=before?'Show effect':'Show original'
    }
  }
  if(movie&&item.closest('.motions')){
    const keys=$$('.seek-key',item)
    const update=()=>{
       const tick=Math.floor(movie.currentTime*60+.0001)-18
       for(const key of keys)key.setAttribute('aria-pressed',String(movie.paused&&Number(key.dataset.tick)===tick))
    }
    for(const key of keys)key.onclick=()=>{
       movie.pause()
       movie.currentTime=(18+Number(key.dataset.tick)+.25)/60
       update()
       if(movie.getBoundingClientRect().bottom<100)movie.scrollIntoView({block:'center'})
    }
    for(const evt of ['seeked','play','pause'])movie.addEventListener(evt,update)
  }
  item.addEventListener('toggle',()=>{
    if(!item.open){movie?.pause();return}
    if(movie&&!movie.getAttribute('src')){
      movie.preload='metadata'
      movie.src=movie.dataset.movie
    }
    const bounds=item.getBoundingClientRect()
    if(bounds.top<75||bounds.bottom>innerHeight-15)item.scrollIntoView({block:'start'})
  })
  movie?.addEventListener('play',()=>{
    for(const other of $$('.join-preview video[src],.motions video[src]'))if(other!==movie)other.pause()
  })
}
function revealTopic(hash){
 if(!hash)return
 const el=document.getElementById(hash.slice(1))
 if(!el || !el.matches('.entry,.inventory details,[data-match]'))return
 if(el.hidden)el.closest('[data-filter]')?.resetList()
 if(el.matches('details'))el.open=true
 requestAnimationFrame(()=>el.scrollIntoView({block:'start'}))
}
window.revealTopic=revealTopic
window.addEventListener('hashchange',()=>revealTopic(location.hash))
document.fonts.ready.then(()=>revealTopic(location.hash))
})()
