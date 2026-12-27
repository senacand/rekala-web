const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { linkDocs } = require('../scripts/link-docs.cjs')

test('the published manual refreshes changed assets without breaking its anchors or downloads', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rekala-docs-'))
  t.after(() => fs.rmSync(root, { recursive: true, force: true }))
  const file = path.join(root, 'assistant.html')
  const archive = '<a href="downloads/rekala-studio-skill.zip" download>'
  const link = '<a href="#install-the-rekala-studio-skill">'
  fs.writeFileSync(path.join(root, 'manual.css'), 'body{}')
  function build(script) {
    fs.writeFileSync(path.join(root, 'manual.js'), script)
    fs.writeFileSync(
      file,
      [
        '<a href="index.html" class="brand" aria-label="Rekala Studio Docs home"><span>Docs</span></a>',
        '<link rel="stylesheet" href="manual.css">',
        '<script defer src="manual.js"></script>',
        link + 'Install</a>',
        archive + 'Download</a>',
      ].join('\n'),
    )
    linkDocs(root)
    const html = fs.readFileSync(file, 'utf8')
    assert.ok(html.includes(archive) && html.includes(link))
    return {
      style: /href="manual\.css\?v=([a-f0-9]{12})"/.exec(html)[1],
      script: /src="manual\.js\?v=([a-f0-9]{12})"/.exec(html)[1],
    }
  }
  const original = build('first')
  assert.deepEqual(build('first'), original)
  const revised = build('second')
  assert.equal(revised.style, original.style)
  assert.notEqual(revised.script, original.script)
})
