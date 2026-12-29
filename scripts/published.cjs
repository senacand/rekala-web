const { createHash } = require('node:crypto')
const { readFileSync } = require('node:fs')
const path = require('node:path')
const { parse } = require('../src/release.js')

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

async function resolveStable(request) {
  const bytes = readFileSync(path.join(__dirname, '../src/updates/v1/stable.json'))
  if (bytes.length > 16384) throw Error('Oversized update feed')
  const release = await parse(JSON.parse(bytes))
  // Only the Pages build checks the public file. No GitHub API or token.
  if (request) {
    const response = await request(release.links.checksums, { signal: AbortSignal.timeout(20000) })
    if (!response.ok || !response.body) throw Error('Could not fetch public checksums')
    let length = 0
    const parts = []
    for await (const chunk of response.body) {
      length += chunk.length
      if (length > 4096) throw Error('Unexpected checksum file size')
      parts.push(chunk)
    }
    verifyManifest(release, Buffer.concat(parts))
  }
  return release
}

module.exports = { verifyManifest, resolveStable }
