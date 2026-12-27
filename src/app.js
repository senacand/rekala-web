;(() => {
  'use strict'
  const $ = (selector, parent = document) => parent.querySelector(selector)
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)]
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const small = matchMedia('(max-width: 750px)')
  const savingData = navigator.connection?.saveData
  const label = (el, text) => {
    el.title = text
    el.setAttribute('aria-label', text)
  }
  const pressed = (buttons, selected) =>
    buttons.forEach((button) => button.setAttribute('aria-pressed', button === selected))
  const plainClick = (e) => e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey

  // Button groups keep normal tab stops and support arrow browsing too.
  function arrows(group, vertical = false) {
    group.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return
      const items = $$('button', group)
      const index = items.indexOf(e.target)
      if (index === -1) return
      const offset = { ArrowRight: 1, ArrowLeft: -1, ...(vertical ? { ArrowDown: 1, ArrowUp: -1 } : {}) }
      let next = index + offset[e.key]
      if (e.key === 'Home') next = 0
      if (e.key === 'End') next = items.length - 1
      if (!Number.isFinite(next)) return
      e.preventDefault()
      const button = items[(next + items.length) % items.length]
      button.focus({ preventScroll: true })
      button.click()
    })
  }

  const header = $('.site-header')
  const nav = $('#nav-links')
  const menu = $('.menu-toggle')
  const links = $$('a[href^="#"]', nav)
  function menuState(open) {
    nav.classList.toggle('open', open)
    menu.setAttribute('aria-expanded', open)
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation')
  }
  menu.addEventListener('click', () => {
    const open = !nav.classList.contains('open')
    menuState(open)
    if (open) links[0].focus({ preventScroll: true })
  })
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target)) menuState(false)
  })
  document.addEventListener('focusin', (e) => {
    if (!header.contains(e.target)) menuState(false)
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      menuState(false)
      menu.focus()
    }
  })
  small.addEventListener('change', () => menuState(false))
  const sections = links.map((link) => $(link.hash))
  const download = $('#download')
  function highlightNav() {
    header.classList.toggle('scrolled', window.scrollY > 3)
    const y = Math.max(header.offsetHeight + 30, innerHeight * 0.32)
    const atDownload =
      download.getBoundingClientRect().top < y || innerHeight + scrollY >= document.body.scrollHeight - 2
    links.forEach((link, i) => {
      const section = sections[i].getBoundingClientRect()
      if (section.top <= y && section.bottom > y && !atDownload) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    })
  }
  window.addEventListener('scroll', highlightNav, { passive: true })
  window.addEventListener('resize', highlightNav)
  highlightNav()

  const hero = $('.hero')
  const cover = $('.cover')
  const loop = $('.cover-loop')
  const motion = $('#motion')
  const clip = $('#preset-clip')
  const toggle = $('#preset-toggle')
  const stage = $('#preset-stage')
  const workspaceFilm = $('#editor-clip')
  const filmButtons = $$('.editor-toggle')
  const editorSurface = $('#editor-surface')
  const zoomSurface = $('.zoom-media')
  const lightbox = $('#lightbox')
  let editorPaused = Boolean(reduced.matches || savingData)
  let editorVisible = false
  let recording = ''
  function filmLabel() {
    for (const button of filmButtons) {
      button.classList.toggle('paused', editorPaused)
      label(button, editorPaused ? 'Play editor preview' : 'Pause editor preview')
    }
  }
  function refreshFilm() {
    filmLabel()
    const allowed = !document.hidden && (lightbox.open || (editorVisible && !$('dialog[open]')))
    if (!allowed || editorPaused || !recording) {
      workspaceFilm.pause()
      return
    }
    if (workspaceFilm.getAttribute('src') !== recording) workspaceFilm.src = recording
    else if (workspaceFilm.ended) return stepView(1)
    if (workspaceFilm.paused)
      workspaceFilm.play().catch((err) => {
        if (err.name !== 'AbortError') {
          editorPaused = true
          filmLabel()
        }
      })
  }
  for (const button of filmButtons)
    button.addEventListener('click', () => {
      editorPaused = !editorPaused
      if (!editorPaused) editorVisible = true
      refreshFilm()
    })
  workspaceFilm.addEventListener('playing', () => {
    if (workspaceFilm.getAttribute('src') === recording && workspaceFilm.readyState >= 2)
      workspaceFilm.classList.add('ready')
  })
  workspaceFilm.addEventListener('error', () => {
    workspaceFilm.classList.remove('ready')
    filmButtons.forEach((button) => (button.hidden = true))
  })
  // Leave the poster in place until the user scrolls to the product tour.
  const onScreen = new IntersectionObserver(
    ([entry]) => {
      editorVisible = entry.isIntersecting && entry.intersectionRatio >= 0.32
      refreshFilm()
    },
    { threshold: [0, 0.32] },
  )
  onScreen.observe(editorSurface)
  // The headline and artwork can animate without downloading or playing video.
  let heroPaused = reduced.matches
  let clipPaused = Boolean(reduced.matches || savingData)
  let heroVisible = false
  let coverVisible = false
  let stageVisible = false
  function motionLabels() {
    hero.classList.toggle('paused', heroPaused)
    motion.hidden = reduced.matches && loop.hidden
    label(motion, heroPaused ? 'Play background animation' : 'Pause background animation')
    toggle.classList.toggle('paused', clipPaused)
    label(toggle, clipPaused ? 'Play preview' : 'Pause preview')
  }
  function refreshPlayback() {
    const canPlay = !document.hidden && !$('dialog[open]')
    motionLabels()
    refreshFilm()
    hero.classList.toggle('rest', !heroVisible || !canPlay)
    if (!heroPaused && coverVisible && canPlay && !loop.hidden) {
      if (!loop.hasAttribute('src')) loop.src = loop.dataset.src
      if (loop.paused)
        loop.play().catch((error) => {
          // Pausing while play() is pending also rejects its promise.
          if (error.name !== 'AbortError') useImageLoop()
        })
    } else loop.pause()
    if (canPlay && stageVisible && !clipPaused && !clip.hidden) {
      if (clip.paused)
        clip.play().catch((error) => {
          if (error.name === 'NotAllowedError') {
            clipPaused = true
            motionLabels()
          }
        })
    } else clip.pause()
  }
  function useImageLoop() {
    if (loop.hidden) return
    loop.hidden = true
    cover.classList.remove('has-video')
    if (loop.hasAttribute('src')) {
      // Release the pending download and avoid retrying on every scroll.
      loop.removeAttribute('src')
      loop.load()
    }
    motionLabels()
  }
  if (savingData || !loop.canPlayType('video/webm; codecs="vp9"')) useImageLoop()
  loop.addEventListener('error', useImageLoop)
  loop.addEventListener('playing', () => {
    if (cover.classList.contains('has-video') || loop.hidden) return
    // Some decoders discard VP9 transparency and paint a black rectangle.
    const probe = document.createElement('canvas')
    probe.width = probe.height = 1
    try {
      const context = probe.getContext('2d', { willReadFrequently: true })
      context.drawImage(loop, 0, 0)
      if (context.getImageData(0, 0, 1, 1).data[3] > 0) return useImageLoop()
    } catch {
      // file: URLs can forbid pixel reads even when playback is supported.
      if (/AppleWebKit/.test(navigator.userAgent) && !/Chrom(e|ium)/.test(navigator.userAgent))
        return useImageLoop()
    }
    cover.classList.add('has-video')
  })
  motion.addEventListener('click', () => {
    heroPaused = !heroPaused
    refreshPlayback()
  })
  toggle.addEventListener('click', () => {
    clipPaused = !clipPaused
    refreshPlayback()
  })
  document.addEventListener('visibilitychange', refreshPlayback)
  reduced.addEventListener('change', () => {
    heroPaused = reduced.matches
    clipPaused = editorPaused = Boolean(reduced.matches || savingData)
    refreshPlayback()
  })
  const playback = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.target === hero) heroVisible = entry.isIntersecting
      if (entry.target === cover) coverVisible = entry.isIntersecting
      if (entry.target === stage) stageVisible = entry.isIntersecting
    }
    refreshPlayback()
  })
  playback.observe(hero)
  playback.observe(cover)
  playback.observe(stage)
  refreshPlayback()

  // The recording's own clock drives the tour, including when it is enlarged.
  const views = $$('.view')
  const screenshot = $('#editor-photo')
  const tour = $('.tour')
  workspaceFilm.addEventListener('ended', refreshFilm)
  workspaceFilm.addEventListener('timeupdate', () => {
    if (!workspaceFilm.duration || workspaceFilm.getAttribute('src') !== recording) return
    tour.style.setProperty('--played', workspaceFilm.currentTime / workspaceFilm.duration)
  })
  const descriptions = {
    edit: screenshot.alt,
    angle:
      'The editor moves REWIND behind the 3D cassette, drags the title into place on the 2D canvas and plays the shot.',
    far: 'A selected camera moves around the cassette. The lower right corner shows the shot as it changes.',
    vertical: 'A linked widescreen edit placed in a vertical design with an animated vinyl record.',
  }
  function chooseView(button) {
    const key = button.dataset.view
    pressed(views, button)
    if (!screenshot.src.endsWith('/' + key + '.webp')) screenshot.src = 'media/' + key + '.webp'
    screenshot.alt = descriptions[key]
    if (lightbox.open) updateScreenshot()
    const movie = 'media/editor-' + key + '.mp4'
    if (movie !== recording) {
      workspaceFilm.pause()
      workspaceFilm.classList.remove('ready')
      filmButtons.forEach((button) => (button.hidden = false))
      tour.style.setProperty('--played', editorPaused ? '1' : '0')
      recording = movie
      refreshFilm()
    }
    $('#view-title').textContent = $('.tour-title', button).textContent
    $('.shot-count').textContent = views.indexOf(button) + 1 + ' / ' + views.length
    $('.play-project').hidden = key === 'edit'
    $('.project-file').href = key === 'edit' ? 'samples/Weekend.zip' : 'samples/Mixtape.zip'
    $('.play-project').href = key === 'vertical' ? 'media/portrait.mp4' : 'media/mixtape.mp4'
  }
  for (const button of views) button.addEventListener('click', () => chooseView(button))
  chooseView(views[0])
  for (const link of $$('[data-start-view]')) {
    link.addEventListener('click', (event) => {
      if (plainClick(event)) chooseView(views.find((view) => view.dataset.view === link.dataset.startView))
    })
  }
  arrows(tour)
  function stepView(direction) {
    const currentView = views.findIndex((item) => item.getAttribute('aria-pressed') === 'true')
    chooseView(views[(currentView + direction + views.length) % views.length])
  }
  $('.view-step.back').addEventListener('click', () => stepView(-1))
  $('.view-step.forward').addEventListener('click', () => stepView(1))
  const inspect = $('#inspect')
  inspect.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      stepView(e.key === 'ArrowLeft' ? -1 : 1)
    }
  })
  let touchOrigin
  inspect.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') touchOrigin = [e.clientX, e.clientY]
  })
  inspect.addEventListener('pointerup', (e) => {
    if (e.pointerType !== 'touch' || !touchOrigin) return
    const dx = e.clientX - touchOrigin[0]
    const dy = e.clientY - touchOrigin[1]
    touchOrigin = null
    if (Math.abs(dx) > Math.max(36, Math.abs(dy) * 1.5)) {
      stepView(dx < 0 ? 1 : -1)
      const suppress = (ev) => ev.stopImmediatePropagation()
      inspect.addEventListener('click', suppress, { capture: true, once: true })
      setTimeout(() => inspect.removeEventListener('click', suppress, true), 350)
    }
  })

  // Clips come from the same offline catalog as the documentation.
  const library = {
    effects: {
      prefix: 'mini-',
      href: 'catalogue.html',
      link: 'Browse all effects',
      items: [
        ['duotone', 'Duotone', 'A pink cassette and lettering on dark plum.'],
        ['crt', 'CRT monitor', 'The title bows out like a curved TV screen.'],
        ['linework', 'Pencil', 'A black contour drawing on textured grey paper.'],
        ['pixel', 'Mosaic', 'The title and cassette break up into blocky pixels.'],
        ['news', 'CMYK screen', 'Halftone printing dots separate the colours.'],
        ['tape', 'Tape wobble', 'The lettering bends like a damaged video tape.'],
      ],
    },
    text: {
      href: 'canvas.html#try-a-style',
      link: 'Explore text styles',
      items: [
        ['punch', 'Punch'],
        ['soft', 'Soft focus'],
        ['marker', 'Marker'],
        ['clean', 'Clean'],
        ['aqua', 'Aqua'],
        ['radio', 'Transcript'],
      ],
    },
    transitions: {
      prefix: 'join-',
      href: 'joins.html',
      link: 'Browse all transitions',
      items: [
        ['tornPaper', 'Paper tear'],
        ['iris', 'Iris'],
        ['ripple', 'Ripple'],
        ['flip', 'Card flip'],
        ['tape', 'Tape tear'],
        ['shutter', 'Shutter'],
      ],
    },
    motion: {
      prefix: 'motion-',
      href: 'motion.html',
      link: 'Browse all motion presets',
      items: [
        ['arch', 'Curve into place'],
        ['ink', 'Ink reveal'],
        ['bounce', 'Bounce'],
        ['shake', 'Shake'],
        ['bloomType', 'Glow on the beat'],
        ['wordFocus', 'Highlight current word'],
      ],
    },
  }
  const picture = $('#preset-picture')
  const typeStage = $('#type-stage')
  const titleFit = $('.type-fit')
  const titleField = $('#type-title')
  const measure = $('#type-measure')
  // Measure the same font and text as the field. Fit even a long title on a narrow screen.
  function fitTitle() {
    if (typeStage.hidden) return
    measure.textContent = titleField.value || titleField.placeholder
    const width = typeStage.clientWidth
    const natural = Math.ceil(measure.getBoundingClientRect().width + 4)
    const ratio = Math.min(1, (width * 0.88) / natural)
    titleFit.style.setProperty('--fit', ratio)
    titleField.style.width = Math.ceil(natural * ratio) + 'px'
  }
  new ResizeObserver(fitTitle).observe(typeStage)
  document.fonts.ready.then(fitTitle)
  $('#edit-title').addEventListener('click', () => {
    titleField.focus({ preventScroll: true })
    titleField.select()
  })
  titleField.addEventListener('input', fitTitle)
  titleField.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === 'Escape') titleField.blur()
  })
  titleField.addEventListener('blur', () => {
    if (!titleField.value.trim()) titleField.value = titleField.defaultValue
    fitTitle()
  })
  const compare = $('#compare')
  const original = $('#compare-effect')
  const contact = $('.contact')
  const catalog = $('#catalog')
  const categories = $$('.types button')
  let current = 'effects'
  let index = 0
  let thumbnails = []
  function originalState(show) {
    original.hidden = !show
    picture.setAttribute('aria-hidden', show)
    original.alt = show ? 'Original shot. Cream type and a red cassette against blue.' : ''
    compare.setAttribute('aria-pressed', show)
    $('span', compare).textContent = show ? 'Show effect' : 'Original'
  }
  function showItem(position) {
    const { items, prefix } = library[current]
    index = (position + items.length) % items.length
    const [key, name, description] = items[index]
    const still = current === 'effects'
    originalState(false)
    compare.hidden = picture.hidden = !still
    typeStage.hidden = current !== 'text'
    toggle.hidden = clip.hidden = still || current === 'text'
    if (current === 'text') {
      titleFit.dataset.style = key
      fitTitle()
    } else if (still) {
      picture.alt = name + '. ' + description
      picture.src = 'presets/' + key + '.webp'
    } else {
      clip.setAttribute('aria-label', name + ' preview, silent')
      clip.poster = 'presets/' + prefix + key + '.webp'
      clip.src = 'docs/gallery/' + prefix + key + '.mp4'
    }
    pressed(thumbnails, thumbnails[index])
    $('#preset-title').textContent = name
    refreshPlayback()
  }
  function chooseCategory(button) {
    pressed(categories, button)
    current = button.dataset.kind
    const { items, prefix, href, link } = library[current]
    catalog.href = 'docs/' + href
    catalog.firstChild.textContent = link + ' '
    thumbnails = items.map(([id, title], n) => {
      const tab = document.createElement('button')
      label(tab, title)
      if (current === 'text') {
        tab.dataset.style = id
        const sample = document.createElement('span')
        sample.setAttribute('aria-hidden', 'true')
        sample.textContent = 'Aa'
        tab.append(sample)
      } else {
        const thumb = new Image()
        thumb.alt = ''
        thumb.loading = 'lazy'
        thumb.src = 'presets/' + prefix + id + '.webp'
        tab.append(thumb)
      }
      tab.addEventListener('click', () => showItem(n))
      return tab
    })
    contact.replaceChildren(...thumbnails)
    showItem(0)
  }
  for (const button of categories) button.addEventListener('click', () => chooseCategory(button))
  $('.pager .next').addEventListener('click', () => showItem(index + 1))
  $('.pager .prev').addEventListener('click', () => showItem(index - 1))
  compare.addEventListener('click', () => originalState(original.hidden))
  arrows(contact)
  arrows($('.types'), true)
  chooseCategory(categories[0])

  arrows($('.directions-choose'))
  arrows($('.directions-parts'))

  // All answers share one grid row, sized by the longest text at this width.
  // Keep one open. Without scripts the headings and full answers are already readable.
  const answers = $('.answers')
  const topics = $$('h3', answers).map((heading, i) => {
    const panel = heading.nextElementSibling
    const button = document.createElement('button')
    button.append(...heading.childNodes)
    button.setAttribute('aria-controls', panel.id)
    button.addEventListener('click', () => showTopic(i))
    heading.append(button)
    return { button, panel }
  })
  function showTopic(i) {
    answers.style.setProperty('--answer-row', i + 2)
    topics.forEach(({ button, panel }, j) => {
      button.setAttribute('aria-expanded', i === j)
      button.setAttribute('aria-disabled', i === j)
      panel.inert = i !== j
    })
  }
  answers.classList.add('interactive')
  showTopic(0)

  // Native dialogs trap focus, restore it on close and respond to Esc.
  for (const dialog of $$('dialog')) {
    $('.close', dialog).addEventListener('click', () => dialog.close())
    dialog.addEventListener('click', (e) => {
      if (e.target !== dialog) return
      const rect = dialog.getBoundingClientRect()
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)
        dialog.close()
    })
    dialog.addEventListener('close', refreshPlayback)
  }
  const reel = $('#showreel')
  const video = $('video', reel)
  // Don't start the sample at full volume. Native controls stay available.
  try {
    video.volume = 0.62
  } catch {} // Some touch devices reserve this for the hardware buttons.
  const cuts = $('.cuts')
  const shots = $$('.cut-list button')
  const wave = $('.wave')
  const now = $('.current-shot')
  let selectedShot = -1
  let playheadFrame
  let resumeAfterDrag = false
  function showPlayhead() {
    const t = Math.min(12, video.currentTime)
    const index = shots.findLastIndex((shot) => Number(shot.dataset.time) <= t)
    if (index !== -1 && index !== selectedShot) {
      if (selectedShot !== -1) shots[selectedShot].removeAttribute('aria-current')
      shots[index].setAttribute('aria-current', 'time')
      now.textContent = shots[index].title
      selectedShot = index
    }
    wave.value = t
    wave.setAttribute('aria-valuetext', t.toFixed(1) + ' seconds, ' + now.textContent)
    cuts.style.setProperty('--position', (100 * t) / 12 + '%')
  }
  function followTime() {
    cancelAnimationFrame(playheadFrame)
    showPlayhead()
    if (reel.open && !video.paused && !video.ended) playheadFrame = requestAnimationFrame(followTime)
  }
  video.addEventListener('play', followTime)
  video.addEventListener('timeupdate', showPlayhead)
  video.addEventListener('seeking', showPlayhead)
  wave.addEventListener('input', () => {
    video.currentTime = wave.valueAsNumber
  })
  wave.addEventListener('pointerdown', (e) => {
    resumeAfterDrag = !video.paused
    wave.setPointerCapture(e.pointerId)
    video.pause()
  })
  wave.addEventListener('lostpointercapture', () => {
    if (resumeAfterDrag && reel.open) video.play().catch(() => {})
    resumeAfterDrag = false
  })
  shots.forEach((shot) =>
    shot.addEventListener('click', () => {
      video.currentTime = Number(shot.dataset.time)
      showPlayhead()
    }),
  )
  arrows($('.cut-list'))
  const formats = $$('.formats button')
  function showFormat(tall, time, play) {
    const name = tall ? 'media/portrait.mp4' : 'media/mixtape.mp4'
    reel.classList.toggle('tall', tall)
    pressed(formats, formats[Number(tall)])
    video.poster = tall ? 'media/sleeve.webp' : 'media/rewind.webp'
    const changed = video.getAttribute('src') !== name
    if (changed) {
      // Only load media after the visitor has opened this dialog. Paused
      // switches need metadata too, or the new picture stays on its poster.
      video.preload = 'auto'
      video.src = name
      video.load()
    }
    if (changed || Math.abs(video.currentTime - time) > 0.001) video.currentTime = time
    showPlayhead()
    if (play) video.play().catch(() => {}) // Native controls remain available.
  }
  formats.forEach((button) =>
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return
      showFormat(button.dataset.format === 'tall', Math.min(11.999, video.currentTime), !video.paused)
    }),
  )
  arrows($('.formats'))
  $$('[data-watch]').forEach((button) =>
    button.addEventListener('click', (e) => {
      if (!plainClick(e) || !reel.showModal) return
      e.preventDefault()
      reel.showModal()
      refreshPlayback()
      showFormat(e.currentTarget.href.endsWith('/portrait.mp4'), 0, true)
    }),
  )
  reel.addEventListener('close', () => {
    cancelAnimationFrame(playheadFrame)
    resumeAfterDrag = false
    video.pause()
    video.currentTime = 0
  })

  const viewport = $('.viewport')
  const large = $('img', viewport)
  const magnify = $('.magnify')
  let drag
  function updateScreenshot() {
    large.src = screenshot.src
    large.alt = screenshot.alt
  }
  for (const button of $$('[data-step]', lightbox)) {
    button.addEventListener('click', () => stepView(Number(button.dataset.step)))
  }
  lightbox.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey || drag) return
    if (event.target === viewport && lightbox.classList.contains('enlarged')) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    stepView(event.key === 'ArrowLeft' ? -1 : 1)
  })
  function zoom(enlarge, origin) {
    const box = large.getBoundingClientRect()
    const u = origin ? (origin.clientX - box.left) / box.width : 0.5
    const v = origin ? (origin.clientY - box.top) / box.height : 0.5
    lightbox.classList.toggle('enlarged', enlarge)
    magnify.setAttribute('aria-pressed', enlarge)
    label(magnify, enlarge ? 'Fit editor view' : 'Zoom in')
    viewport.scrollLeft = large.clientWidth * u - viewport.clientWidth / 2
    viewport.scrollTop = large.clientHeight * v - viewport.clientHeight / 2
  }
  $('#inspect').addEventListener('click', () => {
    if (!lightbox.showModal) return location.assign(screenshot.src)
    updateScreenshot()
    lightbox.showModal()
    zoomSurface.append(workspaceFilm)
    zoom(false)
    refreshPlayback()
  })
  magnify.addEventListener('click', () => zoom(!lightbox.classList.contains('enlarged')))
  viewport.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || e.pointerType === 'touch' || e.target !== large) return
    drag = { x: e.clientX, y: e.clientY, moved: false, left: viewport.scrollLeft, top: viewport.scrollTop }
    if (lightbox.classList.contains('enlarged')) {
      viewport.setPointerCapture(e.pointerId)
      viewport.classList.add('dragging')
    }
  })
  viewport.addEventListener('pointermove', (e) => {
    if (!drag || !viewport.hasPointerCapture(e.pointerId)) return
    const dx = drag.x - e.clientX
    const dy = drag.y - e.clientY
    if (Math.hypot(dx, dy) > 4) drag.moved = true
    viewport.scrollLeft = drag.left + dx
    viewport.scrollTop = drag.top + dy
  })
  viewport.addEventListener('lostpointercapture', () => viewport.classList.remove('dragging'))
  viewport.addEventListener('click', (e) => {
    if (!drag?.moved) zoom(!lightbox.classList.contains('enlarged'), e)
    drag = null
  })
  lightbox.addEventListener('close', () => {
    editorSurface.append(workspaceFilm)
    refreshFilm()
    drag = null
  })
})()
