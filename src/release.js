// One contract for published releases, shared by the static build and the browser.
// Never follow arbitrary asset links or render release text as HTML.
;(() => {
  const repo = 'senacand/rekala-studio'
  const base = 'https://github.com/' + repo + '/releases'
  const api = 'https://api.github.com/repos/' + repo + '/releases/latest'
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

  function parse(data) {
    if (
      data?.draft !== false ||
      data.prerelease !== false ||
      !data.published_at ||
      !Array.isArray(data.assets) ||
      !data.tag_name?.startsWith('v')
    ) {
      throw Error('Expected a published stable release')
    }
    const sources = data.assets.filter((a) => /^FFmpeg-[0-9.]+-Windows-x64-Source\.zip$/.test(a.name))
    if (sources.length !== 1) throw Error('Missing or ambiguous FFmpeg source')
    const release = files(data.tag_name.slice(1), sources[0].name.split('-')[1])
    if (release.links.notes !== data.html_url) throw Error('Unexpected release URL')
    const hashes = {}
    for (const [key, file] of Object.entries(release.names)) {
      const items = data.assets.filter((a) => a.name === file)
      const asset = items[0]
      if (
        items.length !== 1 ||
        asset.state !== 'uploaded' ||
        !Number.isSafeInteger(asset.size) ||
        asset.size <= 0 ||
        !/^sha256:[a-f0-9]{64}$/.test(asset.digest) ||
        asset.browser_download_url !== release.links[key]
      ) {
        throw Error('Missing or invalid release asset ' + file)
      }
      hashes[file] = asset.digest.slice(7)
    }
    return { ...release, hashes }
  }

  async function refresh(doc, request) {
    // The manual links to a release without displaying its version.
    const notes = doc.querySelector('[data-release="notes"]')?.href
    const prefix = base + '/tag/v'
    if (!notes?.startsWith(prefix)) return false
    const pinned = notes.slice(prefix.length)
    if (!semver.test(pinned)) return false
    try {
      const response = await request(api, {
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        redirect: 'error',
        signal: AbortSignal.timeout(4500),
      })
      if (!response.ok) return false
      const incoming = parse(await response.json())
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
    module.exports = { api, files, parse, compare, refresh }
  } else if (location.protocol === 'https:' && location.host === 'senacand.github.io') {
    void refresh(document, fetch)
  }
})()
