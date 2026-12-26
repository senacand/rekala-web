// Local preview, including random access to MP4/WebM and large downloads.
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const { pipeline } = require('node:stream')
const base = fs.realpathSync(path.resolve(__dirname, '../dist'))
const types = {
  '.html': 'text/html; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.zip': 'application/zip',
  '.sha256': 'text/plain; charset=utf-8',
}
function serve(req, res) {
  const status = (code, msg) => {
    res.writeHead(code)
    res.end(msg)
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') return status(405, 'GET and HEAD only')
  let file
  try {
    const name = decodeURIComponent(new URL(req.url, 'http://localhost/').pathname)
    if (/[\\:\x00]/.test(name)) return status(400, 'Invalid path')
    file = path.resolve(base, '.' + name)
    if (fs.statSync(file).isDirectory()) file = path.join(file, 'index.html')
    file = fs.realpathSync(file)
    const rel = path.relative(base, file)
    if (rel.startsWith('..') || path.isAbsolute(rel)) return status(404, 'Not found')
  } catch {
    return status(404, 'Not found')
  }
  const { size } = fs.statSync(file)
  const suffix = path.extname(file).toLowerCase()
  const headers = {
    'Content-Type': types[suffix] || 'application/octet-stream',
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'no-cache',
    'X-Content-Type-Options': 'nosniff',
    'Cross-Origin-Resource-Policy': 'same-origin',
  }
  if (['.exe', '.zip', '.unitypackage', '.rekala', '.rekalafont', '.rekalalook', '.rekalascene', '.rekalamat', '.rekalapackage', '.py'].includes(suffix)) {
    headers['Content-Disposition'] = 'attachment; filename="' + path.basename(file) + '"'
  }
  const range = req.headers.range
  let start = 0,
    end = size - 1
  if (range) {
    const m = /^bytes=(\d*)-(\d*)$/.exec(range)
    if (m && (m[1] || m[2])) {
      if (m[1]) {
        start = Number(m[1])
        if (m[2]) end = Math.min(end, Number(m[2]))
      } else {
        start = Math.max(0, size - Number(m[2]))
      }
    } else start = size
    if (start > end) {
      res.setHeader('Content-Range', 'bytes */' + size)
      return status(416, 'Invalid range')
    }
    headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + size
  }
  res.writeHead(range ? 206 : 200, { ...headers, 'Content-Length': end - start + 1 })
  if (req.method === 'HEAD' || !size) return res.end()
  pipeline(fs.createReadStream(file, { start, end }), res, () => {})
}
module.exports = () => http.createServer(serve)
if (require.main === module) {
  const port = Number(process.env.PORT || 4179)
  const srv = module.exports()
  srv.listen(port, '127.0.0.1', () =>
    console.log('Rekala Studio  •  http://127.0.0.1:' + srv.address().port + '/'),
  )
}
