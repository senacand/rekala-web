import * as fs from 'node:fs'
import path from 'node:path'
import http from 'node:http'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
import MarkdownIt from 'markdown-it'
import highlighter from 'highlight.js/lib/common'
import powershell from 'highlight.js/lib/languages/powershell'
import wgsl from 'highlight.js/lib/languages/rust'
import { pages, aliases } from './book.mjs'
import { layout } from './components.mjs'
import { icon, esc, kit, targets, compare, midnight, still, preview } from './figures.mjs'
import * as topics from './topics.mjs'
import * as demos from './demos.mjs'
import { pack, fields, mcp, gallery, propertyIds, documentProperties, motionGroup } from './library.mjs'
process.chdir(path.dirname(fileURLToPath(import.meta.url)))
const out = 'dist'
function write(name,data) {
 const file=path.join(out,name)
 if(fs.existsSync(file) && fs.readFileSync(file).equals(Buffer.from(data)))return
 fs.writeFileSync(file,data)
}
const read=(file)=>fs.readFileSync(file,'utf8')
// Rebuilding an article should leave open videos and downloads alone.
const copied=new Map()
function copy(file,output) {
 const dest=path.join(out,output), src=fs.statSync(file)
 const stamp=[src.size,src.mtimeMs,src.ctimeMs].join('/')
 if(copied.get(dest)===stamp && fs.existsSync(dest))return
 const old=fs.statSync(dest,{throwIfNoEntry:false})
 if(old?.size!==src.size || digest(file)!==digest(dest))fs.copyFileSync(file,dest)
 copied.set(dest,stamp)
}
function staticFiles(dir=''){
 const root=path.join('static',dir)
 fs.mkdirSync(path.join(out,dir),{recursive:true})
 for(const item of fs.readdirSync(root,{withFileTypes:true})){
   const dest=path.join(dir,item.name)
   if(item.isDirectory())staticFiles(dest)
   else if(item.isFile())copy(path.join(root,item.name),dest)
   else throw Error('Unexpected link or special file in static/'+dest)
 }
}
const digest=file=>createHash('sha256').update(fs.readFileSync(file)).digest('hex')
const idify = str=>str.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/['’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'')
highlighter.registerLanguage('powershell',powershell)
highlighter.registerLanguage('wgsl',wgsl)
const md = new MarkdownIt({ html:false, linkify:false, typographer:false })
function copyButton(what, compact=false) {
  const label=what==='prompt'?'Copy prompt':'Copy'
  return `<button type="button" class="copy" data-copy="${what}" aria-label="Copy ${what}" title="Copy ${what}">${icon('copy',15)}<span${compact?' class="sr"':''} aria-live="polite">${label}</span></button>`
}
function promptBlock(text){
  if(!text) throw Error('An example prompt needs a message')
  return `<figure class="example-prompt" data-copy-block>
   <figcaption><strong>${icon('message-square-text',17)}Example prompt</strong>${copyButton('prompt')}</figcaption>
   <p data-copy-text>${esc(text)}</p>
  </figure>\n`
}
md.renderer.rules.fence = (tokens,n)=>{
  const t=tokens[n], [lang,example]=t.info.trim().toLowerCase().split(/\s+/)
  if(lang==='prompt')return promptBlock(t.content.trim())
  const terminal = lang==='sh'
  const label = terminal ? 'Terminal' : lang==='json' ? 'JSON' : lang || 'text'
  // A copied command should wait for Enter when pasted into a terminal.
  const text = terminal ? t.content.trimEnd() : t.content
  const code = highlighter.getLanguage(lang)?highlighter.highlight(text,{language:lang,ignoreIllegals:true}).value:esc(text)
  const panel=`<div class="code" data-copy-block${terminal?' data-terminal':''}><div class="code-bar"><span>${esc(label)}</span>${copyButton('code')}</div><pre tabindex="0"><code data-copy-text>${code}</code></pre></div>`
  if(lang==='json' && example==='title-fade')return demos.titleFade(JSON.parse(t.content),panel)
  return panel
}
const plain=token=>token.children.filter(it=>['text','code_inline'].includes(it.type)).map(it=>it.type==='code_inline'?it.content.replace(/^(?:key|prompt):/,''):it.content).join('').trim()
md.renderer.rules.table_open=()=>'<div class="scroll-table"><table>'
md.renderer.rules.table_close=()=>'</table></div>\n'
md.renderer.rules.heading_close=(tokens,n,_,env)=>{
 const level=tokens[n].tag, id=tokens[n-2].attrGet('id')
 return `${level!=='h1'?`<a class="anchor" href="#${id}" aria-label="Link to ${esc(plain(tokens[n-1]))}">${icon('link',15)}</a>`:''}</${level}>\n`
}
md.renderer.rules.blockquote_open=()=>`<blockquote>${icon('lightbulb',19)}<div>`
md.renderer.rules.blockquote_close=()=>'</div></blockquote>\n'
md.renderer.rules.link_open=(tokens,n,options,env,self)=>{
 const t=tokens[n], href=t.attrGet('href')
 if(href.startsWith('downloads/')||/^media\/[\w.-]+\.mp4$/.test(href))t.attrSet('download','')
 if(href.startsWith('https://'))t.attrSet('class','external')
 return self.renderToken(tokens,n,options)
}
md.renderer.rules.code_inline=(tokens,n)=>{
 const x=tokens[n].content
 if(x.startsWith('key:'))return '<kbd>'+esc(x.slice(4))+'</kbd>'
 if(x.startsWith('prompt:')){
   const text=x.slice(7).trim()
   if(!text)throw Error('An inline prompt needs a message')
   return `<span class="prompt-line" data-copy-block><span data-copy-text>${esc(text)}</span>${copyButton('prompt',true)}</span>`
 }
 return '<code>'+esc(x)+'</code>'
}
function checksums(){
 return `<div class="hash-list">${fs.readdirSync('static/downloads').sort().map(name=>`<div><a href="downloads/${name}" download>${icon('download',16)} ${esc(name)}</a><code>${digest('static/downloads/'+name)}</code></div>`).join('')}</div>`
}
function render(page,entries) {
 const src=read(`content/${page.id}.md`).trim()
 const h2s=[], seen=new Set()
 let heading=null, lead='',title='', isHome=page.id==='index'
 const begin = (label,id)=>{
   heading = {page:page.title,section:page.series+' / '+page.section,series:page.series,title:label,href:page.id+'.html'+(id?'#'+id:''),tags:id?'':page.tags,aliases:aliases[page.id+(id?'#'+id:'')]||[],body:''}
   heading.topics=heading.aliases.slice()
   entries.push(heading)
 }
 function register(id,label,body,aliases=[],collection) {
   if(seen.has(id)||!/^[a-zA-Z][a-zA-Z0-9_-]+$/.test(id))throw Error('Invalid anchor '+id)
   seen.add(id)
   entries.push({page:page.title,series:page.series,section:page.series+' / '+collection,title:label,href:page.id+'.html#'+id,tags:collection,aliases,body})
 }
 const html = src.split(/^::(.+)$/gm).map((part,index)=>{
   if(index%2){
     const [kind,...attrs]=part.trim().split('|')
     if(kind==='alias'){
       const [id,dest]=attrs
       if(!/^[a-z][a-z0-9-]*$/.test(id)||seen.has(id))throw Error('Invalid alias '+id)
       if(dest&&!/^[a-z][a-z0-9-]*\.html(?:#[a-z][a-z0-9-]*)?$/.test(dest))throw Error('Invalid section destination '+dest)
       seen.add(id)
       return `<span id="${id}" aria-hidden="true"${dest?' data-section-url="'+dest+'"':''}></span>`
     }
     if(kind==='image') return still(...attrs)
     if(kind==='compare') return compare(...attrs)
     if(kind==='targets') return targets(...attrs)
     if(kind==='download'){
       const [file,title,meta]=attrs
       const bytes = fs.statSync('static/downloads/'+file).size
       const size = bytes<1048576?Math.ceil(bytes/1024)+' KB':(bytes/1048576).toFixed(1)+' MB'
       return `<a class="file" href="downloads/${esc(file)}" download>${icon('download',21)}<span><strong>${esc(title)}</strong><small>${esc(meta||file)} · ${size}</small></span>${icon('arrow-down-to-line',17)}</a>`
     }
     if(kind==='source'){
       const [file,lang]=attrs
       if(!/^[\w.-]+$/.test(file))throw Error('Invalid source path')
       return md.render('~~~'+lang+'\n'+read('examples/'+file).trim()+'\n~~~')
     }
     if(kind==='fields'){
       const html=fields(...attrs)
       // Include property names from the Inspector tables in full-text search.
       if(heading){
         const names=[...html.matchAll(/<tr><td>([^<]+)<\/td>/g)].map(m=>m[1])
         heading.aliases.push(...names.map(n=>n.replace(/ \([^)]*\)$/,'')))
         heading.body+=' '+names.join(', ')+'.'
       }
       return html
     }
     if(kind==='gallery')return gallery(attrs[0],register)
     if(kind==='motion')return motionGroup(attrs[0],register)
     if(kind==='pack')return pack(attrs[0],register)
     if(kind==='mcp')return mcp(read('data/mcp.txt'),register)
     const fn=({kit,preview,midnight,checksums,propertyIds,documentProperties,...topics,...demos})[kind]
     if(!fn)throw Error('Unknown widget: '+part)
     return fn(...attrs)
   }
   const tokens=md.parse(part,{})
   for(let i=0;i<tokens.length;i++){
     const t=tokens[i]
     if(t.type==='heading_open'){
       const name=plain(tokens[i+1]),level=Number(t.tag.slice(1))
       const id=idify(name)
       if(seen.has(id))throw Error('Duplicate heading '+id+' in '+page.id)
       seen.add(id);t.attrSet('id',id)
       if(level===1)title=name
       else h2s.push({id,label:name,level})
       begin(name,level===1?'':id)
     }
     if(t.type==='fence'&&t.info.trim().toLowerCase()==='prompt'&&heading){
       heading.body+=' Example prompt. '+t.content.trim()
     }
     if(t.type==='inline'&&tokens[i-1]?.type!=='heading_open'){
       const line=plain(t)
       if(!lead)lead=line
       if(heading)heading.body+=' '+line
     }
   }
   return md.renderer.render(tokens,md.options,{})
 }).join('')
 if(!title||!lead||(!isHome&&!h2s.length))throw Error('Needs title, introduction and sections: '+page.id)
 const pos=pages.indexOf(page)
 write(page.id+'.html',layout({...page,title,lead,
   headings:h2s,contents:html,prev:pages[pos-1],next:pages[pos+1],isHome}))
}
function build() {
 fs.mkdirSync(out,{recursive:true})
 staticFiles()
 write('manual.js',read('manual.js')+';\n'+read('interactive.js'))
 copy('guide-search.js','search.js')
 const font='node_modules/@fontsource-variable/plus-jakarta-sans/'
 // Local browsers can block cross-file font requests. Include the typeface in the stylesheet.
 const jakarta=fs.readFileSync(font+'files/plus-jakarta-sans-latin-wght-normal.woff2').toString('base64')
 write('manual.css',['manual.css','figures.css','reference.css'].map(file=>read(file)).join('\n').replace('jakarta.woff2','data:font/woff2;base64,'+jakarta))
 copy(font+'LICENSE','PlusJakartaSans-LICENSE.txt')
 copy('node_modules/lucide-static/LICENSE','Lucide-LICENSE.txt')
 copy('node_modules/highlight.js/LICENSE','Highlight-LICENSE.txt')
 const pal=read('Palette.csv').trim().split(/\r?\n/).slice(1).map(x=>x.split(','))
 write('palette.css',['dark','light'].map((t,index)=>`:root[data-theme="${t}"]{color-scheme:${t};\n${pal.map(row=>` --${row[0].replaceAll('.','-')}:${row[index+1]};`).join('\n')}\n}`).join('\n'))
 const entries=[]
 for(const page of pages){
   if(process.argv.includes("--draft")&&!fs.existsSync("content/"+page.id+".md"))continue
   render(page,entries)
 }
 write('search-index.js','window.docsIndex='+JSON.stringify(entries.map(it=>({...it,body:it.body.trim()})))+';\n')
 write('SHA256SUMS.txt',fs.readdirSync('static/downloads').sort().map(f=>digest('static/downloads/'+f)+'  downloads/'+f+'\n').join(''))
 console.log(`Built ${entries.filter(e=>!e.href.includes("#")).length} pages, ${entries.length} search entries. Open dist/index.html.`)
}
build()
if(process.argv.includes('--serve')){
 const root=path.resolve(out), port=Number(process.env.PORT||4350)
 const mimes={'.js':'text/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.html':'text/html','.woff2':'font/woff2','.mp4':'video/mp4','.txt':'text/plain'}
 http.createServer((req,res)=>{
   try{
     const name=decodeURIComponent(new URL(req.url,'http://localhost/').pathname)
     const file=path.resolve(root,'.'+(name==='/'?'/index.html':name))
     if(!file.startsWith(root+path.sep)||!fs.realpathSync(file).startsWith(root+path.sep)||!fs.statSync(file).isFile())throw Error('404')
     const n=fs.statSync(file).size, range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
     const start=range?Number(range[1]):0, end=range&&range[2]?Math.min(n-1,Number(range[2])):n-1
     if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+n});res.end();return}
     res.setHeader('Content-Type',mimes[path.extname(file)]||'application/octet-stream')
     res.setHeader('X-Content-Type-Options','nosniff')
     res.setHeader('Accept-Ranges','bytes')
     if(range)res.setHeader('Content-Range',`bytes ${start}-${end}/${n}`)
     res.statusCode=range?206:200
     res.setHeader('Content-Length',end-start+1)
     if(req.method==='HEAD')res.end()
     else fs.createReadStream(file,{start,end}).on('error',()=>res.destroy()).pipe(res)
   }catch{res.writeHead(404);res.end('Page not found')}
 }).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port))
 let debounce
 const reload=()=>{
   clearTimeout(debounce)
   debounce=setTimeout(()=>{try{build()}catch(e){console.error(e.message)}},150)
 }
 // Watch the parent for the editor's save-and-replace operation. Recursive
 // watches on individual files can include unrelated output writes on Windows.
 const live=new Set(['guide-search.js','manual.js','interactive.js','manual.css','figures.css','reference.css','Palette.csv'])
 fs.watch('.',(_,name)=>{if(live.has(name))reload()})
 fs.watch('data',(_,name)=>{if(name==='mcp.txt')reload()})
 for(const dir of ['content','examples','static'])fs.watch(dir,{recursive:true},reload)
}
