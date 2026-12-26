const { test } = require('node:test')
const assert = require('node:assert/strict')
const { createHash } = require('node:crypto')
const { files, compare, parse, refresh, api } = require('../src/release.js')
const { verifyManifest, resolveStable } = require('../scripts/published.cjs')

const { planUpdate } = require('../scripts/release-sync.cjs')

function fixture(version = '0.11.0', ffmpeg = '8.2.1') {
  const { names, links } = files(version, ffmpeg)
  const checksums = Buffer.from(
    ['installer', 'portable', 'source']
      .map((key, index) => String(index + 1).repeat(64) + '  ' + names[key] + '\n')
      .join(''),
  )
  const release = {
    html_url: links.notes,
    tag_name: 'v' + version,
    draft: false,
    prerelease: false,
    published_at: '2026-12-26T20:00:00Z',
    assets: Object.entries(names).map(([key, name], index) => ({
      name,
      state: 'uploaded',
      size: key === 'checksums' ? checksums.length : 1000,
      digest:
        'sha256:' +
        (key === 'checksums'
          ? createHash('sha256').update(checksums).digest('hex')
          : String(index + 1).repeat(64)),
      browser_download_url: links[key],
    })),
  }
  return { release, checksums, links }
}

test('use the Windows workflow filenames at the tagged editor release', () => {
  const { links } = files('0.10.0', '8.1.4')
  const base = 'https://github.com/senacand/rekala-studio/releases/download/v0.10.0/'
  assert.equal(links.installer, base + 'Rekala-Studio-0.10.0-Windows-x64-Setup.exe')
  assert.equal(links.source, base + 'FFmpeg-8.1.4-Windows-x64-Source.zip')
  assert.equal(links.checksums, base + 'SHA256SUMS.txt')
  assert.ok(compare('0.10.0', '0.9.9') > 0)
  assert.ok(compare('0.10.10', '0.10.2') > 0)
  assert.equal(compare('0.10.0', '0.10.0'), 0)
})

test('skip drafts, prereleases, invalid tags, incomplete uploads and mismatched sources', () => {
  for (const mutate of [
    (r) => (r.draft = true),
    (r) => (r.prerelease = true),
    (r) => (r.published_at = null),
    (r) => (r.html_url = 'https://example.org'),
    (r) => (r.tag_name = 'v0.11.0-rc.1'),
    (r) => (r.tag_name = 'v0.11.1'),
    (r) => (r.tag_name = 'v0.11.0/redirect'),
    (r) => r.assets.pop(),
    (r) => r.assets.shift(),
    (r) => r.assets.splice(2, 1),
    (r) => r.assets.push(r.assets[2]),
    (r) => r.assets.push(r.assets[0]),
    (r) => (r.assets[0].size = 0),
    (r) => (r.assets[0].state = 'starter'),
    (r) => (r.assets[0].digest = null),
    (r) => (r.assets[0].browser_download_url = 'https://example.org/setup.exe'),
    (r) => (r.assets[2].browser_download_url += '?redirect=1'),
  ]) {
    const { release } = fixture()
    mutate(release)
    assert.throws(() => parse(release), Error, String(mutate))
  }
})

test('verify the public manifest against the GitHub digests', () => {
  const { release, checksums } = fixture()
  const record = parse(release)
  verifyManifest(record, checksums)
  assert.throws(() => verifyManifest(record, Buffer.from('other')), /digest/)
  record.hashes[record.names.installer] = 'a'.repeat(64)
  assert.throws(() => verifyManifest(record, checksums), /disagree/)
})

test('Pages validates the release without forwarding credentials to downloads', async () => {
  const { release, checksums, links } = fixture()
  const received = []
  const request = async (url, opts) => {
    received.push(url)
    if (url === api) {
      assert.equal(opts.redirect, 'error')
      return Response.json(release)
    }
    assert.equal(opts.headers?.Authorization, undefined)
    return new Response(checksums)
  }
  const result = await resolveStable(files('0.10.0', '8.1.4'), request)
  assert.deepEqual(result.links, links)
  assert.deepEqual(received, [api, links.checksums])
  await assert.rejects(resolveStable(files('1.0.0', '8.1.4'), request), /downgrade/)
  await assert.rejects(resolveStable(files('0.11.0', '8.1.4'), request), /pinned/)
  await assert.rejects(
    resolveStable(files('0.10.0', '8.1.4'), async () => new Response('', { status: 403 })),
    /HTTP 403/,
  )
})

function page() {
  const current = files('0.10.0', '8.1.4')
  const targets = { '[data-release-version]': [{ textContent: 'v0.10.0' }, { textContent: 'v0.10.0' }] }
  for (const [key, href] of Object.entries(current.links)) {
    targets['[data-release="' + key + '"]'] = key === 'installer' ? [{ href }, { href }] : [{ href }]
  }
  return { targets, querySelector: (s) => targets[s][0], querySelectorAll: (s) => targets[s] }
}

test('a newer version updates both buttons, both labels and companion links as a unit', async () => {
  const dom = page()
  const { release, links } = fixture()
  const applied = await refresh(dom, async (url, options) => {
    assert.equal(options.credentials, 'omit')
    assert.equal(options.referrerPolicy, 'no-referrer')
    assert.equal(url, api)
    return Response.json(release)
  })
  assert.equal(applied, true)
  for (const entry of dom.querySelectorAll('[data-release-version]'))
    assert.equal(entry.textContent, 'v0.11.0')
  for (const [key, url] of Object.entries(links)) {
    for (const a of dom.querySelectorAll('[data-release="' + key + '"]')) assert.equal(a.href, url)
  }
})

test('the manual follows releases without a version label or a matching SDK filename', async () => {
  const dom = page()
  dom.targets['[data-release-version]'] = []
  const { release, links } = fixture()
  assert.equal(await refresh(dom, async () => Response.json(release)), true)
  for (const key of ['installer', 'checksums', 'notes']) {
    assert.equal(dom.querySelector('[data-release="' + key + '"]').href, links[key])
  }
  assert.deepEqual(dom.querySelectorAll('[data-release-version]'), [])
  assert.equal(await refresh(dom, async () => Response.json(fixture('0.10.0').release)), false)
})

test('a blocked API, partial upload, invalid JSON or older version leaves all working links intact', async () => {
  const draft = fixture().release
  draft.draft = true
  const partial = fixture().release
  partial.assets.pop()
  for (const request of [
    async () => {
      throw new Error('offline')
    },
    async () => new Response('', { status: 429 }),
    async () => new Response('not JSON'),
    async () => Response.json(draft),
    async () => Response.json(partial),
    async () => Response.json(fixture('0.9.9').release),
    async () => Response.json(fixture('0.10.0').release),
  ]) {
    const dom = page(),
      original = structuredClone(dom.targets)
    assert.equal(await refresh(dom, request), false)
    assert.deepEqual(dom.targets, original)
  }
})

test('release automation pins a verified manifest once, then ignores duplicate and older events', async () => {
  const { release, checksums } = fixture()
  const request = async (url) => (url === api ? Response.json(release) : new Response(checksums))
  const pin = { version: '0.10.0', ffmpeg: '8.1.4' }
  const next = await planUpdate(pin, 'v0.11.0', request)
  assert.deepEqual(next, {
    version: '0.11.0',
    ffmpeg: '8.2.1',
    manifestSha256: createHash('sha256').update(checksums).digest('hex'),
  })
  assert.deepEqual(await planUpdate(pin, 'latest', request), next)
  assert.deepEqual(await planUpdate(pin, 'v0.10.1', request), next)
  assert.equal(await planUpdate(next, 'v0.11.0', request), null)
  assert.equal(await planUpdate(next, 'v0.10.1', assert.fail), null)
  for (const tag of ['stable', 'v0.11.0-beta.1', 'v0.11.0\nfoo', 'v1.0.0/unsafe', '']) {
    await assert.rejects(planUpdate(pin, tag, assert.fail), /stable release tag|Invalid version/)
  }
})

test('release automation waits for new public metadata and CDN files', async () => {
  const first = fixture('0.10.0', '8.1.4')
  const second = fixture()
  const waits = []
  let n = 0
  const request = async (url) => {
    if (url === api) {
      n++
      return Response.json(n === 1 ? first.release : second.release)
    }
    if (n === 2) return new Response('', { status: 404 })
    return new Response(n === 1 ? first.checksums : second.checksums)
  }
  const update = await planUpdate({ version: '0.10.0', ffmpeg: '8.1.4' }, 'v0.11.0', request, (ms) =>
    waits.push(ms),
  )
  assert.equal(update.version, '0.11.0')
  assert.deepEqual(waits, [5000, 15000])
})

test('an unavailable, incomplete or replaced release cannot change the website', async () => {
  const { release, checksums } = fixture()
  const pin = { version: '0.11.0', ffmpeg: '8.2.1' }
  const request = async (url) => (url === api ? Response.json(release) : new Response(checksums))
  const noWait = async () => {}
  await assert.rejects(planUpdate(pin, 'v0.11.1', request, noWait), /not yet visible/)
  const altered = { ...pin, manifestSha256: '0'.repeat(64) }
  await assert.rejects(planUpdate(altered, 'latest', request, noWait), /manifest changed/)
  release.assets.pop()
  await assert.rejects(planUpdate(pin, 'latest', request, noWait), /invalid release asset/)
  release.prerelease = true
  await assert.rejects(planUpdate(pin, 'latest', request, noWait), /published stable release/)
})
