// Check the public editor release before a job with website write access can run.
// This process has no deploy key. It only returns the three fields the publisher needs.
const { setTimeout: delay } = require('node:timers/promises')
const { appendFileSync } = require('node:fs')
const { compare } = require('../src/release.js')
const { resolveStable } = require('./published.cjs')

async function planUpdate(config, tag, request = fetch, pause = delay) {
  // The tag is a freshness check only. Links always come from GitHub's latest stable release.
  if (tag !== 'latest') {
    if (typeof tag !== 'string' || !tag.startsWith('v')) throw Error('Expected a stable release tag')
    if (compare(tag.slice(1), config.version) < 0) return null
  }
  const waits = [5000, 15000, 30000, 60000]
  for (let attempt = 0; ; attempt++) {
    try {
      const release = await resolveStable(config, request)
      if (tag !== 'latest' && compare(release.version, tag.slice(1)) < 0) {
        throw Error('The published tag is not yet visible as the latest stable release')
      }
      const { version, ffmpeg } = release
      const manifestSha256 = release.hashes[release.names.checksums]
      if (version === config.version && manifestSha256 === config.manifestSha256) return null
      return { version, ffmpeg, manifestSha256 }
    } catch (error) {
      // The release event can arrive before the API and asset CDN agree.
      if (attempt === waits.length) throw error
      await pause(waits[attempt])
    }
  }
}

if (require.main === module) {
  planUpdate(require('../site.json'), process.argv[2])
    .then((update) => {
      if (!update) {
        console.log('The website already tracks the latest verified release.')
        return
      }
      console.log('Verified Rekala Studio ' + update.version + ' and FFmpeg ' + update.ffmpeg)
      if (process.env.GITHUB_OUTPUT) {
        appendFileSync(process.env.GITHUB_OUTPUT, 'update=' + JSON.stringify(update) + '\n')
      }
    })
    .catch((error) => {
      console.error(error.message)
      process.exitCode = 1
    })
}

module.exports = { planUpdate }
