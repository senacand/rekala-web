(() => {
'use strict'
const $ = (s,el=document)=>el.querySelector(s)
const $$ = (s,el=document)=>[...el.querySelectorAll(s)]
// Old bookmarks can point to an example that now belongs to another chapter.
function followMovedSection(){
  const dest=location.hash && document.getElementById(location.hash.slice(1))?.dataset.sectionUrl
  if(dest)location.replace(dest)
}
followMovedSection()
window.addEventListener('hashchange',followMovedSection)
const root = document.documentElement
const theme = $('.toggle-theme')
function applyTheme(name){
  root.dataset.theme=name
  theme.setAttribute('aria-label',name==='dark'?'Switch to light theme':'Switch to dark theme')
}
applyTheme(root.dataset.theme)
theme.onclick=()=>{
  applyTheme(root.dataset.theme==='dark'?'light':'dark')
  try{ localStorage.setItem('studio-docs-theme',root.dataset.theme) }catch{}
}
const drawer=$('#drawer')
$('.menu').onclick=()=>drawer.showModal()
for(const a of $$('#drawer a'))a.onclick=()=>drawer.close()
for(const tree of $$('.tree,.mobile-tree')) {
 const groups=$$('details[data-group]',tree),btn=$('.fold',tree)
 function relabel(){
    if(!btn)return
    const text=groups.some(d=>d.open)?'Collapse all sections':'Expand all sections'
    btn.title=text;btn.setAttribute('aria-label',text)
 }
 for(const d of groups){
   const key='docs:folder:'+d.dataset.group
   try{d.open=!!$('a[aria-current]',d)||sessionStorage.getItem(key)!=='closed'}catch{}
   d.ontoggle=()=>{
      try{sessionStorage.setItem(key,d.open?'open':'closed')}catch{}
      relabel()
   }
 }
 if(btn)btn.onclick=()=>{const open=!groups.some(d=>d.open);for(const d of groups)d.open=open}
 relabel()
}
const nav=$('.tree')
if(nav) document.fonts.ready.then(()=>{
 const current=$('a[aria-current]',nav)
 const key='docs:scroll:'+document.body.dataset.book
 try{nav.scrollTop=Number(sessionStorage.getItem(key))||0}catch{}
 if(current){
   const bounds=nav.getBoundingClientRect(),selected=current.getBoundingClientRect()
   if(selected.top<bounds.top+44 || selected.bottom>bounds.bottom-24)
     nav.scrollTop+=selected.top-bounds.top-bounds.height*.35
 }
 nav.addEventListener('scroll',()=>{try{sessionStorage.setItem(key,nav.scrollTop)}catch{}},{passive:true})
})
for(const a of $$('.local-index a'))a.onclick=()=>{a.closest('details').open=false}
const toc=$$('.rail a[href^="#"]:not(.back)').map(a=>[a,document.getElementById(a.hash.slice(1))])
function locate(){
  let active=toc[0]?.[0]
  for(const [a,h] of toc)if(h&&h.getBoundingClientRect().top<=125)active=a
  if(window.scrollY+innerHeight>=document.body.offsetHeight-2)active=toc.at(-1)?.[0]
  for(const [a] of toc){
    if(a===active)a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  }
}
if(toc.length){locate();window.addEventListener('scroll',locate,{passive:true})}
for(const region of $$('.scroll-table')){
  function update(){
    if(region.scrollWidth>region.clientWidth+1){
      region.tabIndex=0
      region.setAttribute('role','region')
      region.setAttribute('aria-label',$$('th',region).map(x=>x.textContent).join(' and '))
    }else{
      region.removeAttribute('tabindex')
      region.removeAttribute('role')
      region.removeAttribute('aria-label')
    }
  }
  new ResizeObserver(update).observe(region)
}

const finder=$('.finder'), q=$('#q'), results=$('#results'), status=$('.result-status')
const list=window.docsIndex||[]
let finderIndex
const starters=['manual','views','catalogue','camera-controls','shortcuts','tutorials','downloads']
let active=0
function choose(i,scroll=true){
  const rows=Array.from(results.children)
  if(!rows.length||rows[0].tagName!=='A')return
  active=(i+rows.length)%rows.length
  rows.forEach((el,j)=>el.setAttribute('aria-selected',String(active===j)))
  q.setAttribute('aria-activedescendant',rows[active].id)
  if(scroll) rows[active].scrollIntoView({block:'nearest'})
}
function search(){
  results.replaceChildren()
  q.removeAttribute('aria-activedescendant')
  const query=q.value.trim()
  let hits
  if(query) {
    finderIndex??=createDocsSearch(list)
    const matches=finderIndex.search(query)
    hits=matches.slice(0,20)
    status.textContent=matches.length>20?'Top 20 matches':hits.length+' '+(hits.length===1?'match':'matches')
  } else {
    hits=starters.map(page=>list.find(x=>x.href===page+'.html')).filter(Boolean)
    status.textContent='Useful places to start'
  }
  for(const [i,x] of hits.entries()){
    const row=document.createElement('a')
    row.href=x.href; row.id='match-'+i; row.tabIndex=-1
    row.setAttribute('role','option')
    const label=document.createElement('small'), title=document.createElement('strong')
    label.textContent=x.section+(x.href.includes('#')?'  /  '+x.page:'')
    title.textContent=x.title
    row.append(label,title)
    if(query&&x.body){
      const [before,found,after]=finderIndex.excerpt(x,query)
      const excerpt=document.createElement('span')
      excerpt.append(before)
      if(found){
        const mark=document.createElement('mark')
        mark.textContent=found
        excerpt.append(mark,after)
      }
      row.append(excerpt)
    }
    row.addEventListener('pointermove',()=>{if(active!==i)choose(i,false)})
    row.onclick=()=>{finder.close();if(location.pathname===row.pathname&&row.hash)requestAnimationFrame(()=>window.revealTopic?.(row.hash))}
    results.append(row)
  }
  if(!hits.length){
    const msg=document.createElement('p')
    msg.textContent='Try a shorter search, like “trim”, “audio” or “shader”.'
    results.append(msg)
  }
  results.scrollTop=0
  choose(0,false)
}
function find(){
  if(drawer.open)drawer.close()
  if(!finder.open)finder.showModal()
  q.value='';search();q.focus()
}
$('.search').onclick=find
q.oninput=search
q.onkeydown=e=>{
  if(e.key==='Escape'){
    e.preventDefault();finder.close()
  } else if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    e.preventDefault();choose(active+(e.key==='ArrowDown'?1:-1))
  } else if(e.key==='Enter'){
    e.preventDefault();$('#results a[aria-selected=true]')?.click()
  }
}
document.addEventListener('keydown',e=>{
  if($('dialog[open]'))return
  if(((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')||(e.key==='/'&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.target.matches('input,textarea,[contenteditable]'))){
    e.preventDefault();find()
  }
})
// In extracted documentation the samples are already on disk. Chromium opens a
// local video or Python file in the current tab even with a download link.
if(location.protocol==='file:'){
  const box=$('.local-file'), path=$('.local-path',box), info=$('[role=status]',box)
  const openSteps={
    rekalascene:'In Rekala Studio, choose File → Import scenes. Paste this path into File name and click Open.',
    mp4:'In Rekala Studio, choose Assets → Import. Paste this path into File name and click Open.',
    rekalalook:'In Rekala Studio, choose Scripts → Import. Paste this path into File name and click Open.',
    py:'In Rekala Studio, choose Scripts → Import. Paste this path into File name and click Open. Read the code before you enable it.',
    zip:'Paste this path into the address bar in File Explorer. Press Enter and choose Extract All. Keep the extracted files together.',
    unitypackage:'In the Unity Editor, choose Assets → Import Package → Custom Package. Paste this path into File name and click Open.'
  }
  for(const link of $$('a[download]')){
    const file=new URL(link.href)
    if(file.protocol!=='file:')continue
    const filename=decodeURIComponent(file.pathname.split('/').pop())
    const steps=openSteps[filename.split('.').pop().toLowerCase()]
    if(!steps)continue
    link.setAttribute('aria-haspopup','dialog')
    link.setAttribute('aria-label','Find '+filename+' in the documentation')
    link.title='Show the file path'
    const label=$('strong',link)
    if(label)label.textContent=label.textContent.replace(/^Download /,'Find ')
    else if(link.closest('.assistant-setup')) {
      // Preserve the icon. In the offline docs the archive is already on disk.
      const text=[...link.childNodes].find(node=>node.nodeType===Node.TEXT_NODE && node.textContent.trim())
      if(text) text.textContent='Find the skill ZIP '
      link.setAttribute('aria-label','Find the skill ZIP in the Rekala Studio documentation')
    }
    else if(!link.children.length)link.textContent=link.textContent.replace(/^download /i,'use ')
    link.addEventListener('click',e=>{
      if(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return
      e.preventDefault()
      const raw=decodeURIComponent(file.pathname)
      const local=file.host?'//'+file.host+raw:raw.replace(/^\/(?=[a-z]:\/)/i,'')
      path.textContent=/^(?:[a-z]:|\/\/)/i.test(local)?local.replaceAll('/','\\'):local
      $('#local-name',box).textContent=filename
      $('#local-steps',box).textContent=steps
      info.textContent=''
      box.showModal()
    })
  }
  $('.primary',box).onclick=async()=>{
    try{
      await navigator.clipboard.writeText(path.textContent)
      info.textContent='Path copied'
    }catch{
      const r=document.createRange()
      r.selectNodeContents(path)
      path.focus()
      getSelection().removeAllRanges()
      getSelection().addRange(r)
      info.textContent='Press Ctrl+C'
    }
  }
}
for (const btn of $$('button[data-copy]')){
  const source=$('[data-copy-text]',btn.closest('[data-copy-block]'))
  const label=$('span',btn), initial=label.textContent
  let timer
  btn.onclick=async ()=>{
    let message='Copied'
    try{await navigator.clipboard.writeText(source.textContent)}
    catch{
      // When the browser blocks clipboard access, leave just the message selected.
      const sel=getSelection(), r=document.createRange()
      r.selectNodeContents(source);sel.removeAllRanges();sel.addRange(r)
      message=/Mac|iPhone|iPad/.test(navigator.platform)?'Press ⌘C':'Press Ctrl+C'
    }
    clearTimeout(timer)
    label.textContent=message
    btn.dataset.feedback=message
    timer=setTimeout(()=>{label.textContent=initial; delete btn.dataset.feedback},2000)
  }
}
const lightbox=$('.lightbox'), lightImg=$('img',lightbox), imageScroll=$('.lightbox-inner')
for(const opener of $$('.enlarge')){
  opener.onclick=()=>{
    const img=$('img',opener)
    lightImg.src=img.src;lightImg.alt=img.alt; imageScroll.classList.remove('natural')
    lightbox.showModal()
  }
}
lightImg.onclick=()=>imageScroll.classList.toggle('natural')
for(const dialog of $$('dialog'))dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
for(const slider of $$('.wipe input')){
  const redraw=()=>{
    slider.parentElement.style.setProperty('--wipe',slider.value+'%')
    slider.setAttribute('aria-valuetext',slider.value+'% '+$('.left-tag',slider.parentElement).textContent.toLowerCase())
  }
  slider.oninput=redraw;redraw()
}
for(const demo of $$('[data-targets]')){
  const frames=$$('img',demo), caption=$('figcaption',demo)
  const show=()=>{
    const selected=Number($('input:checked',demo).value)
    frames.forEach((frame,i)=>{frame.hidden=i!==selected})
    caption.textContent=frames[selected].dataset.note
  }
  demo.addEventListener('change',show)
  show()
}
for(const player of $$('[data-player]')){
  const v=$('video',player), btn=$('.play',player), slider=$('input',player), time=$('.timer',player)
  const motion=false
  const lastTick=Number(slider.max)
  let ticking=false,restart=false
  function pad(n){return String(n).padStart(2,'0')}
  function setTime(t){
    const ticks=Math.max(0,Math.min(lastTick,Math.round(t*60)))
    time.textContent='00:'+pad(Math.floor(ticks/60))+':'+pad(ticks%60)
    slider.value=ticks;slider.style.setProperty('--now',ticks/lastTick*100+'%')
    slider.setAttribute('aria-valuetext',Math.floor(ticks/60)+' seconds '+ticks%60+' ticks')
  }
  function loop(){
    setTime(v.currentTime)
    if(!v.paused)requestAnimationFrame(loop)
    else ticking=false
  }
  function state(){
    btn.classList.toggle('playing',!v.paused)
    btn.setAttribute('aria-label',v.paused?'Play example':'Pause example')
    if(!v.paused&&!ticking){ticking=true;requestAnimationFrame(loop)}
  }
  function failed(){
    if(!v.error)return
    $('img',player).hidden=false; v.hidden=true; btn.hidden=true;slider.disabled=true
    time.textContent='Preview still';$('.play-area',player).hidden=true
  }
  const play=()=>v.play().catch(failed)
  btn.onclick=$('.play-area',player).onclick=()=>{if(v.paused)play();else v.pause()}
  v.addEventListener('play',state);v.addEventListener('pause',state);v.addEventListener('error',failed)
  if(v.error)failed()
  slider.onpointerdown=()=>v.pause()
  slider.oninput=()=>{v.pause();v.currentTime=slider.valueAsNumber/60;setTime(v.currentTime)}
  if('IntersectionObserver' in window){
    restart=motion
    new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting){if(!v.paused)restart=true;v.pause()}
      else if(restart){restart=false;play()}
    },{threshold:.15}).observe(player)
  }
}
})()
