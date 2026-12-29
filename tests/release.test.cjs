const test = require('node:test')
const assert = require('node:assert/strict')
const { files, parse, compare, refresh, readFeed, feed } = require('../src/release.js')
const { verifyManifest, resolveStable } = require('../scripts/published.cjs')
const document = require('../src/updates/v1/stable.json')
const { version, ffmpeg, windows } = document.release
const current = files(version, ffmpeg)
const checksums =
  Object.entries(current.names)
    .filter(([k]) => k !== 'checksums')
    .sort((a, b) => a[1].localeCompare(b[1]))
    .map(([k, name]) => windows[k].sha256 + '  ' + name)
    .join('\n') + '\n'

test('static HTML and the web client read the signed release and companion downloads', async () => {
  assert.deepEqual((await resolveStable()).links, current.links)
  assert.deepEqual((await readFeed(Response.json(document))).links, current.links)
  assert.equal(feed, 'https://www.rekala.app/updates/v1/stable.json')
  assert.equal(compare('0.10.1', '0.9.20'), 1)
  assert.throws(() => files('0.0.1-preview', ffmpeg))
})
test('reject mutations to installer, accompanying files and version, or unsigned inputs', async () => {
  for (const change of [
    (d) => delete d.signature,
    (d) => {
      d.signature = 'bad'
    },
    (d) => {
      d.release.windows.installer.url = 'https://invalid.example/setup.exe'
    },
    (d) => {
      d.release.windows.installer.sha256 = '0'.repeat(64)
    },
    (d) => {
      d.release.windows.checksums.size++
    },
    (d) => {
      d.release.version = '1.0.0'
    },
    (d) => {
      d.release.channel = 'nightly'
    },
    (d) => {
      delete d.release.windows.source
    },
    (d) => {
      d.release.notes += '/another'
    },
    (d) => {
      d.extra = 'surprise'
    },
  ]) {
    const tampered = structuredClone(document)
    change(tampered)
    await assert.rejects(parse(tampered))
  }
  await assert.rejects(readFeed(new Response(' '.repeat(16385))), /Oversized/)
})
test('Pages checks only the anonymous checksum file named by the verified feed', async () => {
  const checked = await resolveStable(async (url, init) => {
    assert.equal(url, windows.checksums.url)
    assert.equal(init.headers?.Authorization, undefined)
    return new Response(checksums)
  })
  assert.equal(checked.version, version)
  assert.throws(() => verifyManifest(checked, Buffer.from('other')))
  await assert.rejects(resolveStable(async () => new Response(' '.repeat(4097))))
  await assert.rejects(resolveStable(async () => new Response('', { status: 403 })))
})
function page(v = '0.0.0') {
  const current = files(v, ffmpeg)
  const targets = { '[data-release-version]': [{ textContent: 'v' + v }, { textContent: 'v' + v }] }
  for (const [key, href] of Object.entries(current.links)) {
    targets['[data-release="' + key + '"]'] = key === 'installer' ? [{ href }, { href }] : [{ href }]
  }
  return { targets, querySelector: (s) => targets[s][0], querySelectorAll: (s) => targets[s] }
}

test('a newer signed feed updates both buttons, the labels and help links together', async () => {
  const dom = page()
  const applied = await refresh(dom, async (url, options) => {
    assert.equal(url, feed)
    assert.equal(options.credentials, 'omit')
    assert.equal(options.referrerPolicy, 'no-referrer')
    assert.equal(options.redirect, 'error')
    return Response.json(document)
  })
  assert.equal(applied, true)
  for (const entry of dom.querySelectorAll('[data-release-version]'))
    assert.equal(entry.textContent, 'v' + version)
  for (const [key, url] of Object.entries(current.links)) {
    for (const link of dom.querySelectorAll('[data-release="' + key + '"]')) assert.equal(link.href, url)
  }
  const help = page()
  help.targets['[data-release-version]'] = []
  assert.ok(await refresh(help, async () => Response.json(document)))
  assert.equal(help.querySelector('[data-release="installer"]').href, windows.installer.url)
})
test('failed fetch, unsigned data or a replay leave every working link intact', async () => {
  for (const call of [
    async () => {
      throw Error('offline')
    },
    async () => Response.json({ release: document.release }),
    async () => new Response('not JSON'),
    async () => Response.json(document),
  ]) {
    const dom = page('999.0.0')
    const before = structuredClone(dom.targets)
    assert.equal(await refresh(dom, call), false)
    assert.deepEqual(dom.targets, before)
  }
})
