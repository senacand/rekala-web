import {books, lookup, release} from './book.mjs'
import {esc, icon} from './figures.mjs'

const wordmark = `<a href="index.html" class="brand" aria-label="Rekala Studio Docs home">
  <img src="media/Rekala-Studio-on-dark.svg" width="188" height="24" class="when-dark" alt="Rekala Studio">
  <img src="media/Rekala-Studio.svg" width="188" height="24" class="when-light" alt="Rekala Studio">
  <span>Docs</span></a>`
const navItem=(id,label,selected)=>`<a href="${id}.html"${selected?' aria-current="page"':''}>${esc(label)}</a>`
const destinations=[...books.map(({id,name})=>[id,name]),['downloads','Downloads']]
function bar(p){
  const section=p.id==='downloads'?p.id:p.book
  return `<header class="mast"><div class="bar">
  <button type="button" class="square menu" aria-label="Open navigation" aria-haspopup="dialog" aria-controls="drawer">${icon('menu',22)}</button>
  ${wordmark}
  <nav aria-label="Sections">${destinations.map(([id,name])=>navItem(id,name,section===id)).join('')}</nav>
  <button class="search" aria-label="Search docs Ctrl K" aria-keyshortcuts="Control+k Meta+k /">${icon('search',18)}<span>Search docs</span> <kbd aria-hidden="true">Ctrl K</kbd></button>
  <button class="square toggle-theme" aria-label="Switch theme">${icon('sun',20)}${icon('moon',20)}</button>
  </div></header>`
}
function tree(p) {
  const book=books.find(b=>b.id===p.book)
  if(!book)return ''
  return `<div class="tree-top"><a href="${book.id}.html">${icon(book.icon,19)}${book.name}</a>
    <button class="square fold" title="Collapse all sections" aria-label="Collapse all sections">${icon('list-collapse',17)}</button></div>
  ${book.sections.map(([group,,items],i)=>`<details data-group="${book.id}-${i}" open>
    <summary>${esc(group)}${icon('chevron-down',14)}</summary>
    <div>${items.map(([id,title])=>navItem(id,title,p.id===id)).join('')}</div>
  </details>`).join('')}
  <div class="edition">Windows · Rekala Studio ${release}</div>`
}
function crumbs(p){
 const mark=icon('chevron-right',13)
 return `<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Docs</a>${mark}<a href="${p.book}.html">${p.series}</a>${p.id!==p.book?mark+'<span>'+esc(p.section)+'</span>':''}</nav>`
}
function toc(headings){
 return headings.filter(h=>h.level===2).map(h=>`<a href="#${h.id}">${esc(h.label)}</a>`).join('')
}
function reader(p){
 const {id,headings,contents,book}=p
 const links=toc(headings)
 const large=['catalogue','joins','mcp-tools','packs','tutorials','reference','glossary'].includes(id)
 const mobileTable=links?`<details class="local-index"><summary>On this page ${icon('chevron-down',16)}</summary><nav aria-label="Page sections">${links}</nav></details>`:''
 const related=[p.prev,p.next].filter(q=>q?.book===book && q?.section===p.section)
 // A reader can arrive by search, without having opened an earlier chapter.
 const nearby=related.length&&p.id!==book&&!contents.includes('class="cross"')?`<nav class="nearby" aria-label="More in this section"><span>More in ${esc(p.section.toLowerCase())}</span>${related.map(({id,title})=>`<a href="${id}.html">${esc(title)} ${icon('arrow-right',15)}</a>`).join('')}</nav>`:''
 return `<div class="reader${large?' wide':''}">
 <nav class="tree" aria-label="${p.series} contents">${tree(p)}</nav>
 <main id="content" tabindex="-1">
 <article>
 ${crumbs(p)}${mobileTable}
 ${contents}
 ${nearby}
 </article>
 <footer class="foot"><a href="index.html">Rekala Studio Docs</a><span>Windows · ${release}</span><a href="#top">Back to top ${icon('arrow-up',14)}</a></footer>
 </main>
 ${!large&&links?`<aside class="rail"><div>On this page</div><nav aria-label="On this page">${links}</nav><a href="#top" class="back">${icon('arrow-up',15)} Back to top</a></aside>`:''}
 </div>`
}
const dialogs=`<dialog class="finder" aria-labelledby="search-label"><form method="dialog">
 <div class="find-bar">${icon('search',21)}<label for="q" id="search-label" class="sr">Search documentation</label>
 <input type="search" id="q" autocomplete="off" spellcheck="false" placeholder="Search documentation…" role="combobox" aria-controls="results" aria-expanded="true" aria-autocomplete="list">
 <button class="square" type="submit" aria-label="Close search">${icon('x',18)}</button></div>
 <div class="result-status" role="status"></div>
 <div id="results" role="listbox" aria-label="Matches"></div>
 <footer><kbd>↑</kbd><kbd>↓</kbd> Move <kbd>Enter</kbd> Open <kbd>Esc</kbd> Close</footer></form></dialog>
<dialog class="local-file" aria-labelledby="local-name" aria-describedby="local-steps">
 <form method="dialog"><header><span class="eyeline">Included with the documentation</span><button type="submit" class="square" aria-label="Close file details">${icon('x',18)}</button></header>
 <h2 id="local-name"></h2>
 <p id="local-steps"></p>
 <code class="local-path" dir="ltr" tabindex="0"></code>
 <div><button class="primary" type="button">${icon('copy',16)} Copy file path</button><span role="status"></span></div>
 </form>
</dialog>
<dialog class="lightbox" aria-label="Image viewer"><form method="dialog"><button class="square" title="Close" aria-label="Close image">${icon('x',20)}</button></form><div class="lightbox-inner"><img alt=""></div></dialog>`


export function layout(p) {
 const title=p.isHome?'Rekala Studio Documentation':p.title+' · Rekala Studio Docs'
 const intro=p.isHome?`<main id="content" class="portal" tabindex="-1">${p.contents}
   <footer class="foot"><span>Rekala Studio Documentation · ${release}</span><a href="downloads.html#about-this-documentation">Credits</a><a href="#top">Back to top ${icon('arrow-up',15)}</a></footer>
 </main>`:''
 return `<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark light">
<meta name="description" content="${esc(p.lead||p.summary)}">
<title>${esc(title)}</title>
<link rel="icon" type="image/svg+xml" href="media/Rekala-Studio-Symbol.svg">
<script>try{document.documentElement.dataset.theme=localStorage.getItem('studio-docs-theme')==='light'?'light':'dark'}catch(e){}</script>
<link rel="stylesheet" href="palette.css">
<link rel="stylesheet" href="manual.css">
<script defer src="search-index.js"></script><script defer src="search.js"></script><script defer src="manual.js"></script>
</head>
<body id="top" class="${p.isHome?'home':'chapter'}" data-book="${p.book}" data-page="${p.id}">
<a href="#content" class="skip">Skip to content</a>
${bar(p)}
${p.isHome?intro:reader(p)}
<dialog id="drawer" aria-label="Documentation navigation">
 <header>${wordmark}<form method="dialog"><button class="square" aria-label="Close navigation">${icon('x',20)}</button></form></header>
 <nav aria-label="All sections">${[['index','Home'],...destinations].map(([id,name])=>navItem(id,name,p.id===id)).join('')}</nav>
 <nav class="mobile-tree" aria-label="In this section">${p.isHome?books.map(b=>`<details><summary>${b.name} ${icon('chevron-down',16)}</summary><div>${b.sections.flatMap(([, ,items])=>items.map(([id,title])=>navItem(id,title,false))).join('')}</div></details>`).join(''):tree(p)}</nav>
</dialog>
${dialogs}
</body></html>`
}
