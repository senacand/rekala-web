const { site } = require('../site.json')

const image = new URL('media/social.jpg', site).href
const alt = 'Rekala Studio on Windows. A red cassette beside the words “Edit videos in 2D & 3D.”'

function attribute(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

// The source templates already escape their document titles and descriptions.
// Only raw overrides (the homepage headline and the short docs summaries) need encoding.
function withSocialTags(html, file, { title, description } = {}) {
  const head = html.split('</head>', 1)[0]
  const heading = title
    ? attribute(title)
    : /<title>([^<]+)<\/title>/.exec(head)?.[1]?.replaceAll('"', '&quot;')
  const summary = description
    ? attribute(description)
    : /<meta name="description" content="([^"]+)">/.exec(head)?.[1]
  if (!heading || !summary || !head.includes('</title>')) throw Error('Missing page metadata in ' + file)
  const url = new URL(file.replace(/(^|\/)index\.html$/, '$1'), site)
  const type = url.pathname.endsWith('/') ? 'website' : 'article'
  const tags = `
  <link rel="canonical" href="${url.href}">
  <meta property="og:site_name" content="Rekala Studio">
  <meta property="og:type" content="${type}">
  <meta property="og:url" content="${url.href}">
  <meta property="og:title" content="${heading}">
  <meta property="og:description" content="${summary}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${attribute(alt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${heading}">
  <meta name="twitter:description" content="${summary}">
  <meta name="twitter:image" content="${image}">
  <meta name="twitter:image:alt" content="${attribute(alt)}">`
  return html.replace('</title>', () => '</title>' + tags)
}

module.exports = { withSocialTags }
