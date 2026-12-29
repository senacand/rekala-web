// Run the same static checks whether building locally or on a web host.
import './build.mjs'
import {pages, aliases} from './book.mjs'
import './guide-search.js'
import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'

const load = file => fs.readFileSync(path.join('dist',file),'utf8')
const anchors = new Map(), refs = new Set(), problems = []
// Check public copy, including search snippets, without changing file paths or old anchors.
const shortName=/(?<!\bRekala[ -])(?<!\bVisual )(?<!\bAndroid )(?<!\bapp\.rekala\.)\bStudio\b|\bRekala Rekala Studio\b/
const chapters = pages.map(p=>p.id+'.html')
const check = (ok,msg) => {if(!ok) problems.push(msg)}
assert.equal(new Set(chapters).size,chapters.length,'Duplicate chapter in book.mjs')
assert.deepEqual(fs.readdirSync('content').filter(x=>x.endsWith('.md')).sort(),pages.map(p=>p.id+'.md').sort())
for (const file of chapters) {
  const html=load(file)
  const source=fs.readFileSync(path.join('content',file.replace(/\.html$/,'.md')),'utf8')
  const prompts=(source.match(/^(?:~{3,}|`{3,})prompt\s*$/gm)||[]).length
  const inlinePrompts=(source.match(/`prompt:/g)||[]).length
  check((html.match(/class="example-prompt"/g)||[]).length===prompts,'Missing example prompt block in '+file)
  check((html.match(/class="prompt-line"/g)||[]).length===inlinePrompts,'Missing inline prompt in '+file)
  check((html.match(/data-copy="prompt"/g)||[]).length===prompts+inlinePrompts,'Missing copy control for a prompt in '+file)
  if(inlinePrompts)check(html.includes('>Example prompt</th>'),'Label the prompt column in '+file)
  const visible=html.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')
  check(!shortName.test(visible),'Use the full Rekala Studio name in '+file)
  const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
  check(new Set(ids).size===ids.length,'Duplicate IDs in '+file)
  anchors.set(file,new Set(ids))
  check((html.match(/<h1[\s>]/g)||[]).length===1,'Expected one title in '+file)
  check(!/\b(?:undefined|NaN)\b/.test(html.replace(/<pre[\s\S]*?<\/pre>/g,'')),'Unresolved value in '+file)
  check(!/Guide Home|Rekala Studio [Uu]ser [Gg]uide|Rekala Studio Guide/.test(html),'Old navigation in '+file)
  check(!/\b(?:Rekala Studio|Creator SDK|Version|Rekala-Studio-Creator-)\s*v?\d+\.\d+\.\d+\b/i.test(html),'Product version in '+file)
  check(html.includes('aria-current="page"'),'No current page in '+file)
  check(!/::[a-z]+\||<p>~~~|<p>#{1,3} |<p>::\w+|>\[.+?\]\([^\s<>]+\)/.test(html),'Unexpanded markup in '+file)
  check(!/[A-Z]:[\\/]Users[\\/]|[A-Z]:[\\/]Projects[\\/]|file:\/\/\/|https?:\/\/localhost/i.test(html),'Local file path in '+file)
  check(!/<img(?![^>]*\salt=)/.test(html),'Missing alt in '+file)
  for(const m of html.matchAll(/\s(?:href|src|poster|data-section-url)="([^"]+)"/g)){
    if(m[1].startsWith('https://')) {new URL(m[1]);continue}
    refs.add(file+' '+m[1])
  }
}
const search=JSON.parse(load('search-index.js').trim().replace(/^window.docsIndex=/,'').replace(/;$/,''))
check(search.length===new Set(search.map(x=>x.href)).size,'Duplicate search results')
for(const item of search){
  check(!shortName.test([item.title,item.page,item.section,item.body].join(' ')),'Use the full Rekala Studio name in search for '+item.href)
  check(item.title && item.page && item.section,'Incomplete search result '+item.href)
  refs.add('search-index.js '+item.href)
}
for(const file of chapters.slice(1))check(search.some(x=>x.href===file),'Unindexed chapter '+file)
for(const ref of refs){
  const pivot=ref.indexOf(' ')
  const source=ref.slice(0,pivot),link=ref.slice(pivot+1)
  const [page,fragment]=decodeURIComponent(link).split('#')
  const dest=page||source
  check(/^[\w./-]+$/.test(dest) && !/^\//.test(dest) && !dest.includes('..'),'Unsafe link '+ref)
  check(fs.statSync(path.join('dist',dest),{throwIfNoEntry:false})?.isFile(),'Missing file '+ref)
  if(fragment)check(anchors.get(dest)?.has(fragment),'Missing section '+ref)
}
const sums=load('SHA256SUMS.txt').trim().split('\n')
check(sums.length===fs.readdirSync('static/downloads').length,'Unlisted download')
for(const line of sums){
  const [hash,file]=line.split('  ')
  check(hash===createHash('sha256').update(fs.readFileSync('dist/'+file)).digest('hex'),'Incorrect checksum '+file)
  check(refs.has('downloads.html '+file),'Missing from Downloads '+file)
}
for(const file of ['Pips.py','Cue.rekalascene']){
  check(fs.readFileSync('examples/'+file).equals(fs.readFileSync('dist/downloads/'+file)),'Sample differs from download '+file)
}
for(const key of Object.keys(aliases)){
  check(search.some(r=>r.href.replace('.html','')===key),'Stale search alias for '+key)
}
const {search:find,excerpt}=createDocsSearch(search)
for(const query of ['Rekala Look','Rekala Looks','.rekalalook']){
  assert.equal(excerpt({body:'Use a Rekala Look to change a surface.'},query)[1],'Rekala Look')
  assert.equal(excerpt({body:'Download Newsprint.rekalalook to try it.'},query)[1],'rekalalook')
}
const queries=[
  ['How do I add a title?', 'canvas.html#add-a-title'],
  ['How do I add a keyframe?', 'keyframes.html#slide-a-title-into-place'],
  ['How do I put a video on a 3D screen?', 'screens.html'],
  ['Why is my screen blank?', 'fixes.html#the-picture-is-blank'],
  ['Video has no sound', 'fixes.html#i-can-see-the-video-but-cant-hear-it'],
  ['Turn down music', 'sound.html#lower-the-music-under-a-voice'],
  ['turn off sound in the editor', 'sound.html#set-playback-and-export-levels'],
  ['Rekala Look', 'rekala-look.html'],
  ['.rekalalook', 'rekala-look.html'],
  ['Rekala Looks', 'rekala-look.html'],
  ['What’s a Rekala Look?', 'rekala-look.html'],
  ['How can I make my own Rekala Look?', 'build-look.html'],
  ['shader reference', 'shader.html'],
  ['Unity SDK', 'unity.html#install-the-sdk'],
  ['import VRM','models.html#import-your-own-model'],
  ['How do I move my model?','models.html#move-the-whole-model'],
  ['How do I export my video?', 'export.html'],
  ['export with my song', 'export.html#choose-the-sound'],
  ['make a vertical video', 'short.html'],
  ['Ctrl + I','shortcuts.html#open-save-and-find-things'],
  ['Go to time','timeline.html#navigate-the-timeline'],
  ['font family','canvas.html#choose-a-font'],
  ['multiline','canvas.html#add-a-title'],
  ['fit to content','scenes.html#fit-the-duration-to-the-edit'],
  ['asset folders','projects.html#organize-the-library'],
  ['generate thumbnail','projects.html#preview-an-asset'],
  ['split selection','timeline.html#cut-or-trim-several-layers'],
  ['before the start','timeline.html#move-a-clip-before-zero'],
  ['rotate gizmo','world.html#rotate-an-object'],
  ['show in Explorer','export.html#save-the-whole-video-as-an-mp4'],
  ['audio fade handles','transitions.html#give-the-picture-and-sound-different-fades'],
  ['rule of thirds','views.html#choose-a-canvas-guide'],
  ['list_fonts','mcp-tools.html#tool-list_fonts'],
  ['read_project','mcp-tools.html#tool-read_project'],
  ['compose_project','mcp-tools.html#tool-compose_project'],
  ['first cut from code','project-documents.html'],
  ['read_scene','mcp-tools.html#tool-read_scene'],
  ['propose_scene','mcp-tools.html#tool-propose_scene'],
  ['apply_scene','mcp-tools.html#tool-apply_scene'],
  ['Review scene proposal','review.html#review-a-scene-proposal'],
  ['declarative editing','declarative.html'],
  ['What is declarative editing?', 'declarative.html'],
  ['Why use declarative editing?', 'declarative.html#why-rekala-studio-uses-declarative-editing'],
  ['Does the project need a script?', 'declarative.html#does-the-project-need-a-script'],
  ['declarative editing reference','declarative-reference.html'],
  ['author with JSON','declarative-reference.html'],
  ['declarative editing properties','document-properties.html'],
  ['property lookup','document-properties.html#property-lookup'],
  ['declarative transitions','scene-documents.html#clip-timing-sound-and-transitions'],
  ['property schema','document-properties.html#read-the-live-schema'],
  ['example prompt','review.html#ask-for-the-right-kind-of-preview'],
  ['title fade','document-properties.html#from-a-prompt-to-keyframes'],
  ['Duet','project-documents.html#run-a-project-example-through-mcp'],
  ['Sets','sets.html'],
  ['create set from selection','sets.html'],
  ['loop offset','sets.html'],
  ['3d inspection','mcp-tools.html#inspect-a-3d-scene-or-set'],
  ['review_set','mcp-tools.html#tool-review_set'],
  ['FFmpeg','fixes.html#video-or-audio-will-not-open'],
  ['What is Rekala Studio?','manual.html'],
  ['How do I install Rekala Studio?','installation.html'],
  ['2D vs 3D','views.html'],
  ['What’s the difference between 2D and 3D?','views.html'],
  ['What is a scene?','scenes.html'],
  ['Project vs scene','projects.html#project-scene-or-asset'],
  ['Should I use a scene or a folder?','layers.html#organize-rows-in-folders'],
  ['Set vs Scene','sets.html#set-or-scene'],
  ['What’s the difference between a Scene and a Set?','sets.html#set-or-scene'],
  ['How do layers work?','layers.html'],
  ['How does 3D work?','views.html'],
  ['How to add a 3D object','world.html'],
  ['2D objects','canvas.html'],
  ['Split','timeline.html#cut-out-a-pause'],
  ['Split transition','joins.html#join-split'],
  ['Camera feed','camera-system.html'],
  ['Camera vs camera feed','camera-system.html#camera-or-camera-feed'],
  ['Camera output','camera-controls.html#output-rectangle'],
  ['Frame rate','project-options.html#frame-rates'],
  ['Focus range','camera-controls.html#focus-and-clipping'],
  ['review_scene','mcp-tools.html#tool-review_scene'],
  ['What does the Inspector do?','inspector.html'],
  ['Color picker','inspector.html#choosing-a-color'],
  ['How do I add an effect?','effects.html#choose-what-changes'],
  ['add_effect','mcp-tools.html#tool-add_effect'],
  ['Color grade','catalogue.html#fx-colorGrade'],
  ['Quick color','catalogue.html#fx-grade'],
  ['Effects','catalogue.html'],
  ['FX subject','world-controls.html#color-shadows-and-drawing-order'],
  ['Pop in','motion.html#move-pop'],
  ['3D model','rigs.html'],
  ['Project properties','project-options.html'],
  ['Using a VRM','models.html#import-your-own-model'],
  ['Audio','sound.html'],
  ['Audio fades','sound.html#fade-or-crossfade'],
  ['Animate from soundtrack','sound-keys.html'],
  ['What’s the music guide?','sound.html#keep-the-song-in-time'],
  ['How can I make a title pulse?','beat.html#make-a-logo-pulse'],
  ['How do I move keyframes?','keyframes.html#edit-several-keyframes-together'],
  ['Ctrl+C','shortcuts.html#edit-keyframes'],
  ['Review pins','pins.html'],
  ['Puppet pins','puppet.html'],
  ['Project packages','packages.html'],
  ['Rekala Studio skill','assistant.html#install-the-rekala-studio-skill'],
  ['Install skill','assistant.html#install-the-rekala-studio-skill'],
  ['npx skills','assistant.html#skills-cli'],
  ['Claude Code plugin','assistant.html#claude-code-plugin'],
  ['connect MCP','assistant.html#connect-your-ai-app'],
  ['Do I need AI?','collaboration.html'],
  ['Menu','commands.html']
]
for(const [query,expected] of queries){
  const actual=find(query)[0]?.href
  check(actual===expected,'Search "'+query+'" led to '+actual+' instead of '+expected)
}
const declarative=load('declarative.html')
check(declarative.includes('data-book="manual"') && !declarative.includes('<pre') && !declarative.includes('class="example-prompt"'),'Keep the Manual explanation independent of technical examples')
check(!load('tutorials.html').includes('href="declarative.html"'),'Declarative editing belongs in the Manual')
for(const id of ['declarative-reference','document-properties','scene-documents','project-documents']){
  const doc=pages.find(page=>page.id===id)
  check(doc?.book==='reference' && doc.section==='Declarative editing','Wrong book for '+id)
  check(load('reference.html').includes('href="'+id+'.html"'),'Missing Reference link to '+id)
}
const props=load('document-properties.html')
const fields=JSON.parse(props.match(/<script type="application\/json" data-fields>(.*?)<\/script>/s)[1])
const fieldData=kind=>JSON.parse(fs.readFileSync('data/'+kind+'.json','utf8'))
for(const group of [...fieldData('controls'),...fieldData('effects')]){
 const slot=group.kind==='output'?'output:output':group.kind?'layers:'+group.kind:'effects:'+group.id
 const rows=fields[slot]
 const ids=rows.map(([id])=>id)
 check(group.params.every(p=>ids.includes(p.id)),'Missing property in '+slot)
 check(new Set(ids).size===rows.length&&rows.every(row=>row.every(Boolean)),'Bad property table for '+slot)
 if(!group.kind)check(['scope','order','enabled'].every(id=>ids.includes(id)),'Missing effect control for '+slot)
}
check(fields['layers:feed'].find(([id])=>id==='source')[2]==='Camera ID','Feeds use named references in MCP')
check(props.includes('class="fade-demo"') && props.includes('data-end>60</mark>'),'Missing interactive opacity example')
const setup=load('assistant.html').split('<article>')[1] || load('assistant.html')
const steps=setup.match(/<nav class="assistant-setup"[^>]*>([\s\S]*?)<\/nav>/)?.[1] || ''
check(steps.includes('href="#connect-your-ai-app"') && steps.includes('href="#install-the-rekala-studio-skill"') && !steps.includes('download'),'Both setup cards should lead to instructions on this page')
const archive='href="downloads/rekala-studio-skill.zip"'
check(setup.split(archive).length===2 && setup.indexOf(archive)>setup.indexOf('id="manual-installation"') && setup.indexOf(archive)<setup.indexOf('id="check-the-connection-before-editing"'),'Offer the skill ZIP only under Manual installation')
check(setup.indexOf('id="install-the-rekala-studio-skill"')<setup.indexOf('id="check-the-connection-before-editing"'),'Install the skill before the first test')
check(anchors.get('assistant.html').has('give-the-assistant-the-studio-skill'),'Preserve existing links to skill installation')
const home=load('index.html')
check(/<h1\b[^>]*>Rekala Studio Documentation<\/h1>/.test(home),'The front page should introduce the product')
for(const section of ['manual','views','reference','tutorials','downloads']){
  check(home.includes('href="'+section+'.html"'),'Missing entry on homepage for '+section)
}
const checkMedia = name => check(fs.statSync('dist/gallery/'+name,{throwIfNoEntry:false})?.size>100,'Empty or missing preview '+name)
const inventory = name=>JSON.parse(fs.readFileSync('data/'+name+'.json','utf8'))
let keyStops=0
for(const [list,chapter,prefix,total] of [
  ['effects','catalogue','fx-',141],['cuts','joins','join-',70],['packs','packs','item-',74],
  ['motion','motion','move-',32],['actions','mcp-tools','tool-',109]
]){
  const rows=inventory(list), file=chapter+'.html'
  assert.equal(rows.length,total,'Check the '+list+' inventory against the editor')
  for(const row of rows){
    const id=prefix+(list==='actions'?row.name:row.id)
    check(anchors.get(file).has(id),'Missing entry '+file+'#'+id)
    check(search.some(it=>it.href===file+'#'+id),'No search result for '+id)
    if(list==='effects'||list==='cuts')checkMedia(id+'.png')
    if(list==='cuts')checkMedia(id+'.mp4')
    if(list==='motion'){
      checkMedia('motion-'+row.id+'.mp4')
      keyStops+=new Set(row.tracks.flatMap(track=>track.points.map(([tick])=>tick))).size
    }
  }
}
check((load('motion.html').match(/class="seek-key"/g)||[]).length===keyStops,'Motion preset preview key mismatch')
for (let i=0;i<8;i++)checkMedia('layers-'+i+'.png')
checkMedia('original.png')
const orbit=JSON.parse(load('downloads/Orbit.rekalascene')).scenes[0]
assert.equal(orbit.duration,180)
check(orbit.layers.some(l=>l.kind==='text'&&l.text.toLowerCase()==='orbit'),'Orbit needs an editable title')
console.log('Checked 5 reference collections, '+keyStops+' motion keys and 8 layer combinations.')
// Keep the instructions in sync with the actual files that readers open.
const scene=JSON.parse(load('downloads/Daybreak.rekalascene')).scenes[0]
const title=scene.layers.find(l=>l.name==='Headline')
const ball=scene.layers.find(l=>l.name==='Bouncing ball')
assert.equal(scene.name,'At sunrise')
assert.equal(scene.duration,360)
assert.equal(title.folder,'Title')
assert.equal(title.text,'Daybreak')
assert.equal(ball.keys.y.find(([t])=>t===180)[1],3.33)
const cue=JSON.parse(load('downloads/Cue.rekalascene')).scenes[0]
assert.equal(cue.duration,120)
assert.deepEqual(cue.layers[0].keys.visible,[[0,1],[60,0],[72,1]])
const printed=load('downloads/Newsprint.rekalalook')
assert.equal(printed,fs.readFileSync('examples/Newsprint.rekalalook','utf8'))
const parseHeader=s=>JSON.parse(s.split(/\r?\n/)[0].replace(/^\/\/ rekala: /,''))
assert.equal(parseHeader(printed).kind,'effect')
assert.deepEqual(parseHeader(printed).parameters.map(p=>p.id),['mix','frequency','angle'])
const variant=parseHeader(load('downloads/BigDots.rekalalook'))
assert.equal(variant.parameters.find(p=>p.id==='frequency').default,18)
assert.equal(variant.parameters.find(p=>p.id==='paper').default,1)
check(load('media.html').includes('href="media/daybreak.mp4" download'),'Missing video download')
check(load('start.html').includes('data-targets') && load('looks.html').includes('data-targets'),'Missing example comparisons')
console.log('Checked '+queries.length+' search journeys and the Daybreak, Cue and Newsprint files.')
if (problems.length) throw Error(problems.join('\n'))
console.log(`Verified ${refs.size} references, ${search.length} search results and ${sums.length} downloads.`)
