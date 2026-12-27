const fs = require('node:fs')
const path = require('node:path')
const { createHash } = require('node:crypto')

// The CDN can keep scripts and styles for hours after a Pages update.
// Include only the file content in the cache key so unchanged files stay cached.
function assetLinker(root) {
  const urls = new Map()
  for (const name of fs.readdirSync(root).filter((name) => /\.(css|js)$/.test(name))) {
    const hash = createHash('sha256')
      .update(fs.readFileSync(path.join(root, name)))
      .digest('hex')
    urls.set(name, name + '?v=' + hash.slice(0, 12))
  }
  return (html) =>
    html.replace(/\b(href|src)="([\w.-]+\.(?:css|js))"/g, (match, attr, name) =>
      urls.has(name) ? attr + '="' + urls.get(name) + '"' : match,
    )
}

module.exports = { assetLinker }
