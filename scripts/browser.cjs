// Real browser acceptance checks. No project or media is sent over the network.
const { chromium } = require('playwright-core')
const assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url')
const path = require('node:path')
const fs = require('node:fs')
const server = require('./serve.cjs')()
const { once } = require('node:events')

const local = pathToFileURL(path.resolve('dist/index.html')).href
const capture = process.env.CAPTURE === '1'
const issues = []
const tourTiming = require('./tour-timing.json')
const { checkHeroMotion } = require('./hero-motion.cjs')
async function save(page, id) {
  if (!capture) return
  fs.mkdirSync('work', { recursive: true })
  await page.waitForTimeout(250)
  await page.screenshot({ path: 'work/' + id + '.jpg', quality: 92 })
}
async function setup(browser, url, width, height, more = {}) {
  const p = await browser.newPage({ viewport: { width, height }, ...more })
  p.setDefaultTimeout(5000)
  p.on('console', (e) => {
    if (e.type() === 'error') issues.push(width + ' ' + e.text().slice(0, 180))
  })
  p.on('response', (r) => {
    if (r.status() >= 400) issues.push(r.status() + ' ' + r.url())
  })
  p.on('pageerror', (e) => issues.push(e.message))
  p.on('request', (r) => {
    if (!/^(?:https?:\/\/127\.0\.0\.1|file:|data:|blob:)/.test(r.url()))
      issues.push('External request ' + r.url())
  })
  await p.goto(url)
  await p.evaluate(() => document.fonts.ready)
  assert.ok(
    await p.evaluate(
      () => document.fonts.check('800 56px Jakarta') && document.fonts.check('italic 800 56px Jakarta'),
    ),
  )
  return p
}
const jump = (page, id) =>
  page.locator(id).evaluate((el) => el.scrollIntoView({ behavior: 'instant', block: 'center' }))
const playing = (page, selector) =>
  page.waitForFunction((sel) => {
    const el = document.querySelector(sel)
    return !el.paused && el.currentTime > 0 && el.videoWidth > 0
  }, selector)
const still = (page, selector) => page.waitForFunction((sel) => document.querySelector(sel).paused, selector)
const pressed = async (p, sel) => assert.equal(await p.locator(sel).getAttribute('aria-pressed'), 'true')
const loaded = (p, sel) => p.locator(sel).evaluate((el) => el.decode())
async function walkthrough(browser, url, mobile) {
  const p = await setup(browser, url, mobile ? 390 : 1440, mobile ? 844 : 900, {
    hasTouch: mobile,
    isMobile: mobile,
  })
  const prefix = mobile ? 'phone-' : 'desk-'
  await playing(p, '.cover-loop')
  await p.waitForSelector('.has-video')
  await p.click('#motion')
  await still(p, '.cover-loop')
  await p.click('#motion')
  await playing(p, '.cover-loop')
  if (mobile) {
    await p.tap('.menu-toggle')
    await p.waitForSelector('#nav-links.open')
    await p.keyboard.press('Escape')
    assert.equal(await p.locator('#nav-links').isVisible(), false)
  }
  await p.click('.watch')
  await playing(p, '#showreel video')
  await still(p, '.cover-loop')
  await p.evaluate(() => {
    const video = document.querySelector('#showreel video')
    video.pause()
    video.textTracks[0].mode = 'hidden'
  })
  await p.waitForFunction(() => document.querySelector('#showreel video').textTracks[0].cues?.length === 3)
  await p.click('[data-time="6"]')
  await p.waitForFunction(() => document.querySelector('#showreel video').currentTime === 6)
  await save(p, prefix + 'demo')
  await p.click('[data-format="tall"]')
  await p.waitForFunction(() => {
    const v = document.querySelector('#showreel video')
    return (
      v.videoWidth === 1080 &&
      v.videoHeight === 1920 &&
      v.paused &&
      v.readyState >= 2 &&
      Math.abs(v.currentTime - 6) < 0.035
    )
  })
  await save(p, prefix + 'portrait')
  await p.click('[data-format="wide"]')
  await p.waitForFunction(() => {
    const v = document.querySelector('#showreel video')
    return (
      v.videoWidth === 1920 &&
      v.videoHeight === 1080 &&
      v.paused &&
      v.readyState >= 2 &&
      Math.abs(v.currentTime - 6) < 0.035
    )
  })
  await p.locator('[data-time="6"]').focus()
  await p.keyboard.press('ArrowRight')
  await p.waitForFunction(() => document.querySelector('.current-shot').textContent === 'One more time')
  const r = await p.locator('.wave').boundingBox()
  await p.mouse.click(r.x + r.width * 0.3, r.y + r.height * 0.5)
  await p.waitForFunction(() => Math.abs(document.querySelector('#showreel video').currentTime - 3.6) < 0.09)
  await p.keyboard.press('Escape')
  await p.waitForSelector('#showreel', { state: 'hidden' })
  await still(p, '#showreel video')
  await playing(p, '.cover-loop')
  if (mobile) await p.tap('.menu-toggle')
  await p.click('#nav-links a[href="#editor"]')
  await p.waitForFunction(() => location.hash === '#editor')
  await p.waitForTimeout(800)
  await playing(p, '#editor-clip')
  await p.click('.editor-toolbar .editor-toggle')
  await still(p, '#editor-clip')
  await p.click('.editor-toolbar .editor-toggle')
  await playing(p, '#editor-clip')
  await pressed(p, '[data-view=edit]')
  assert.equal(await p.locator('.project-file').getAttribute('href'), 'samples/Weekend.zip')
  const [projectFile] = await Promise.all([p.waitForEvent('download'), p.locator('.project-file').click()])
  assert.equal(projectFile.suggestedFilename(), 'Weekend.zip')
  assert.equal(fs.statSync(await projectFile.path()).size, fs.statSync('dist/samples/Weekend.zip').size)
  if (!mobile) {
    await p.hover('#inspect')
    await p.click('.view-step.forward')
    await pressed(p, '[data-view="angle"]')
    await p.click('.view-step.back')
    await pressed(p, '[data-view="edit"]')
  }
  const tourHeight = await p.locator('#editor').evaluate((el) => el.offsetHeight)
  const tourOrder = ['edit', 'angle', 'far', 'vertical']
  assert.deepEqual(
    await p.locator('.tour .view').evaluateAll((items) => items.map((el) => el.dataset.view)),
    tourOrder,
  )
  async function finishView(next) {
    await p.locator('#editor-clip').evaluate((v) => {
      v.currentTime = v.duration - 0.2
    })
    await p.waitForSelector('[data-view="' + next + '"][aria-pressed="true"]')
    await p.waitForSelector('#editor-clip.ready')
    await playing(p, '#editor-clip')
    assert.equal(await p.locator('#editor-clip').getAttribute('src'), 'media/editor-' + next + '.mp4')
    assert.equal(
      await p.locator('#editor').evaluate((el) => el.offsetHeight),
      tourHeight,
      'Stable editor height',
    )
  }
  // End each actual video to check timing, independent of playback speed.
  for (const id of [...tourOrder.slice(1), 'edit']) await finishView(id)
  for (const id of ['far', 'angle', 'edit', 'vertical']) {
    await p.click('[data-view="' + id + '"]')
    await pressed(p, '[data-view="' + id + '"]')
    if (id === 'angle') {
      assert.equal(await p.locator('.project-file').getAttribute('href'), 'samples/Mixtape.zip')
      assert.ok(await p.locator('.play-project').isVisible())
    }
    await loaded(p, '#editor-photo')
    await playing(p, '#editor-clip')
    await p.waitForSelector('#editor-clip.ready')
    assert.equal(await p.locator('#editor-clip').getAttribute('src'), 'media/editor-' + id + '.mp4')
    const seconds = await p.locator('#editor-clip').evaluate((v) => v.duration)
    const { frames, lead, hold } = tourTiming[id]
    assert.ok(Math.abs(seconds * 30 - (lead + frames + hold)) < 1, id + ' playback duration')
    assert.ok(hold >= 24, id + ' needs a moment on the finished frame')
    assert.ok((await p.locator('#editor-photo').getAttribute('src')).endsWith(id + '.webp'))
  }
  await p.click('#inspect')
  await p.waitForSelector('#lightbox[open]')
  await p.waitForSelector('.zoom-media #editor-clip')
  await playing(p, '#editor-clip')
  await p.click('#lightbox .editor-toggle')
  await still(p, '#editor-clip')
  await p.click('#lightbox .editor-toggle')
  await playing(p, '#editor-clip')
  await loaded(p, '.viewport img')
  await p.click('#lightbox [data-step="1"]')
  await loaded(p, '.viewport img')
  assert.equal(await p.locator('#view-title').innerText(), 'Video edit')
  assert.equal(await p.locator('.shot-count').textContent(), '1 / 4')
  await playing(p, '#editor-clip')
  await finishView('angle')
  assert.equal(await p.locator('.shot-count').textContent(), '2 / 4')
  assert.equal(await p.locator('#view-title').innerText(), '2D canvas')
  assert.equal(
    await p.locator('.zoom-media img').getAttribute('alt'),
    await p.locator('#editor-photo').getAttribute('alt'),
  )
  await p.keyboard.press('ArrowLeft')
  await pressed(p, '[data-view=edit]')
  await p.keyboard.press('ArrowLeft')
  await loaded(p, '.viewport img')
  assert.equal(await p.locator('#view-title').innerText(), 'Vertical')
  await p.click('.magnify')
  await pressed(p, '.magnify')
  assert.ok(await p.locator('.viewport').evaluate((el) => el.scrollWidth > el.clientWidth))
  await p.click('#lightbox .close')
  await p.waitForSelector('#editor-surface #editor-clip')
  await p.click('.play-project')
  await playing(p, '#showreel video')
  await pressed(p, '[data-format="tall"]')
  await p.click('[data-format="wide"]')
  await playing(p, '#showreel video')
  await p.click('#showreel .close')
  await jump(p, '.lab')
  await still(p, '#editor-clip')
  await p.click('[data-kind="text"]')
  await pressed(p, '[data-kind="text"]')
  await jump(p, '.lab')
  const title = p.locator('#type-title')
  assert.equal(await title.inputValue(), 'Yosemite')
  assert.equal(await p.locator('#catalog').getAttribute('href'), 'docs/canvas.html#try-a-style')
  await p.click('#edit-title')
  assert.ok(
    await title.evaluate(
      (el) => el === document.activeElement && el.selectionEnd === el.value.length && el.selectionStart === 0,
    ),
  )
  await title.fill('A weekend by the water')
  await title.press('Enter')
  const styles = ['punch', 'soft', 'marker', 'clean', 'aqua', 'radio']
  assert.equal(await p.locator('.contact [data-style]').count(), styles.length)
  for (const style of styles) {
    const selector = '.contact [data-style="' + style + '"]'
    await p.click(selector)
    await pressed(p, selector)
    assert.equal(await p.locator('.type-fit').getAttribute('data-style'), style)
    assert.equal(await title.inputValue(), 'A weekend by the water')
    assert.ok(
      await title.evaluate((el) => el.getBoundingClientRect().width <= el.closest('#type-stage').clientWidth),
      'title too wide in ' + style,
    )
  }
  await p.locator('.contact button:last-child').press('ArrowRight')
  await pressed(p, '.contact button:first-child')
  await title.fill('W'.repeat(32))
  await title.press('Enter')
  assert.ok(await title.evaluate((el) => el.scrollWidth <= el.clientWidth + 3), 'long title clipped')
  await title.fill('')
  await title.press('Escape')
  assert.equal(await title.inputValue(), 'Yosemite')
  await save(p, prefix + 'text-styles')
  await still(p, '.cover-loop')
  const media = new Set()
  for (let kind of ['effects', 'motion', 'transitions']) {
    await p.click('[data-kind="' + kind + '"]')
    await pressed(p, '[data-kind="' + kind + '"]')
    assert.equal(await p.locator('.contact button').count(), 6)
    await jump(p, '.lab')
    for (let n = 0; n < 6; n++) {
      await p.locator('.contact button').nth(n).click()
      await loaded(p, '.contact button:nth-child(' + (n + 1) + ') img')
      if (kind === 'effects') {
        await loaded(p, '#preset-picture')
        media.add(await p.locator('#preset-picture').getAttribute('src'))
      } else {
        await playing(p, '#preset-clip')
        media.add(await p.locator('#preset-clip').getAttribute('src'))
      }
      if (n === 1) await save(p, prefix + kind)
    }
    await p.click('.next')
    await pressed(p, '.contact button:first-child')
    await p.click('.prev')
    await pressed(p, '.contact button:last-child')
    if (kind === 'effects') {
      await p.click('#compare')
      await pressed(p, '#compare')
      await loaded(p, '#compare-effect')
      await p.click('#compare')
    } else {
      await p.click('#preset-toggle')
      await still(p, '#preset-clip')
      await p.click('#preset-toggle')
      await playing(p, '#preset-clip')
    }
  }
  assert.equal(media.size, 18)
  await jump(p, '.direction-demos')
  await still(p, '#preset-clip')
  await playing(p, '#agent-video')
  await pressed(p, '[data-reel=edit]')
  const ai = p.locator('#agent-video')
  assert.equal(await p.locator('.get-directions').getAttribute('href'), 'samples/Road-Trip.zip')
  assert.ok(await p.locator('.get-directions').isVisible())
  assert.ok(await ai.evaluate((v) => v.muted))
  await p.click('.direction-play')
  await still(p, '#agent-video')
  await p.click('[data-part=prompt]')
  await p.waitForFunction(() => !document.querySelector('#agent-video').seeking)
  await pressed(p, '[data-part=prompt]')
  assert.equal(await p.locator('.direction-overlay').evaluate((el) => el.style.opacity), '1')
  assert.ok(
    await p
      .locator('.direction-quote')
      .innerText()
      .then((text) => text.includes('punchy zooms')),
  )
  await save(p, prefix + 'prompt')
  await p.keyboard.press('ArrowRight')
  await pressed(p, '[data-part=after]')
  await p.waitForFunction(() => !document.querySelector('#agent-video').seeking)
  assert.ok(await ai.evaluate((v) => v.currentTime > 6))
  await p.click('.direction-sound')
  assert.ok(await ai.evaluate((v) => !v.muted))
  await p.click('.direction-play')
  await playing(p, '#agent-video')
  await p.waitForFunction(
    () => document.querySelector('[data-reel=orbit]').getAttribute('aria-pressed') === 'true',
  )
  await playing(p, '#agent-video')
  assert.ok(await ai.evaluate((v) => v.src.endsWith('direct-orbit.mp4')))
  await p.click('[data-part=prompt]')
  await p.waitForFunction(() => document.querySelector('#agent-video').currentTime > 2.7)
  assert.ok(
    await p
      .locator('.direction-quote')
      .innerText()
      .then((t) => t.includes('headlights')),
  )
  await p.waitForFunction(
    () => document.querySelector('[data-part=after]').getAttribute('aria-pressed') === 'true',
  )
  await p.click('.direction-sound')
  assert.ok(await ai.evaluate((v) => v.muted))
  await p.click('.direction-replay')
  await pressed(p, '[data-part=before]')
  await playing(p, '#agent-video')
  await p.click('[data-reel=edit]')
  await playing(p, '#agent-video')
  assert.ok(await ai.evaluate((v) => v.src.endsWith('direct-edit.mp4')))
  await jump(p, '.lab')
  await still(p, '#agent-video')
  await jump(p, '.direction-demos')
  await playing(p, '#agent-video')
  const positions = () =>
    p.evaluate(() => [
      document.querySelector('.agents').offsetHeight,
      document.querySelector('.connect').getBoundingClientRect().top + scrollY,
    ])
  const before = await positions()
  for (const id of [1, 2, 0]) {
    const topic = p.locator('.answers h3 button').nth(id)
    await topic.click()
    assert.equal(await topic.getAttribute('aria-expanded'), 'true')
    assert.equal(await p.locator('.answers .answer:not([inert])').count(), 1)
    assert.equal(
      await p.locator('.answers .answer:not([inert])').getAttribute('id'),
      await topic.getAttribute('aria-controls'),
    )
    const now = await positions()
    assert.ok(
      now.every((v, i) => Math.abs(v - before[i]) < 1),
      'AI section changed height: ' + before + ' vs ' + now,
    )
    if (id === 1) await save(p, prefix + 'custom-motion')
  }
  await p.click('.nav-download')
  await p.waitForFunction(() => location.hash === '#download')
  await p.waitForTimeout(700)
  await save(p, prefix + 'bottom')
  const [dl] = await Promise.all([p.waitForEvent('download'), p.locator('.finish-copy p a').click()])
  assert.equal(dl.suggestedFilename(), 'Mixtape.zip')
  assert.equal(fs.statSync(await dl.path()).size, fs.statSync('dist/samples/Mixtape.zip').size)
  await p.close()
  console.log(
    prefix +
      'OK. Player, cuts, scrubbing, 4 editor recordings, both AI examples, six editable text styles, 18 effect, motion and transition previews, stable AI topics, sample and dialogs.',
  )
}
async function accessible(browser, url) {
  const p = await setup(browser, url, 1120, 720, { reducedMotion: 'reduce' })
  assert.equal(await p.locator('.cover-loop').getAttribute('src'), null)
  await p.keyboard.press('Tab')
  assert.equal(await p.evaluate(() => document.activeElement.className), 'skip')
  await p.keyboard.press('Enter')
  await p.click('[data-start-view=far]')
  await pressed(p, '[data-view=far]')
  assert.equal(await p.locator('.project-file').getAttribute('href'), 'samples/Mixtape.zip')
  await jump(p, '.direction-demos')
  assert.equal(await p.locator('#agent-video').getAttribute('src'), null)
  await p.click('[data-reel=orbit]')
  await p.click('[data-part=prompt]')
  assert.equal(await p.locator('.direction-overlay').evaluate((el) => el.style.opacity), '1')
  await p.click('[data-part=after]')
  assert.equal(await p.locator('.direction-still').getAttribute('src'), 'media/direct-orbit-after.webp')
  await p.click('.direction-play')
  await playing(p, '#agent-video')
  await jump(p, '.lab')
  await still(p, '#agent-video')
  await p.click('[data-kind=text]')
  await p.locator('#type-title').fill('Still water')
  await p.locator('#type-title').press('Enter')
  assert.equal(await p.inputValue('#type-title'), 'Still water')
  await p.click('[data-kind="motion"]')
  await still(p, '#preset-clip')
  await p.click('#preset-toggle')
  await playing(p, '#preset-clip')
  await p.evaluate(() => scrollTo(0, 0))
  await p.click('#motion')
  await playing(p, '.cover-loop')
  await p.click('.watch')
  await p.waitForSelector('#showreel[open]')
  await p.keyboard.press('Escape')
  assert.ok(await p.evaluate(() => document.activeElement.matches('.watch')))
  await p.close()
  console.log('Reduced motion and keyboard paths OK.')
}
async function assistantSetup(browser, url, width) {
  const p = await browser.newPage({ viewport: { width, height: 840 }, reducedMotion: 'reduce' })
  p.setDefaultTimeout(5000)
  await p.goto(url)
  await p.click('.connect [href="docs/assistant.html#install-the-rekala-studio-skill"]')
  await p.waitForURL('**/docs/assistant.html#install-the-rekala-studio-skill')
  const commands = p.locator('[data-terminal]')
  assert.deepEqual(await commands.locator('[data-copy-text]').allTextContents(), [
    'npx skills add senacand/rekala-studio',
    'claude plugin install rekala-studio --marketplace senacand/rekala-studio',
    'claude plugin marketplace add senacand/rekala-studio\nclaude plugin install rekala-studio@rekala',
  ])
  await p.evaluate(() => document.fonts.ready)
  assert.ok(
    await commands.locator('pre').evaluateAll((els) => els.every((el) => el.scrollWidth <= el.clientWidth)),
    'install commands fit without horizontal scrolling',
  )
  await p.goBack()
  await p.click('.connect [href="docs/assistant.html"]')
  await p.waitForURL('**/docs/assistant.html')
  await p.evaluate(() => document.fonts.ready)
  const top = p.locator('.assistant-setup')
  assert.ok(
    await top.evaluate(
      (el) =>
        el.getBoundingClientRect().bottom <= innerHeight &&
        document.documentElement.scrollWidth <= innerWidth,
    ),
    'both setup steps fit the first screen',
  )
  assert.equal(await top.locator('[download]').count(), 0)
  for (const part of ['connect-your-ai-app', 'install-the-rekala-studio-skill']) {
    const card = top.locator('a[href="#' + part + '"]')
    // Click the call to action itself. It used to be a separate download link.
    await card.locator('b').click()
    await p.waitForFunction((id) => {
      const y = document.getElementById(id).getBoundingClientRect().top
      return location.hash === '#' + id && y >= 48 && y < innerHeight
    }, part)
  }
  const archive = p.locator('a[download][href="downloads/rekala-studio-skill.zip"]')
  assert.equal(await archive.count(), 1)
  if (url.startsWith('file:')) {
    await archive.click()
    await p.waitForSelector('.local-file[open]')
    assert.equal(
      await p.locator('.local-path').textContent(),
      path.resolve('dist/docs/downloads/rekala-studio-skill.zip'),
    )
    await p.keyboard.press('Escape')
  } else {
    const [skill] = await Promise.all([p.waitForEvent('download'), archive.click()])
    assert.equal(skill.suggestedFilename(), 'rekala-studio-skill.zip')
    assert.equal(
      fs.statSync(await skill.path()).size,
      fs.statSync('dist/docs/downloads/rekala-studio-skill.zip').size,
    )
  }
  await p.goto(
    url.split('#')[0].replace(/index\.html$/, '') + 'docs/assistant.html#give-the-assistant-the-studio-skill',
  )
  await p.waitForFunction(() => {
    const y = document.querySelector('#install-the-rekala-studio-skill').getBoundingClientRect().top
    return y >= 48 && y < innerHeight
  })
  await p.keyboard.press('Control+k')
  for (const query of ['Rekala Look', 'Rekala Looks', '.rekalalook']) {
    await p.fill('#q', query)
    assert.equal(await p.locator('#match-0').getAttribute('href'), 'rekala-look.html')
    const highlights = await p.locator('#results mark').allTextContents()
    assert.ok(
      highlights.some((text) => /^rekala looks?$/i.test(text)),
      'Full name in results for ' + query,
    )
  }
  await p.close()
  console.log(
    'MCP setup, install commands, skill ZIP, section links and search results OK at ' + width + 'px.',
  )
}
async function responsive(browser, url) {
  const p = await setup(browser, url, 1280, 800, { reducedMotion: 'reduce' })
  const points = [
    320, 350, 351, 360, 375, 379, 380, 390, 414, 420, 421, 461, 510, 511, 560, 620, 700, 750, 751, 768, 810,
    820, 897, 925, 926, 955, 1024, 1140, 1141, 1200, 1280, 1366, 1440, 1536, 1680, 1920, 2560,
  ]
  for (const width of points) {
    await p.setViewportSize({ width, height: width < 620 ? 820 : Math.round(width * 0.65) })
    const problems = await p.evaluate(() => {
      const issues = []
      const demoHeights = [...document.querySelectorAll('.tour .view')].map((button) => {
        button.click()
        return document.querySelector('#editor').offsetHeight
      })
      if (new Set(demoHeights).size > 1) issues.push('Editor height changed between recordings')
      if (document.documentElement.scrollWidth > innerWidth) issues.push('Page is too wide.')
      for (const el of document.querySelectorAll(
        'h1,h2,button,.hero-actions,.nav-right,.actions,.inline,.footer-inner,.project-link,.play-project,.finish-copy,.edition,.direction-demos,.direction-quote,.view,.cover',
      )) {
        if (!el.offsetWidth || el.classList.contains('sr')) continue
        const box = el.getBoundingClientRect()
        if ((box.left < -0.5 || box.right > innerWidth + 0.5) && !el.classList.contains('view-step'))
          issues.push('Outside ' + el.className)
        if (
          el.scrollWidth - el.clientWidth > 3 &&
          el.matches('button,.hero-actions,.actions,.footer-inner,.edition,.connect')
        )
          issues.push(
            'Overflow ' +
              (el.className || el.title || el.outerHTML.slice(0, 50)) +
              ' ' +
              Math.round(el.scrollWidth - el.clientWidth),
          )
      }
      if (innerWidth > 750) {
        const art = document.querySelector('.artwork').getBoundingClientRect()
        const type = document.querySelector('h1 em').getBoundingClientRect()
        if (type.right > art.left + 0.05 * art.width)
          issues.push('Heading inside tape ' + (type.right - (art.left + 0.05 * art.width)).toFixed(1))
      }
      return issues
    })
    if (problems.length) issues.push(width + ': ' + problems.join(', '))
  }
  await p.close()
  console.log('Checked ' + points.length + ' widths from 320 to 2560.')
}
;(async () => {
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const url = 'http://127.0.0.1:' + server.address().port + '/'
  const testRange = await fetch(url + 'media/mixtape.mp4', { headers: { Range: 'bytes=1000-1079' } })
  assert.equal(testRange.status, 206)
  assert.equal((await testRange.arrayBuffer()).byteLength, 80)
  const browser = await chromium.launch({ executablePath: process.env.PW_CHROME, headless: true })
  try {
    await assistantSetup(browser, url, 1440)
    await assistantSetup(browser, local, 390)
    await checkHeroMotion(browser, url)
    await responsive(browser, url)
    await accessible(browser, local)
    await walkthrough(browser, url, false)
    await walkthrough(browser, local, true)
    assert.deepEqual(issues, [])
    console.log('All browser checks passed on ' + browser.version() + '.')
  } finally {
    await browser.close()
    if (issues.length) console.error(issues.slice(0, 30))
  }
})()
  .catch((e) => {
    console.error(e)
    process.exitCode = 1
  })
  .finally(() => server.close())
