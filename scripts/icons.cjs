const fs = require('fs'),
  path = require('path')
const library = process.argv[2]
const icons = {}
const html = fs.readFileSync('src/index.html', 'utf8')
for (const [, key] of html.matchAll(/data-icon="([^"]+)"/g)) {
  const n = { mcp: 'workflow', 'panels-left-bottom': 'fold-horizontal' }[key] || key
  const file = fs.readFileSync(path.resolve(library, n + '.svg'), 'utf8')
  icons[key] = file
    .slice(file.indexOf('<svg'))
    .split('\n')
    .map((v) => v.trim())
    .join(' ')
}
fs.writeFileSync(
  'src/icons.js',
  `// Lucide ISC. See licenses/Lucide-LICENSE.txt
{
 const icons=${JSON.stringify(icons, null, 2)}
 document.querySelectorAll('[data-icon]').forEach(el=>{
   el.setAttribute('aria-hidden','true')
   el.innerHTML=icons[el.dataset.icon]
 })
}\n`,
)
