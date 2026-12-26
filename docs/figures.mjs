import { readFileSync } from 'node:fs'


export const esc = v => String(v).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]))
const icons = new Map()
export function icon(name, size=18) {
  if (!icons.has(name)) {
    const symbol = readFileSync(`node_modules/lucide-static/icons/${name}.svg`,'utf8')
    icons.set(name, symbol.slice(symbol.indexOf('<svg')).replace('width="24" height="24"','').replace(/\b(?:width|height)="24"/g,'').trim())
  }
  return icons.get(name).replace('<svg',`<svg aria-hidden="true" focusable="false" width="${size}" height="${size}"`)
}
const clips = {
  wildflowers: ['Wildflowers','wildflowers','Wildflowers.rekalapackage',4,'A white flower leans to the left, then the yellow one follows. Both stems bend above the same green pot.'],
  duet: ['Duet','duet','Duet.zip',4,'Two orange balls bounce in turn on turquoise pads. The shot cuts to a moving close-up of one ball.'],
  daybreak: ['Daybreak','daybreak','Daybreak.rekalascene',6,'A blue ball bounces down a red staircase in front of a striped sun.'],
  dusk: ['Dusk FM','dusk-radio','Dusk-FM.rekalascene',4,'A radio at sunset with a moving dial and an animated screen.'],
  midnight: ['Midnight','midnight','Midnight.zip',4,'A clock hand sweeps across a radio and turns the picture into an engraving.']
}
export function preview(id='dusk') {
  const [name,poster,file,seconds,description] = clips[id]
  return `<figure class="player" data-player>
<div class="video">
  <video muted playsinline loop preload="metadata" poster="media/${poster}.png" src="media/${id}.mp4" width="960" height="540" aria-label="Example video, ${name}. Silent preview, ${seconds} seconds. ${description}"></video>
  <button class="play-area" title="Play or pause ${name}" aria-label="Play or pause ${name}" tabindex="-1"></button>
  <img class="fallback" src="media/${poster}.png" alt="${description}" hidden>
</div>
<figcaption><button class="square play" aria-label="Play example">${icon('play')}${icon('pause')}</button>
<span class="play-name">Example · ${name}</span>
<div class="ruler"><input type="range" min="0" max="${seconds*60-1}" step="1" value="0" aria-label="Scrub the ${name} example video" aria-valuetext="0 seconds"></div>
<span class="timer">00:00:00</span>
<a class="square" download href="downloads/${file}" aria-label="Download the ${name} example" title="Download the editable example">${icon('download',17)}</a></figcaption></figure>`
}
export const midnight = () => preview('midnight')

// The same Daybreak frame, exported with the same Rekala Look and parameters.
const destinations = [
  ['plain', 'Original', 'At three seconds the ball is in front of the sun. There are no dots on the picture.'],
  ['print-title', 'Text layer', 'Only the title changes. The underline and smaller text stay the same.'],
  ['print-camera', 'Camera', 'The dots cover the camera picture. The title and its orange underline are separate layers above it.'],
  ['print-all', 'Scene Output', 'The dots cover the entire scene, including the lettering and underline.'],
]
const bounce = [
  ['plain', 'Original', 'At three seconds, the title reads Daybreak. The bottom of the ball overlaps the stripes on the sun.'],
  ['sunrise', 'After your edit', 'At the same moment, the title reads Sunrise and the ball is clear of the stripes.']
]
export function targets(name='newsprint') {
  if(!['newsprint','bounce'].includes(name)) throw Error('Unknown frame comparison '+name)
  const frames=name==='bounce'?bounce:destinations
  return `<figure class="destinations ${name}" data-targets>
 <fieldset><legend class="sr">${name==='bounce'?'Compare the first lesson at three seconds':'Where to apply Newsprint'}</legend>
 ${frames.map(([,label],i)=>`<label><input type="radio" name="${name}-on" value="${i}" ${i===1?'checked':''}><span>${esc(label)}</span></label>`).join('')}
 </fieldset>
 <div class="prints">${frames.map(([file,label,caption],i)=>`<img loading="lazy" width="1920" height="1080" src="media/${file}.png" data-note="${esc(caption)}" alt="Example at three seconds. ${esc(label)}. ${esc(caption)}" ${i===1?'':'hidden'}>`).join('')}</div>
 <figcaption aria-live="polite">${esc(frames[1][2])}</figcaption>
</figure>`
}

const comparisons={
  print:[['box-before','Original','The original cream, teal and orange sampler from the Creator SDK'],
         ['box-printed','Newsprint','Newsprint converts the same image to a two-tone dot pattern']],
  model:[['box-moved','Rekala Look','The sampler with its assigned Unity materials and a bright orange dial'],
         ['box-standard','GLB only','The same rig and pose using the darker GLB fallback materials']]
}
export function compare(name='print'){
  const pair=comparisons[name]
  if(!Array.isArray(pair))throw Error('Unknown comparison '+name)
  const [[,left],[,right]]=pair
  return `<figure class="compare">
  <div class="wipe">
    ${pair.map(([file,,alt])=>`<img src="media/${file}.png" width="960" height="540" loading="lazy" alt="${esc(alt)}">`).join('\n')}
    <div aria-hidden="true" class="bar"><span>${icon('move-horizontal')}</span></div>
    <span class="left-tag">${esc(left)}</span><span class="right-tag">${esc(right)}</span>
    <input type="range" min="0" max="100" value="50" aria-label="Reveal ${esc(left)} on the left or ${esc(right)} on the right">
  </div>
  <figcaption>Drag the line or use the arrow keys to compare the same frame.</figcaption>
</figure>`
}
export function still(src,description,caption='') {
  const header=readFileSync(`static/media/${src}.png`)
  const width=header.readUInt32BE(16), height=header.readUInt32BE(20)
  return `<figure class="still"><button class="enlarge" type="button" aria-label="Enlarge image. ${esc(description)}"><img src="media/${esc(src)}.png" width="${width}" height="${height}" loading="lazy" alt="${esc(description)}"><span>${icon('maximize-2',16)}</span></button>${caption?`<figcaption>${esc(caption)}</figcaption>`:''}</figure>`
}
export const kit = () => `<div class="kit">${['paper','glass','signal','sky','heart','velvet'].map((id,i)=>
  `<a href="packs.html#${id}"><img alt="" width="480" height="270" loading="lazy" src="media/pack-${id}.png"><span>${['Paper','Glass','Signal','Sky','Heart','Velvet'][i]} ${icon('arrow-up-right',15)}</span></a>`).join('')}</div>`
