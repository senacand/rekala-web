// Exercise the actual Pages prefix. Only --live contacts the deployed site.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const { once } = require('node:events')
const { chromium } = require('playwright-core')
const { files, api, parse } = require('../src/release.js')
const { site } = require('../site.json')
const { checkHeroMotion } = require('./hero-motion.cjs')
const live = process.argv.includes('--live')
const demo = files('42.0.1', '9.9.1')
const sample = {
  tag_name: 'v' + demo.version,
  html_url: demo.links.notes,
  published_at: '2026-12-26T19:00:00Z',
  draft: false,
  prerelease: false,
  assets: Object.entries(demo.names).map(([key, name]) => ({
    name,
    state: 'uploaded',
    size: 100,
    digest: 'sha256:' + '1'.repeat(64),
    browser_download_url: demo.links[key],
  })),
}

async function run() {
  const server = live ? null : require('./serve.cjs')()
  let browser
  try {
    if (server) {
      server.listen(0, '127.0.0.1')
      await once(server, 'listening')
    }
    browser = await chromium.launch({ executablePath: process.env.PW_CHROME, headless: true })
    if (server) await checkHeroMotion(browser, 'http://127.0.0.1:' + server.address().port + '/')
    const pinned = fs.readFileSync('dist/index.html', 'utf8')
    const current = files(
      /data-release-version[^>]*>v([0-9.]+)</.exec(pinned)[1],
      /\/FFmpeg-([0-9.]+)-Windows-x64-Source\.zip/.exec(pinned)[1],
    )
    const errors = []
    for (const mode of live ? ['online'] : ['no-js', 'rate-limited', 'published']) {
      const page = await browser.newPage({
        javaScriptEnabled: mode !== 'no-js',
        viewport: mode === 'published' ? { width: 390, height: 844 } : { width: 1440, height: 920 },
        reducedMotion: 'reduce',
      })
      page.on('pageerror', (e) => errors.push(e.message))
      page.on('response', (res) => {
        if (res.status() >= 400 && res.url().startsWith(site)) errors.push(res.status() + ' ' + res.url())
      })
      let calls = 0
      if (!live) {
        await page.route('**/*', async (route) => {
          const url = route.request().url()
          if (url === api) {
            calls++
            return route.fulfill({
              status: mode === 'published' ? 200 : 429,
              headers: { 'access-control-allow-origin': '*' },
              json: sample,
            })
          }
          if (!url.startsWith(site)) {
            errors.push('Unexpected external request ' + url)
            return route.abort()
          }
          // Resolve URLs in the browser at the public address and serve them locally.
          const response = await route.fetch({
            url: 'http://127.0.0.1:' + server.address().port + '/' + url.slice(site.length),
          })
          return route.fulfill({ response })
        })
      }
      let target = current
      if (mode === 'published') target = demo
      if (live) {
        const latest = await page.request.get(api)
        if (latest.ok()) target = parse(await latest.json())
      }
      for (const path of ['', 'docs/installation.html']) {
        const response = await page.goto(site + path)
        assert.equal(response.status(), 200)
        if (mode === 'published' || live) {
          await page
            .locator('a[data-release="installer"][href="' + target.links.installer + '"]')
            .first()
            .waitFor({ state: 'attached', timeout: 9000 })
        }
        for (const [key, count] of Object.entries(
          path
            ? { installer: 1, checksums: 1, notes: 1 }
            : { installer: 2, checksums: 1, notes: 2, source: 1 },
        )) {
          const links = page.locator('a[data-release="' + key + '"]')
          assert.equal(await links.count(), count)
          for (let i = 0; i < count; i++)
            assert.equal(await links.nth(i).getAttribute('href'), target.links[key])
        }
        const versions = await page.locator('[data-release-version]').allTextContents()
        assert.deepEqual(versions, path ? [] : Array(2).fill('v' + target.version))
        if (!path) {
          assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), site)
          assert.equal(
            await page.locator('meta[property="og:image"]').getAttribute('content'),
            site + 'media/social.jpg',
          )
        }
      }
      if (!live) assert.equal(calls, mode === 'no-js' ? 0 : 2)
      const docs = await page.goto(site + 'docs/')
      assert.equal(docs.status(), 200)
      assert.equal(await page.locator('[data-site-header] a').first().getAttribute('href'), '../index.html')
      if (!live) {
        // Stop new requests and let pending media routes finish before closing their request context.
        await page.goto('about:blank')
        await page.unrouteAll({ behavior: 'wait' })
      }
      await page.close()
      console.log(mode, 'OK at', site, 'with v' + target.version)
    }
    assert.deepEqual(errors, [])
  } finally {
    await browser?.close()
    server?.close()
  }
}

run().catch((err) => {
  console.error(err)
  process.exitCode = 1
})
