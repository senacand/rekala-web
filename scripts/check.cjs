// Static handoff audit. No network access or build system required.
const fs = require('node:fs')
const path = require('node:path')
const { files: releaseFiles } = require('../src/release.js')
const config = require('../site.json')
const assert = require('node:assert/strict')
const root = path.resolve(__dirname, '../dist')
const files = new Set(
  fs
    .readdirSync(root, { recursive: true, withFileTypes: true })
    .filter((item) => item.isFile())
    .map((item) => path.relative(root, path.join(item.parentPath, item.name)).replaceAll('\\', '/')),
)
const body = (f) => fs.readFileSync(path.join(root, f), 'utf8')
const issues = []
let count = 0
const pages = [...files].filter((f) => f.endsWith('.html'))
const fragments = new Map()
const previewTitles = new Set()
const previewDescriptions = new Set()
function checkPreview(file, doc) {
  const head = doc.split('</head>', 1)[0]
  const url = config.site + (file === 'index.html' ? '' : file === 'docs/index.html' ? 'docs/' : file)
  assert.deepEqual(
    [...head.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((m) => m[1]),
    [url],
    file,
  )
  const tags = new Map()
  for (const [, key, value] of head.matchAll(/<meta (?:property|name)="([^"]+)" content="([^"]*)"/g)) {
    assert.ok(!tags.has(key), file + ': duplicate ' + key)
    tags.set(key, value)
  }
  assert.equal(tags.get('og:url'), url, file)
  assert.equal(tags.get('og:site_name'), 'Rekala Studio', file)
  assert.equal(tags.get('og:type'), url.endsWith('/') ? 'website' : 'article', file)
  assert.equal(tags.get('og:image'), config.site + 'media/social.jpg', file)
  assert.equal(tags.get('twitter:card'), 'summary_large_image', file)
  for (const field of ['title', 'description', 'image', 'image:alt']) {
    const value = tags.get('og:' + field)
    assert.ok(value?.trim(), file + ': missing ' + field)
    assert.equal(tags.get('twitter:' + field), value, file + ': ' + field)
  }
  if (file === 'index.html') {
    assert.equal(tags.get('og:description'), tags.get('description'))
    assert.match(tags.get('description'), /AI assistant/)
  } else {
    assert.equal(
      tags.get('og:title'),
      /<title>([^<]+)<\/title>/.exec(head)[1].replaceAll('"', '&quot;'),
      file,
    )
  }
  previewTitles.add(tags.get('og:title'))
  previewDescriptions.add(tags.get('og:description'))
}
for (const f of pages) {
  const ids = [...body(f).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])
  fragments.set(f, new Set(ids))
  if (ids.length !== fragments.get(f).size) issues.push('Duplicate id in ' + f)
}
function link(f, ref) {
  if (ref.includes('{{')) return issues.push('Unresolved template value ' + ref)
  if (!ref || /^(mailto:|https?:|data:|tel:)/.test(ref)) return
  count++
  if (/^(javascript:|file:|[A-Za-z]:)/.test(ref) || ref.startsWith('/'))
    return issues.push(f + ' contains a non-portable path: ' + ref)
  const dest = new URL(ref, 'https://test.invalid/' + f)
  const target = decodeURIComponent(dest.pathname.slice(1))
  if (!files.has(target)) return issues.push(f + ' missing ' + target)
  if (
    dest.hash &&
    target.endsWith('.html') &&
    !fragments.get(target).has(decodeURIComponent(dest.hash.slice(1)))
  ) {
    issues.push(f + ' missing anchor ' + ref)
  }
}
for (const f of files) {
  if (f.endsWith('.html')) {
    const doc = body(f)
    checkPreview(f, doc)
    for (const m of doc.matchAll(/\s(?:href|src|data-src|poster|data-movie)="([^"]+)"/gi)) link(f, m[1])
    for (const m of doc.matchAll(/<img\s[^>]*>/gi))
      if (!m[0].includes('alt=')) issues.push('Missing alt on ' + f + ': ' + m[0].slice(0, 75))
    if (/\bmv[ ._-]?studio\b|\.mv(?:look|font|mat|scene|package)\b/i.test(doc))
      issues.push('Use the current product and file names in ' + f)
    if (f.startsWith('docs/')) {
      if (!doc.includes('data-site-header')) issues.push('Docs page missing product navigation: ' + f)
      const visible = doc.replace(/<[^>]+>/g, ' ')
      if (
        doc.includes('data-release-version') ||
        /\b(?:Rekala Studio|Creator SDK|Version|Rekala-Studio-Creator-)\s*v?\d+\.\d+\.\d+\b/i.test(visible)
      )
        issues.push('Remove the product version from the manual: ' + f)
    }
  }
  if (f.endsWith('.css')) {
    for (const m of body(f).matchAll(/url\(['"]?([^"')]+)['"]?\)/g)) link(f, m[1])
  }
  if (
    /\.(txt|html|js|css|svg|rekalalook|rekalascene)$/i.test(f) &&
    /\b[a-z]:[/\\](?:Users|Projects|Documents and Settings|Insecure Program Files)[/\\]/i.test(body(f))
  )
    issues.push('Check local identifiers in ' + f)
}
const html = body('index.html')
assert.ok(html.includes('href="https://github.com/senacand/rekala-studio"'))
assert.equal(previewTitles.size, pages.length, 'Each shared page needs its own title')
assert.equal(previewDescriptions.size, pages.length, 'Each shared page needs its own description')
link('index.html', 'media/social.jpg')
console.log('Checked canonical URLs and Open Graph and X previews for ' + pages.length + ' pages.')
const icons = body('icons.js')
for (const [, name] of html.matchAll(/data-icon="(.+?)"/g)) assert.ok(icons.includes('"' + name + '":'), name)
const navText = html.slice(html.indexOf('<main'), html.indexOf('<section class="agents'))
assert.doesNotMatch(navText, /\bAI\b|\bMCP\b|agentic|[Yy]ou.re the director/)
assert.ok(html.includes('href="samples/Mixtape.zip"'))
assert.ok(body('docs/downloads.html').includes('href="../samples/Mixtape-Plan.zip"'))
assert.ok(html.includes('Built for <em>AI workflows.</em>'))
assert.doesNotMatch(navText, /Video editor for Windows|class="eq"/i)
const agentText = html
  .slice(html.indexOf('<section class="agents'), html.indexOf('<section class="finish'))
  .replace(/<[^>]+>/g, ' ')
assert.doesNotMatch(agentText, /mixtape|cassette|demo|\bsix shots\b/i)
assert.match(agentText, /from the ground up/)
assert.match(navText, /Edit your footage/)
assert.match(navText, /build a scene from scratch/)
assert.doesNotMatch(html.slice(html.indexOf('<section class="finish')), /\b\d+(?:\.\d+)?\s*(?:Mi?B|Gi?B)\b/i)
for (const key of ['edit', 'orbit']) {
  for (const ext of ['.mp4', '.webp', '-after.webp']) link('index.html', 'media/direct-' + key + ext)
  assert.ok(html.includes('data-reel="' + key + '"'))
}
const tour = [...html.matchAll(/<button class="view" data-view="([^"]+)"/g)].map((m) => m[1])
assert.deepEqual(tour, ['edit', 'angle', 'far', 'vertical'])
assert.doesNotMatch(html, /<video id="editor-clip"[^>]*\bloop\b/)
for (const id of tour) {
  link('index.html', 'media/editor-' + id + '.mp4')
  link('index.html', 'media/' + id + '.webp')
}
const catalog = [
  ['catalogue', 'fx', 'effects'],
  ['joins', 'join', 'transitions'],
  ['motion', 'move', 'motion'],
]
let total = 0
for (const [page, prefix, key] of catalog) {
  const n = [...fragments.get('docs/' + page + '.html')].filter((id) => id.startsWith(prefix + '-')).length
  total += n
  assert.ok(n > 0 && html.includes('data-kind="' + key + '"'), key)
}
const current = /data-release-version[^>]*>v([0-9.]+)</.exec(html)?.[1]
const ffmpeg = /\/FFmpeg-([0-9.]+)-Windows-x64-Source\.zip/.exec(html)?.[1]
const release = releaseFiles(current, ffmpeg)
const manifest = JSON.parse(body('updates/v1/stable.json'))
assert.equal(manifest.release.version, current)
assert.equal(manifest.release.ffmpeg, ffmpeg)
assert.equal(
  body('updates/v1/stable.json'),
  fs.readFileSync(path.join(root, '../src/updates/v1/stable.json'), 'utf8'),
)
assert.ok(!body('release.js').includes('api.github.com'))
for (const [name, expected] of [
  ['index.html', { installer: 2, notes: 2, checksums: 1, source: 1 }],
  ['docs/installation.html', { installer: 1, checksums: 1, notes: 2 }],
]) {
  const page = body(name)
  assert.ok(!page.includes('{{') && !page.includes('Unsigned preview'))
  if (name === 'index.html') {
    assert.match(page, /src="release\.js\?v=[a-f0-9]{12}"/)
    assert.match(page, /src="app\.js\?v=[a-f0-9]{12}"/)
    assert.match(page, /href="style\.css\?v=[a-f0-9]{12}"/)
  } else assert.ok(page.includes('src="../release.js"'))
  for (const [key, times] of Object.entries(expected)) {
    assert.equal(
      page.split('href="' + release.links[key] + '" data-release="' + key + '"').length - 1,
      times,
      name + ': ' + key,
    )
  }
  for (const match of page.matchAll(/data-release-version[^>]*>([^<]+)</g))
    assert.equal(match[1], 'v' + current)
}
assert.ok(![...files].some((f) => f.startsWith('downloads/') || /\.(exe|dll|msi)$/i.test(f)))
assert.ok(files.has('.nojekyll'))
assert.ok(total >= 200, 'Check the catalog still supports the “hundreds” claim')
assert.match(html, /hundreds of built-in effects, text styles, transitions and motion presets/)
assert.doesNotMatch(html, /\d+ built-in|id="try"|trial-player|light-count|tour-caption|same timeline/)
for (const button of html.matchAll(/<button data-kind="[^"]+"[^>]*>(.*?)<\/button>/g))
  assert.doesNotMatch(button[1], /\d/)
assert.match(html, /data-kind="text"/)
assert.match(html, /id="type-title"/)
assert.doesNotMatch(body('app.js'), /Postcard\.zip|editor-timeline/)
link('index.html', 'docs/canvas.html#try-a-style')
link('index.html', 'docs/installation.html#linux')
assert.match(body('docs/installation.html'), /AppImage[\s\S]+Flatpak[\s\S]+Omarchy/)
for (const sample of ['Weekend', 'Road-Trip']) link('index.html', 'samples/' + sample + '.zip')
const credits = body('licenses/Media-credits.txt')
assert.match(credits, /Overcast.*Kevin MacLeod/)
assert.ok(credits.includes('https://creativecommons.org/licenses/by/4.0/'))
assert.ok(body('docs/assistant.html').includes('id="install-the-rekala-studio-skill"'))
assert.ok(body('docs/assistant.html').includes('id="give-the-assistant-the-studio-skill"'))
assert.equal((html.match(/0\.9\.8/g) || []).length, 0)
assert.doesNotMatch(html, /Portable ZIP|Portable\.zip|Turn music into motion|For Mixtape/i)
if (issues.length) {
  console.error(issues.slice(0, 20).join('\n'))
  throw Error(issues.length + ' issues')
}
console.log(
  files.size +
    ' files. ' +
    pages.length +
    ' HTML pages. ' +
    count +
    ' local references. All present with matching case.',
)
console.log('IDs, catalog counts, main controls, release links and local path checks passed.')
