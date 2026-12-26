// The on-screen direction, wipe and step controls use the video's own clock.
// A stalled network, hidden tab or a manual seek can't make the edit arrive early.
;(() => {
  'use strict'
  const root = document.querySelector('.direction-demos')
  const pick = (sel) => root.querySelector(sel)
  const video = pick('video')
  const still = pick('.direction-still')
  const choose = [...root.querySelectorAll('[data-reel]')]
  const steps = [...root.querySelectorAll('[data-part]')]
  const play = pick('.direction-play')
  const audio = pick('.direction-sound')
  const overlay = pick('.direction-overlay')
  const quote = pick('.direction-quote')
  const swipe = pick('.direction-swipe')
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const dataSaver = navigator.connection?.saveData
  const INTRO = 1.25,
    CUT = 4
  const examples = {
    edit: { end: 10, highlight: 7, result: 8.83 },
    orbit: { end: 9, highlight: 6, result: 8.55 },
  }
  const clamp = (n) => Math.min(1, Math.max(0, n))
  const active = (buttons, index) =>
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)))
  const label = (b, text) => {
    b.title = text
    b.setAttribute('aria-label', text)
  }
  let name,
    words,
    visible = false,
    paused = Boolean(reduce.matches || dataSaver)
  let current = -1,
    animation = 0,
    pending = 0
  const url = () => 'media/direct-' + name
  function status() {
    root.classList.toggle('is-playing', !paused)
    root.classList.toggle('has-sound', !video.muted)
    label(play, paused ? 'Play example' : 'Pause example')
    label(audio, video.muted ? 'Turn sound on' : 'Mute example')
  }
  function draw(time) {
    const boundaries = [0, INTRO, CUT, examples[name].end]
    const phase = time < INTRO ? 0 : time < CUT ? 1 : 2
    if (current !== phase) {
      current = phase
      active(steps, phase)
    }
    steps.forEach((button, i) => {
      const fraction = clamp((time - boundaries[i]) / (boundaries[i + 1] - boundaries[i]))
      button.style.setProperty('--fill', (100 * fraction).toFixed(2) + '%')
    })
    const stillMotion = reduce.matches
    overlay.style.opacity = phase === 1 ? (stillMotion ? 1 : clamp((time - INTRO) / 0.16)) : 0
    if (phase === 1) {
      const progress = (time - INTRO - 0.06) / 1.12
      words.forEach((span, i) => {
        const reveal = stillMotion ? 1 : clamp((progress - i / words.length) * 5.5)
        span.style.opacity = reveal
        span.style.transform = 'translateY(' + (1 - reveal) ** 2 * 0.3 + 'em)'
      })
    }
    const sweep = (time - CUT) / 0.19
    swipe.style.visibility = !stillMotion && Math.abs(sweep) < 1 ? 'visible' : 'hidden'
    if (Math.abs(sweep) < 1) swipe.style.transform = 'translateX(' + sweep * 113 + '%) skewX(-12deg)'
  }
  function tick() {
    if (video.paused || video.ended) return
    draw(video.currentTime)
    animation = requestAnimationFrame(tick)
  }
  function stop() {
    video.pause()
    cancelAnimationFrame(animation)
  }
  function showStill(after = false) {
    const src = url() + (after ? '-after' : '') + '.webp'
    if (still.getAttribute('src') !== src) still.src = src
    still.hidden = false
  }
  function update() {
    status()
    if (paused || !visible || document.hidden || document.querySelector('dialog[open]')) {
      stop()
      return
    }
    const src = url() + '.mp4'
    if (video.getAttribute('src') !== src) {
      video.src = src
      if (pending > 0) video.currentTime = pending
    }
    if (video.paused)
      video.play().catch((err) => {
        if (err.name !== 'AbortError' && video.getAttribute('src') === src) {
          paused = true
          status()
        }
      })
  }
  function select(key) {
    stop()
    name = key
    pending = 0
    active(
      choose,
      choose.findIndex((b) => b.dataset.reel === key),
    )
    const caption = pick('[data-caption="' + key + '"]')
    for (const p of root.querySelectorAll('[data-caption]')) p.hidden = p !== caption
    // Keep one source for the visible prompt and the accessible description.
    const text = caption.textContent.match(/“[^”]+”/)[0]
    quote.replaceChildren()
    words = text.split(' ').map((word, i) => {
      const span = document.createElement('span')
      span.textContent = word
      if (i >= examples[key].highlight) span.className = 'highlight'
      if (i) quote.append(' ')
      quote.append(span)
      return span
    })
    showStill()
    if (video.hasAttribute('src')) {
      video.removeAttribute('src')
      video.load()
    }
    draw(0)
    update()
  }
  function jump(part) {
    const index = steps.findIndex((b) => b.dataset.part === part)
    pending = [0, paused ? 2.9 : INTRO, paused ? examples[name].result : CUT + 0.19][index]
    draw(pending)
    if (video.getAttribute('src') === url() + '.mp4') video.currentTime = pending
    else showStill(part === 'after')
    update()
  }
  for (const b of choose) b.addEventListener('click', () => select(b.dataset.reel))
  for (const b of steps) b.addEventListener('click', () => jump(b.dataset.part))
  play.addEventListener('click', () => {
    paused = !paused
    if (!paused && video.ended) jump('before')
    else update()
  })
  pick('.direction-replay').addEventListener('click', () => {
    paused = false
    jump('before')
  })
  audio.addEventListener('click', () => {
    video.muted = !video.muted
    status()
  })
  video.addEventListener('playing', () => {
    still.hidden = true
    cancelAnimationFrame(animation)
    tick()
  })
  video.addEventListener('seeked', () => {
    if (video.readyState >= 2 && video.getAttribute('src') === url() + '.mp4') {
      still.hidden = true
      draw(video.currentTime)
    }
  })
  video.addEventListener('error', () => {
    if (!video.hasAttribute('src')) return
    paused = true
    showStill(current === 2)
    status()
  })
  video.addEventListener('ended', () => {
    if (paused || reduce.matches || dataSaver) {
      paused = true
      draw(examples[name].end)
      status()
    } else select(name === 'edit' ? 'orbit' : 'edit')
  })
  reduce.addEventListener('change', () => {
    paused = reduce.matches || Boolean(dataSaver)
    draw(video.hasAttribute('src') ? video.currentTime : pending)
    update()
  })
  document.addEventListener('visibilitychange', update)
  const dialogs = new MutationObserver(update)
  document
    .querySelectorAll('dialog')
    .forEach((d) => dialogs.observe(d, { attributes: true, attributeFilter: ['open'] }))
  select('edit')
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.38
      update()
    },
    { threshold: [0, 0.38] },
  ).observe(pick('.direction-screen'))
})()
