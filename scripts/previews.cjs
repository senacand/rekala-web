// Capture the actual local page. No retouching, network access or DOM replacement.
const { chromium } = require('playwright-core')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const timing = require('./tour-timing.json')
async function waitForShot(page, id) {
  const { lead, preview } = timing[id]
  await page.waitForFunction(
    ({ id, at }) =>
      document.querySelector('[data-view="' + id + '"][aria-pressed=true]') &&
      document.querySelector('#editor-clip.ready')?.currentTime >= at,
    { id, at: (lead + preview) / 30 },
    { timeout: 45000 },
  )
}
const source = pathToFileURL(path.resolve('dist/index.html')).href
async function shot(page, name, fullPage = false) {
  const file = 'previews/' + name + '.jpg'
  await page.screenshot({ path: file, type: 'jpeg', quality: 94, fullPage })
  console.log(file)
}
async function open(browser, width, height, dpr = 1) {
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: dpr,
    isMobile: dpr > 1,
    hasTouch: dpr > 1,
  })
  await page.goto(source)
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all(
      [...document.images]
        .filter((el) => el.getAttribute('src'))
        .map((el) => {
          el.loading = 'eager'
          return el.decode()
        }),
    )
  })
  await page.waitForTimeout(1120)
  return page
}
;(async () => {
  fs.mkdirSync('previews', { recursive: true })
  const browser = await chromium.launch({ executablePath: process.env.PW_CHROME, headless: true })
  try {
    const desktop = await open(browser, 1440, 1020)
    await shot(desktop, 'Desktop')
    await shot(desktop, 'Full-page', true)
    await desktop.locator('.watch').click()
    await desktop.waitForFunction(() => document.querySelector('#showreel video').currentTime > 0.66)
    await shot(desktop, 'Player')
    await desktop.keyboard.press('Escape')
    await desktop
      .locator('#editor')
      .evaluate((el) => el.scrollIntoView({ block: 'start', behavior: 'instant' }))
    await waitForShot(desktop, 'edit')
    await shot(desktop, 'Video-edit')
    await waitForShot(desktop, 'angle')
    await shot(desktop, '2D-canvas')
    await desktop.waitForSelector('[data-view=far][aria-pressed=true]')
    await desktop.locator('#inspect').click()
    await desktop.locator('#lightbox .viewport img').evaluate((el) => el.decode())
    await waitForShot(desktop, 'far')
    await shot(desktop, '3D')
    await desktop.keyboard.press('Escape')
    await desktop.waitForSelector('[data-view=vertical][aria-pressed=true]')
    await waitForShot(desktop, 'vertical')
    await shot(desktop, 'Vertical')
    if (process.argv.includes('--tour')) return
    for (const [id, name] of [
      ['presets', 'Presets'],
      ['agents', 'AI-workflow'],
    ]) {
      await desktop.click('#nav-links a[href="#' + id + '"]')
      await desktop.waitForTimeout(1100)
      if (id !== 'agents') {
        await shot(desktop, name)
        await desktop.click('[data-kind="text"]')
        await desktop.locator('#type-stage img').evaluate((el) => el.decode())
        await shot(desktop, 'Text-styles')
        continue
      }
      await desktop.waitForFunction(() => document.querySelector('#agent-video').currentTime > 2.62)
      await desktop.locator('.direction-play').click()
      await shot(desktop, name)
      await desktop.locator('[data-part=after]').click()
      await desktop.waitForFunction(() => !document.querySelector('#agent-video').seeking)
      await shot(desktop, 'AI-result')
      await desktop.locator('[data-reel=orbit]').click()
      await desktop.locator('[data-part=after]').click()
      await desktop.locator('.direction-still').evaluate((i) => i.decode())
      await shot(desktop, 'AI-orbit')
    }
    await desktop.close()
    const mobile = await open(browser, 390, 844, 2)
    await shot(mobile, 'Phone')
    await mobile.setViewportSize({ width: 430, height: 932 })
    await mobile.click('[data-kind="text"]')
    await mobile.locator('#type-stage img').evaluate((el) => el.decode())
    await mobile
      .locator('#presets')
      .evaluate((node) => node.scrollIntoView({ block: 'start', behavior: 'instant' }))
    await shot(mobile, 'Phone-text')
    await mobile.setViewportSize({ width: 390, height: 844 })
    await mobile
      .locator('#agents')
      .evaluate((el) => el.scrollIntoView({ block: 'start', behavior: 'instant' }))
    await mobile.waitForFunction(() => document.querySelector('#agent-video').currentTime > 2.7)
    await mobile.locator('.direction-play').click()
    await shot(mobile, 'Phone-AI')
    await mobile.close()
  } finally {
    await browser.close()
  }
})().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
