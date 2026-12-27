const fs = require('node:fs')
const path = require('node:path')
const { execFileSync } = require('node:child_process')
const { files } = require('../src/release.js')
const { resolveStable } = require('./published.cjs')
const { linkDocs } = require('./link-docs.cjs')
const { assetLinker } = require('./asset-urls.cjs')
const config = require('../site.json')

const root = path.resolve(__dirname, '..')
const output = path.join(root, 'dist')
const docs = path.join(root, 'docs')
const run = (cwd, script) => execFileSync(process.execPath, [script], { cwd, stdio: 'inherit' })

function prepare(dir) {
  if (![output, path.join(docs, 'dist')].includes(dir)) throw Error('Unexpected output path')
  if (fs.existsSync(dir)) {
    if (fs.lstatSync(dir).isSymbolicLink() || fs.realpathSync(dir) !== dir) {
      throw Error('Refusing to replace a redirected build directory')
    }
    fs.rmSync(dir, { recursive: true })
  }
  fs.mkdirSync(dir)
}

function copy(source, target) {
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const file = path.join(source, entry.name)
    const dest = path.join(target, entry.name)
    if (entry.name.startsWith('.') || entry.isSymbolicLink()) throw Error('Unexpected file ' + file)
    if (entry.isDirectory()) {
      fs.mkdirSync(dest)
      copy(file, dest)
    } else if (entry.isFile()) {
      if (/\.(exe|msi|dll|pem|key|log)$/i.test(entry.name)) throw Error('Disallowed site file ' + file)
      fs.copyFileSync(file, dest)
    } else {
      throw Error('Unexpected file type ' + file)
    }
  }
}

async function build() {
  const pin = files(config.version, config.ffmpeg)
  const release = process.argv.includes('--live') ? await resolveStable(config) : pin
  console.log('Using ' + release.links.notes)
  prepare(path.join(docs, 'dist'))
  run(docs, 'check.mjs')
  prepare(output)
  copy(path.join(root, 'src'), output)
  fs.mkdirSync(path.join(output, 'docs'))
  copy(path.join(docs, 'dist'), path.join(output, 'docs'))
  linkDocs(path.join(output, 'docs'))
  const linkAssets = assetLinker(output)
  const fields = { ...release.links, version: 'v' + release.version, site: config.site }
  for (const name of ['index.html', 'docs/installation.html']) {
    const file = path.join(output, name)
    const html = fs.readFileSync(file, 'utf8').replace(/\{\{(\w+)\}\}/g, (_, key) => {
      if (!Object.hasOwn(fields, key)) throw Error('Unresolved field ' + key)
      return fields[key]
    })
    fs.writeFileSync(file, name === 'index.html' ? linkAssets(html) : html)
  }
  fs.writeFileSync(path.join(output, '.nojekyll'), '')
  run(root, 'scripts/check.cjs')
}

build().catch((err) => {
  console.error(err)
  process.exitCode = 1
})
