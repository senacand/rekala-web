import {icon,esc} from './figures.mjs'

// The image for each combination was rendered in Rekala Studio, including the case
// where a still-visible sky belongs to a camera with its output switched off.
export function layerDemo(){
 const labels=[[4,'type','Title','Canvas'],[2,'video','Tracking camera','3D'],[1,'sun','Sky','Inside camera']]
 return `<figure class="layer-sample interactive">
  <div class="stack-layout"><div class="choices"><strong>Layers</strong>
  ${labels.map(([val,glyph,name,hint])=>`<label${val===1?' class="child-row"':''}><input type="checkbox" value="${val}" checked>${icon(glyph,16)}<span>${name}<small>${hint}</small></span></label>`).join('')}
  </div><img src="gallery/layers-7.png" width="960" height="540" loading="lazy" alt="The title, 3D set and sun together."></div>
  <figcaption aria-live="polite">The title is above the shot. The camera draws the sun behind the steps.</figcaption>
 </figure>`
}
// One layer description drives the code sample, both key markers and the preview.
export function titleFade(layer,panel){
 const keys=layer.keys?.opacity
 if(layer.kind!=='text'||layer.curves?.opacity!=='linear'||JSON.stringify(keys)!=='[[0,0],[60,1]]')
   throw Error('The title example needs a one-second linear fade.')
 const end=keys[1][0]
 const token=`<span class="hljs-number">${end}</span>`
 if(panel.split(token).length!==2)throw Error('Expected one end tick in the title example')
 const example=panel.replace(token,`<mark data-end>${end}</mark>`)
 return `<figure class="fade-demo">
   <div class="fade-grid">
     ${example}
     <div class="fade-view" hidden>
       <div class="fade-display" aria-hidden="true"><b>${esc(layer.text)}</b></div>
       <div class="fade-settings"><strong id="fade-label">Fade duration</strong>
        <fieldset aria-labelledby="fade-label">${[30,60,90].map(tick=>`<label><input type="radio" name="fade-duration" value="${tick}"${tick===end?' checked':''}><span>${tick/60} s</span></label>`).join('')}</fieldset>
       </div>
     </div>
   </div>
   <div class="fade-transport" hidden>
    <button type="button" class="square" aria-label="Play fade">${icon('play',17)}${icon('pause',17)}</button>
    <div class="fade-clock"><strong>Opacity <span data-opacity></span></strong><span data-at></span></div>
    <div class="fade-timeline">
     <div class="fade-track" aria-hidden="true"><i></i><i></i><b></b></div>
     <input type="range" min="0" max="120" value="30" step="1" aria-label="Title preview time">
     <div class="fade-times" aria-hidden="true"><span>0 s</span><span>1 s</span><span>2 s</span></div>
    </div>
   </div>
   <figcaption hidden>Change the fade duration to see which number in the JSON moves the second keyframe. Press Play or drag the playhead to preview the fade.</figcaption>
 </figure>`
}

export function timeDemo(){
 return `<figure class="time-sample interactive">
  <label class="sliding">Parent time <output>00:12:00</output>
    <input type="range" min="600" max="839" value="720" aria-label="Time in the parent scene" step="1">
  </label>
  <div class="lanes"><div><strong>Parent</strong><div class="band"><b style="--left:0%;--size:100%">10 s — 14 s</b><i></i></div></div>
    <div><strong>Source</strong><div class="band"><b style="--left:16.667%;--size:66.666%">1 s — 5 s</b><i></i></div></div>
  </div>
  <figcaption aria-live="polite">2 seconds into this clip, the source scene is at 00:03:00.</figcaption></figure>`
}
export function curveDemo(){
 return `<figure class="curve-sample interactive">
  <fieldset><legend class="sr">How to move between the two keys</legend>
  ${['Linear','Smooth','Hold'].map((name,i)=>`<label><input type="radio" name="curve" value="${name}"${!i?' checked':''}><span>${name}</span></label>`).join('')}</fieldset>
  <div class="curve-window"><div><b></b><i></i><b></b></div></div>
  <label class="sliding">Time <output>00:00:15</output>
    <input type="range" min="0" max="60" step="1" value="15" aria-label="Time between keys">
  </label>
  <figcaption aria-live="polite">At tick 15, the ball is 25% of the way across.</figcaption>
 </figure>`
}
export function sizing(){
 const options=['16:9','9:16','1:1','4:5','4:3','3:4','21:9']
 return `<figure class="size-sample interactive">
  <div><label>Shape<select data-ratio>${options.map(v=>`<option>${v}</option>`).join('')}</select></label>
  <label>Short edge<select data-lines>${[540,720,1080,1440,2160].map(v=>`<option${v===1080?' selected':''}>${v}</option>`).join('')}</select></label>
  <div class="shape-window" aria-hidden="true"><i></i></div></div>
  <figcaption aria-live="polite">1920 × 1080 pixels</figcaption></figure>`
}
export function relation(){
 return `<figure class="repeats interactive">
 <div class="sources"><span>Source scene</span><strong>${icon('clapperboard',18)} Opening title</strong>
 <small>Text, underline and logo</small></div>
 <div class="branches"></div>
 <div class="uses">
 <div><span>First clip</span><strong>Opening title</strong><small>At 0 s · Full size</small></div>
 <div><span>Second clip</span><strong>Opening title</strong><small>At 20 s · Half size</small></div></div>
 <figcaption>Both clips read the same words. Each has its own position, size and timing.</figcaption></figure>`
}

export function soundDemo(){
 return `<figure class="sound-sample interactive" hidden>
 <div class="sound-plot">
   <div>Example levels <span>2 seconds</span></div>
   <svg viewBox="0 0 640 74" width="640" height="74" aria-hidden="true"><path data-levels /></svg>
   <div>Scale keys <span>1.00 – 1.08</span></div>
   <svg viewBox="0 0 640 92" width="640" height="92" aria-hidden="true">
     <path class="grid" d="M6 7H634 M6 46H634 M6 85H634"/>
     <path data-line /><path data-diamonds />
   </svg>
   <div class="sound-axis"><span>0 s</span><span>1 s</span><span>2 s</span></div>
 </div>
 <label class="sliding">Spacing <output>4 ticks</output>
   <input type="range" min="1" max="30" step="1" value="4" aria-label="Time between measurements in ticks">
 </label>
 <figcaption aria-live="polite"></figcaption></figure>`
}
