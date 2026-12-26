const { chromium } = require('playwright-core')
const { once } = require('node:events')
const axe = require('axe-core').source
const server = require('./serve.cjs')()
const seen = new Set()
const uncertain = new Set()
let tests = 0
async function check(p, view) {
  const results = await p.evaluate(async () => {
    const results = await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
      resultTypes: ['violations', 'incomplete'],
    })
    return {
      violations: results.violations.map((v) => [
        v.id,
        v.nodes.map((n) => [n.target.join(','), n.failureSummary]),
      ]),
      incomplete: results.incomplete.map((v) => [v.id, v.nodes.map((n) => n.target.join(','))]),
    }
  })
  tests++
  for (const [rule, nodes] of results.violations) {
    for (const [el, problem] of nodes) {
      const key = rule + ' ' + el
      if (!seen.has(key)) console.log(view, key, problem.slice(0, 300))
      seen.add(key)
    }
  }
  for (const [id, nodes] of results.incomplete) uncertain.add(id + ' ' + nodes.join(', '))
}
;(async () => {
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const browser = await chromium.launch({ executablePath: process.env.PW_CHROME, headless: true })
  try {
    for (const width of [1440, 390]) {
      const p = await browser.newPage({ viewport: { width, height: 840 }, reducedMotion: 'reduce' })
      await p.goto('http://127.0.0.1:' + server.address().port + '/')
      await p.addScriptTag({ content: axe })
      await p.evaluate(() => document.fonts.ready)
      await check(p, 'page ' + width)
      if (width < 720) {
        await p.click('.menu-toggle')
        await check(p, 'menu ' + width)
        await p.keyboard.press('Escape')
      }
      await p.click('.watch')
      await p.waitForSelector('#showreel[open]')
      await p.evaluate(() => document.querySelector('#showreel video').pause())
      await check(p, 'video ' + width)
      await p.click('#showreel .close')
      await p.click('#inspect')
      await check(p, 'screenshot ' + width)
      await p.click('#lightbox .close')
      await p.click('[data-kind="text"]')
      await p.click('#edit-title')
      await check(p, 'text presets ' + width)
      await p.keyboard.press('Enter')
      await p.click('[data-kind="motion"]')
      await p.locator('.answers h3 button').nth(1).click()
      await check(p, 'controls ' + width)
      await p.click('[data-part="prompt"]')
      await check(p, 'prompt ' + width)
      await p.click('[data-reel="orbit"]')
      await p.click('[data-part="after"]')
      await check(p, 'camera ' + width)
      await p.click('.connect [href="docs/assistant.html"]')
      await p.waitForURL('**/docs/assistant.html')
      await p.addScriptTag({ content: axe })
      await p.evaluate(() => document.fonts.ready)
      await check(p, 'assistant setup ' + width)
      await p.close()
    }
  } finally {
    await browser.close()
  }
  console.log(tests + ' axe scans, ' + seen.size + ' violations.')
  if (uncertain.size)
    console.log(
      'Check manually:',
      [...uncertain].map((s) => s.slice(0, 135)),
    )
  if (seen.size) process.exitCode = 1
})()
  .catch((e) => {
    console.error(e)
    process.exitCode = 1
  })
  .finally(() => server.close())
