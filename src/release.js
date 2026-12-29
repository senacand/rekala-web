// One contract for published releases, shared by the static build and the browser.
// Never follow arbitrary asset links or render release text as HTML.
;(() => {
  const repo = 'senacand/rekala-studio'
  const base = 'https://github.com/' + repo + '/releases'
  const feed = 'https://www.rekala.app/updates/v1/stable.json'
  const publicKey = 'hRLue7b3EwyGtpPBftXRxch9J3LgbletA/y/R0YKTU0='
  const semver = /^(?:0|[1-9]\d{0,7})\.(?:0|[1-9]\d{0,7})\.(?:0|[1-9]\d{0,7})$/

  function files(version, ffmpeg) {
    if (
      typeof version !== 'string' ||
      !semver.test(version) ||
      typeof ffmpeg !== 'string' ||
      !semver.test(ffmpeg)
    )
      throw Error('Expected x.y.z versions')
    const stem = 'Rekala-Studio-' + version + '-Windows-x64'
    const names = {
      installer: stem + '-Setup.exe',
      portable: stem + '-Portable.zip',
      source: 'FFmpeg-' + ffmpeg + '-Windows-x64-Source.zip',
      checksums: 'SHA256SUMS.txt',
    }
    const links = { notes: base + '/tag/v' + version }
    for (const [key, name] of Object.entries(names)) {
      links[key] = base + '/download/v' + version + '/' + name
    }
    return { version, ffmpeg, names, links }
  }

  function compare(a, b) {
    if (!semver.test(a) || !semver.test(b)) throw Error('Invalid version')
    const left = a.split('.').map(Number)
    const right = b.split('.').map(Number)
    for (let i = 0; i < 3; i++) {
      if (left[i] !== right[i]) return left[i] - right[i]
    }
    return 0
  }

  function decode(value, length) {
    if (typeof value !== 'string' || value.length > 128) throw Error('Invalid base64 value')
    const raw = atob(value)
    if (raw.length !== length || btoa(raw) !== value) throw Error('Invalid update signature')
    return Uint8Array.from(raw, (c) => c.charCodeAt(0))
  }

  // v1 signs compact UTF-8 JSON in release field order. Both the build and a
  // browser with stale HTML verify it before displaying any URLs.
  async function parse(document) {
    if (Object.keys(document).sort().join(',') !== 'release,signature') throw Error('Invalid update envelope')
    const signed = document.release
    const data = new TextEncoder().encode(JSON.stringify(signed))
    const key = await crypto.subtle.importKey('raw', decode(publicKey, 32), 'Ed25519', false, ['verify'])
    if (!(await crypto.subtle.verify('Ed25519', key, decode(document.signature, 64), data))) {
      throw Error('Invalid update signature')
    }
    if (
      signed.schema !== 1 ||
      signed.product !== 'app.rekala.Studio' ||
      signed.channel !== 'stable' ||
      !/^[a-f0-9]{40}$/.test(signed.revision)
    )
      throw Error('Invalid stable release')
    const release = files(signed.version, signed.ffmpeg)
    if (signed.notes !== release.links.notes) throw Error('Unexpected release URL')
    const hashes = {}
    for (const [id, name] of Object.entries(release.names)) {
      const file = signed.windows[id]
      if (
        file.url !== release.links[id] ||
        !Number.isSafeInteger(file.size) ||
        file.size < 1 ||
        file.size > 2 ** 31 ||
        !/^[a-f0-9]{64}$/.test(file.sha256)
      )
        throw Error('Invalid release asset ' + name)
      hashes[name] = file.sha256
      release.links[id] = file.url
    }
    return { ...release, hashes }
  }

  async function readFeed(response) {
    if (!response.ok || !response.body) throw Error('Update feed unavailable')
    const reader = response.body.getReader()
    const bytes = new Uint8Array(16384)
    let length = 0
    try {
      for (;;) {
        const chunk = await reader.read()
        if (chunk.done) break
        if (length + chunk.value.length > bytes.length) throw Error('Oversized update feed')
        bytes.set(chunk.value, length)
        length += chunk.value.length
      }
    } finally {
      reader.releaseLock()
    }
    return parse(JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes.subarray(0, length))))
  }

  async function refresh(doc, request) {
    // The manual links to a release without displaying its version.
    const notes = doc.querySelector('[data-release="notes"]')?.href
    const prefix = base + '/tag/v'
    if (!notes?.startsWith(prefix)) return false
    const pinned = notes.slice(prefix.length)
    if (!semver.test(pinned)) return false
    try {
      const response = await request(feed, {
        cache: 'no-cache',
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        redirect: 'error',
        signal: AbortSignal.timeout(4500),
      })
      if (!response.ok) return false
      const incoming = await readFeed(response)
      if (compare(incoming.version, pinned) <= 0) return false
      // Move every label, checksum and download together, only after validation.
      for (const [key, href] of Object.entries(incoming.links)) {
        for (const link of doc.querySelectorAll('[data-release="' + key + '"]')) link.href = href
      }
      for (const label of doc.querySelectorAll('[data-release-version]')) {
        label.textContent = 'v' + incoming.version
      }
      return true
    } catch {
      // The embedded release always works without this request.
      return false
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { feed, files, parse, compare, refresh, readFeed }
  } else if (location.origin === 'https://www.rekala.app') {
    void refresh(document, fetch)
  }
})()
