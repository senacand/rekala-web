// A plain script so the same search works in an extracted copy of the documentation and in node check.mjs.
globalThis.createDocsSearch = function createDocsSearch(entries) {
  const filler=new Set('a an and are at be can could do does for from had has have how i if in is it me my of on or please the this to what whats mean when where wheres why with would you your'.split(' '))
  const sameWord=new Map()
  for (const set of [
    'use using','import importing','trim trimming','split splitting','background backgrounds','model models','field fields','track tracks','shadow shadows','setting settings',
    '3-dimensional 3d', '2-dimensional 2d','pictures picture','cameras camera','controls control','markers marker',
    'animations animation animating','lights light lighting','material materials','transitions transition','feeds feed',
    'sound audio', 'music song soundtrack', 'build create make', 'add insert put',
    'keyframe keyframes keyframing', 'layer layers', 'clip clips', 'object objects','folder folders','effect effects', 'scene scenes',
    'title titles', 'subtitle subtitles caption captions', 'shortcut shortcuts hotkey hotkeys',
    'move moving', 'choppy stutter stuttering lag laggy', 'blank black empty',
    'export exporting render rendering', 'mute silence muted', 'script scripts', 'stop stops stopped', 'lower reduce decrease'
  ]) {
    const words=set.split(' ')
    for(const w of words) sameWord.set(w,words[0])
  }
  const clean=s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  // Index the display name and the file extension as one search term.
  const lookName=/\brekala[ -]?looks?\b/g
  function tokens(s){
    const normalized=clean(s).replace(/\b([23])[- ]d\b/g,'$1d').replace(lookName,'rekalalook').replace(/\bframerate\b/g,'frame rate').replace(/[’']/g,'')
    return (normalized.match(/[\p{L}\d_]+/gu)||[]).map(word=>sameWord.get(word)||word)
  }
  function prepare(s){
    const words=tokens(s)
    return {words:new Set(words),phrase:words.join(' ')}
  }
  const index=entries.map(item=>({
    item,
    title:prepare(item.title),
    topics:new Set((item.topics||[]).map(n=>prepare(n).phrase)),
    aliases:(item.aliases||[]).map(prepare),
    context:prepare(item.page+' '+item.tags),
    text:prepare(item.body),
    main:!item.href.includes('#')
  }))
  function search(query) {
    const raw=tokens(query)
    const shortcut=raw.some(w=>['ctrl','alt','shift'].includes(w))
    const compare=raw.includes('difference') || raw.includes('differences') || raw.includes('versus') || raw.includes('vs') || raw.includes('compare') || raw.includes('or') && raw.includes('should')
    const question=raw[0]==='how'
    const terms=raw.length===1||shortcut?raw:raw.filter(word=>{
      if(filler.has(word))return false
      if(question && (word==='work'||word==='works'))return false
      if(compare && ['difference','differences','versus','vs','between','compare','should','use'].includes(word))return false
      return true
    })
    const unique=[...new Set(terms)].slice(0,14)
    if(!unique.length) return []
    const phrase=terms.join(' ')
    const results=[]
    for (const x of index) {
      const {title,aliases,context,text}=x
      let score=0,matched=0
      for(const term of unique){
        let points=0
        if(title.words.has(term))points=30
        else if(aliases.some(a=>a.words.has(term)))points=24
        else if(text.words.has(term))points=12
        else if(context.words.has(term))points=x.main?11:4
        else if(term.length>=2){
          // Keep showing matches as the reader types a word.
          if(title.phrase.includes(term)||aliases.some(a=>a.phrase.includes(term)))points=10
          else if(text.phrase.includes(term)||context.phrase.includes(term))points=3
        }
        if(points){score+=points;matched++}
      }
      if(!matched||matched<Math.ceil(unique.length*.65))continue
      // A curated topic can disambiguate names shared with individual presets, e.g. Split.
      if(aliases.some(a=>a.phrase===phrase))score+=x.topics.has(phrase)?82:68
      else if(title.phrase===phrase)score+=58
      else if(title.phrase.includes(phrase))score+=12
      else if(text.phrase.includes(phrase))score+=6
      if(x.main)score+=4
      if(x.item.series==='Manual')score+=1
      if(shortcut&&x.item.href.startsWith('shortcuts.html#'))score+=18
      results.push({item:x.item,score,matched})
    }
    results.sort((a,b)=>b.matched-a.matched||b.score-a.score)
    // Use partial results only when none of the sections matches every word.
    return results.filter(r=>r.matched===results[0].matched).map(r=>r.item)
  }
  function excerpt(item,query){
    const words=clean(query).match(/[\p{L}\d_]+/gu)||[]
    const value=clean(item.body)
    // Highlight the whole name, even if the result also mentions an .rekalascene.
    if(tokens(query).includes('rekalalook')){
      const look=value.match(lookName)
      if(!look)return [item.body.slice(0,160),'','']
      words.unshift(look[0])
    }
    for(const word of words){
      if(filler.has(word)||word.length<2)continue
      const at=value.indexOf(word)
      if(at<0)continue
      const start=at<=32?0:item.body.lastIndexOf(' ',at-25)+1
      return [(start?'…':'')+item.body.slice(start,at),item.body.slice(at,at+word.length),item.body.slice(at+word.length,at+170)]
    }
    return [item.body.slice(0,160),'','']
  }
  return {search,excerpt}
}
