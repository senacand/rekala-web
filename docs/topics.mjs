import {books, lookup, release} from './book.mjs'
import {icon, esc} from './figures.mjs'

const link=(id,label,arrow='')=>{
 const p=lookup[id.split('#')[0]]
 if(!p)throw Error('Unknown topic '+id)
 return `<a href="${id.replace(/^([^#]+)/,'$1.html')}">${esc(label||p.title)}${arrow?icon(arrow,16):''}</a>`
}
// A short route to both parts of setup, even on a phone or an offline copy.
export function assistantSetup() {
  return `<nav class="assistant-setup" aria-label="Assistant setup">
    <a href="#connect-your-ai-app">
      ${icon('plug',21)}
      <strong>Connect MCP</strong>
      <span>Your assistant can see and edit the open project.</span>
      <b>Connection steps ${icon('arrow-down',15)}</b>
    </a>
    <i aria-hidden="true">${icon('plus',19)}</i>
    <div>
      ${icon('book-open',21)}
      <strong><a href="#install-the-rekala-studio-skill">Install the Rekala Studio skill</a></strong>
      <span>Your assistant learns how to plan, edit and review a video.</span>
      <a href="downloads/rekala-studio-skill.zip" download>Download the skill ${icon('download',15)}</a>
    </div>
  </nav>`
}
const screens=[
  ['world','box','3D scene','In this example, the cyan camera points at the steps and the ball.','The camera is on the left. A small monitor shows the shot from that camera.'],
  ['canvas','scan','2D canvas','The title sits above the camera’s view of the steps. The handles show which layer is selected.','The title has a selection box. The sun is behind the steps and the letters sit over the shot.'],
  ['preview','monitor-play','Preview','Check the finished frame without selection boxes or handles.','The same shot with a clean title and no handles.']
]
export function views(mode='page'){
 const full=mode!=='cover'
 return `<figure class="view-demo ${full?'full-views':'cover-views'}" data-switch>
  <div class="demo-frame">
    <fieldset class="view-tabs"><legend class="sr">Example scene at three seconds. Choose a view.</legend>
    ${screens.map(([id,glyph,label],i)=>`<label><input name="view" type="radio" value="${id}"${i===1?' checked':''}><span>${icon(glyph,16)} ${label}</span></label>`).join('')}
    <span class="sample-time" aria-label="3 seconds">00:03:00</span></fieldset>
    <div class="view-window">${screens.map(([id,,label,note,description],i)=>`<button class="enlarge screen-${id}" type="button" data-panel="${id}" data-caption="${esc(note)}" aria-label="See the complete ${label} workspace"${i===1?'':' hidden'}>
    <img src="media/view-${id}.png" width="1536" height="960" alt="${esc(description)}"${i!==1?' loading="lazy"':' fetchpriority="high"'}>
    <span>${icon('maximize-2',16)}</span></button>`).join('')}</div>
  </div><figcaption aria-live="polite">${screens[1][3]}</figcaption></figure>`
}
const shelves=[
 ['panels-top-left','Editor basics','manual','installation','workspace','projects','views'],
 ['clapperboard','Scenes and editing','scenes','timing','timeline','layers','inspector'],
 ['layers','2D and animation','stack','canvas','animation','motion','video'],
 ['box','3D and cameras','space','sets','camera-system','lighting','rigs','placements'],
 ['sparkles','Effects and sound','effects','rekala-look','transitions','sound','sound-keys'],
 ['monitor-play','Output and integration','playback','export','pins','extensions','collaboration']
]
const collection=(heading,target,label)=>`<div class="home-section"><h2>${heading}</h2>${link(target,label,'arrow-right')}</div>`
const rail=(items)=>`<div class="see-also">${items.map(([id,label])=>link(id,label,'arrow-up-right')).join('')}</div>`
const reading=[
 ['manual','book-open','Manual','Understand the editor and how the parts of a scene fit together.'],
 ['reference','library','Reference','Look up a setting, compare effects or check a file format.'],
 ['tutorials','graduation-cap','Tutorials','Work through an edit with sample files or your own footage.']
]
export function homeStart(){
 return `<div class="welcome"><div class="howdy"><div class="platform"><i></i>Windows <span>·</span> Version ${release}</div>`
}
export function homeEnd(){
 return `<div class="start-links">${link('manual','Introduction','arrow-right')}${link('views','2D and 3D explained','arrow-up-right')}</div></div>
 ${views('cover')}</div>
 <nav class="shelves" aria-label="Documentation sections">${reading.map(([id,symbol,name,copy])=>`<a href="${id}.html">${icon(symbol,23)}<div><strong>${name} ${icon('arrow-up-right',16)}</strong><span>${copy}</span></div></a>`).join('')}</nav>
 <section>${collection('Browse by topic','manual','Full manual')}
 <div class="subjects">${shelves.map(([glyph,title,...items])=>`<div><h3>${icon(glyph,19)}${esc(title)}</h3>${items.map(id=>link(id)).join('')}</div>`).join('')}</div></section>
 <section>${collection('Reference','reference','All references')}
 <div class="ref-strips">${[
   ['catalogue','Effect library','fx-halftone','fx-neon','fx-pack_peephole'],
   ['joins','Transition library','join-heart','join-tiles','join-film']
 ].map(([id,name,...frames])=>`<a href="${id}.html"><div>${frames.map(f=>`<img loading="lazy" src="gallery/${f}.png" width="512" height="288" alt="">`).join('')}</div><strong>${name} ${icon('arrow-right',17)}</strong></a>`).join('')}</div>
 ${rail([['commands','Menu commands'],['shortcuts','Keyboard shortcuts'],['motion','Motion presets'],['files','Supported files'],['project-options','Project settings'],['glossary'],['fixes']])}</section>
 <section>${collection('Tutorials','tutorials','All tutorials')}${lessonShelf()}${rail([['downloads','Example files and the Unity Creator SDK'],['assistant','Connect an AI assistant']])}</section>`
}
export function lessonShelf() {
 return `<div class="examples">${[
  ['start','plain','Edit a sample Scene','Change a title and adjust a bounce animation.'],
  ['screens','dusk-radio','Use a 3D screen','Display a nested Scene on a model.'],
  ['build-look','box-printed','Build a Rekala Look','Edit a WGSL shader and add a control for paper brightness.']
 ].map(([id,img,title,subtitle])=>`<a href="${id}.html"><img loading="lazy" src="media/${img}.png" width="512" height="288" alt=""><strong>${title} ${icon('arrow-up-right',16)}</strong><span>${subtitle}</span></a>`).join('')}</div>`
}
export function directory(book,group){
 const row=books.find(b=>b.id===book).sections[Number(group)]
 if(!row)throw Error('Unknown chapter group '+group)
 return `<div class="directory">${row[2].filter(([id])=>id!==book).map(([id,name,detail])=>`<a href="${id}.html"><strong>${esc(name)}</strong><span>${esc(detail)}</span>${icon('arrow-right',16)}</a>`).join('')}</div>`
}
export function links(...ids){
 return `<nav class="cross" aria-label="Related topics">${ids.map(id=>{
   const p=lookup[id];return `<a href="${id}.html"><span>${esc(p.series)}</span>${esc(p.title)} ${icon('arrow-right',16)}</a>`
 }).join('')}</nav>`
}

const areas=[
 ['Library','0,5.5,16.9,56.5','Open Assets for imported files, Scenes for timelines and Sets for reusable 3D environments.'],
 ['Viewer','16.9,5.5,64.3,56.5','Switch between 3D scene and 2D canvas here. Preview hides the editing handles.'],
 ['Inspector','81.2,5.5,18.8,56.5','The Inspector shows controls for the selected layer. In this example, a text layer is selected.'],
 ['Timeline','0,62,100,38','Rows identify layers. A horizontal strip shows when each one appears. The orange playhead marks the current time.']
]
export function tour(){
 return `<figure class="tour" data-switch>
  <fieldset><legend class="sr">Locate a panel in the editor</legend>
  ${areas.map(([name],i)=>`<label><input type="radio" name="area" value="${i}"${i===1?' checked':''}><span>${name}</span></label>`).join('')}</fieldset>
  <button class="enlarge" type="button" aria-label="Enlarge the workspace screenshot"><img src="media/view-canvas.png" width="1536" height="960" alt="Example project open in Rekala Studio. The library is on the left, the canvas in the middle, the Inspector on the right and a timeline below.">
  ${areas.map(([,rect,note],i)=>{
    const [x,y,w,h]=rect.split(',')
    return `<i data-panel="${i}" data-caption="${esc(note)}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"${i===1?'':' hidden'}></i>`}).join('')}
  <span>${icon('maximize-2',16)}</span></button>
  <figcaption aria-live="polite">${areas[1][2]}</figcaption></figure>`
}
