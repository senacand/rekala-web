// Bridge the copy bundled with the homepage. The standalone manual stays independent.
const fs = require('node:fs')
const path = require('node:path')
const { createHash } = require('node:crypto')

// A CDN may keep the last manual and search index for hours after a Pages update.
// Include only the file content in the cache key so unchanged files stay cached.
function manualAssets(root) {
  const urls = new Map()
  for (const name of fs.readdirSync(root).filter((name) => /\.(css|js)$/.test(name))) {
    const hash = createHash('sha256')
      .update(fs.readFileSync(path.join(root, name)))
      .digest('hex')
    urls.set(name, name + '?v=' + hash.slice(0, 12))
  }
  return urls
}

function linkDocs(root) {
  const assets = manualAssets(root)
  let count = 0
  for (const name of fs.readdirSync(root).filter((name) => name.endsWith('.html'))) {
    const file = path.join(root, name)
    let html = fs.readFileSync(file, 'utf8')
    if (html.includes('data-site-header')) continue
    const logo =
      /<a href="index\.html" class="brand" aria-label="Rekala Studio Docs home">([\s\S]*?)<span>Docs<\/span><\/a>/
    if (!logo.test(html)) throw Error('Expected Rekala Studio Docs branding in ' + name)
    html = html.replace(
      logo,
      '<div class="brand" data-site-header><a href="../index.html" aria-label="Rekala Studio home" title="Rekala Studio home">$1</a><a href="index.html" aria-label="Documentation home"><span>Docs</span></a></div>',
    )
    html = html.replace(
      '<footer class="foot">',
      '<footer class="foot"><a href="../index.html">Rekala Studio home</a>',
    )
    if (name === 'installation.html') {
      html = html.replace(
        /<p>Run the Windows installer,.*?<\/p>\s*<p>If you received the app as a ZIP file,.*?<\/p>/,
        '<p><a href="{{installer}}" data-release="installer">Download the Windows installer</a> for Windows 11 or Windows 10 build 19043 or later. Run the installer, then open <strong>Rekala Studio</strong> from the Start menu.</p>' +
          '<p>The installer is unsigned. Before running it, compare its SHA-256 hash with the <a href="{{checksums}}" data-release="checksums">published checksums</a>. See the <a href="{{notes}}" data-release="notes">release notes</a> for details.</p>',
      )
      html = html.replace(
        'The Windows application is a separate download.',
        'You can get the <a href="../index.html#download">Windows application</a> on the Rekala Studio home page.',
      )
      html = html.replace(
        'If you’re updating from a ZIP file, extract it into a separate application folder.',
        'To update Rekala Studio, close the app and run the new installer.',
      )
      html = html.replace('</head>', '<script src="../release.js" defer></script>\n</head>')
      if (!html.includes('data-release="checksums"')) throw Error('Missing installer instructions')
    }
    if (name === 'downloads.html') {
      html = html.replace(
        '<p>Download practice scenes,',
        '<p><a href="../index.html#download">Download Rekala Studio for Windows</a> or try the <a href="../samples/Mixtape.zip" download>editable cassette demo</a>. Extract the demo ZIP, then choose <strong>File → Open project</strong> and select the <strong>Mixtape</strong> folder.</p>\n<p>For agents and automation, the <a href="../samples/Mixtape-Plan.zip" download>cassette demo plan</a> includes the JSON scene descriptions, the original model, the soundtrack and instructions for previewing the plan in a new project.</p>\n<p>Download practice scenes,',
      )
    }
    html = html.replace(/\b(href|src)="([\w.-]+\.(?:css|js))"/g, (match, attr, asset) =>
      assets.has(asset) ? attr + '="' + assets.get(asset) + '"' : match,
    )
    fs.writeFileSync(file, html)
    count++
  }
  console.log('Linked ' + count + ' local documentation pages.')
}
module.exports = { linkDocs }
