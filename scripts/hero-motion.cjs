const assert = require('node:assert/strict')

// Exercise the real homepage with only the browser playback policy changed.
async function checkHeroMotion(browser, url) {
  for (const saveData of [false, true]) {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
      reducedMotion: 'no-preference',
    })
    page.setDefaultTimeout(7000)
    let downloads = 0
    page.on('request', (request) => {
      if (request.url().endsWith('/loop.webm')) downloads++
    })
    await page.addInitScript((saveData) => {
      Object.defineProperty(navigator, 'connection', { value: { saveData } })
      window.coverAttempts = 0
      const play = HTMLMediaElement.prototype.play
      HTMLMediaElement.prototype.play = function () {
        if (!this.matches('.cover-loop')) return play.call(this)
        window.coverAttempts++
        return Promise.reject(new DOMException('Autoplay disabled', 'NotAllowedError'))
      }
    }, saveData)
    await page.goto(url)
    const waitForMotion = (state) =>
      page.waitForFunction(
        (state) =>
          ['.verbs span', '.cover-still'].every((selector) => {
            const el = document.querySelector(selector)
            const animation = el.getAnimations()[0]
            return (
              getComputedStyle(el).visibility === 'visible' &&
              animation?.playState === state &&
              animation.currentTime > 0
            )
          }),
        state,
      )
    await page.waitForSelector('.cover-loop[hidden]', { state: 'attached' })
    await waitForMotion('running')
    await page.tap('#motion')
    await waitForMotion('paused')
    await page.tap('#motion')
    await waitForMotion('running')
    assert.equal(await page.evaluate(() => window.coverAttempts), saveData ? 0 : 1)
    if (saveData) assert.equal(downloads, 0)

    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.waitForFunction(() => !document.querySelector('.hero').getAnimations({ subtree: true }).length)
    await page.close()
  }
  console.log('Mobile headline, cassette fallback and pause controls OK.')
}

module.exports = { checkHeroMotion }
