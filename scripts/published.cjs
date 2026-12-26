const { createHash } = require('node:crypto')
const { parse, api, compare } = require('../src/release.js')

function verifyManifest(release, bytes) {
  if (
    bytes.length > 4096 ||
    createHash('sha256').update(bytes).digest('hex') !== release.hashes[release.names.checksums]
  ) {
    throw Error('Unexpected checksum file digest')
  }
  const expected = Object.entries(release.hashes)
    .filter(([name]) => name !== release.names.checksums)
    .map(([name, hash]) => hash + '  ' + name)
    .sort()
  const actual = bytes.toString('utf8').trimEnd().split(/\r?\n/).sort()
  if (actual.length !== expected.length || actual.some((line, i) => line !== expected[i])) {
    throw Error('Release assets disagree with SHA256SUMS.txt')
  }
}

async function resolveStable(floor, request = fetch) {
  const headers = { Accept: 'application/vnd.github+json' }
  if (process.env.GH_TOKEN) headers.Authorization = 'Bearer ' + process.env.GH_TOKEN
  const response = await request(api, { headers, signal: AbortSignal.timeout(20000), redirect: 'error' })
  if (!response.ok) throw Error('Could not read latest stable release (HTTP ' + response.status + ')')
  const release = parse(await response.json())
  if (compare(release.version, floor.version) < 0) throw Error('Refusing to downgrade the downloads')
  if (release.version === floor.version && release.ffmpeg !== floor.ffmpeg) {
    throw Error('The pinned FFmpeg source changed under the same version')
  }

  if (
    release.version === floor.version &&
    floor.manifestSha256 &&
    release.hashes[release.names.checksums] !== floor.manifestSha256
  ) {
    throw Error('The pinned release manifest changed under the same version')
  }

  // Validate the anonymous link visitors will use. Never send a token to an asset host.
  const manifest = await request(release.links.checksums, { signal: AbortSignal.timeout(20000) })
  if (!manifest.ok || Number(manifest.headers.get('content-length')) > 4096) {
    throw Error('Could not fetch public checksums (HTTP ' + manifest.status + ')')
  }
  verifyManifest(release, Buffer.from(await manifest.arrayBuffer()))
  return release
}

module.exports = { verifyManifest, resolveStable }
