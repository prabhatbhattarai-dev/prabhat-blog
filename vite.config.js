import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { readdirSync, readFileSync } from 'node:fs'
import { basename, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const siteUrl = 'https://prabhat-blog.vercel.app'
const projectRoot = fileURLToPath(new URL('.', import.meta.url))

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

function readPostMetadata(fileName) {
  const raw = readFileSync(resolve(projectRoot, 'src/posts', fileName), 'utf8')
  const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  const fields = Object.fromEntries(
    (frontmatter?.[1] || '')
      .split(/\r?\n/)
      .map((line) => {
        const separator = line.indexOf(':')
        return separator < 0
          ? []
          : [line.slice(0, separator).trim(), line.slice(separator + 1).trim().replace(/^['"]|['"]$/g, '')]
      })
      .filter((entry) => entry.length === 2),
  )
  return {
    slug: basename(fileName, '.md'),
    title: fields.title || basename(fileName, '.md'),
    date: fields.date || '',
    excerpt: fields.excerpt || '',
  }
}

function formatPubDate(value) {
  if (!value) return ''
  const date = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Date(`${value}T00:00:00Z`)
    : new Date(value)
  return Number.isNaN(date.getTime()) ? '' : date.toUTCString()
}

function feedFiles() {
  return {
    name: 'blog-feed-files',
    generateBundle() {
      const posts = readdirSync(resolve(projectRoot, 'src/posts'))
        .filter((fileName) => fileName.endsWith('.md'))
        .map(readPostMetadata)
        .sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0))
      const items = posts.map((post) => `  <item>
    <title>${escapeXml(post.title)}</title>
    <link>${siteUrl}/blog/${post.slug}</link>
    <guid>${siteUrl}/blog/${post.slug}</guid>
    <pubDate>${formatPubDate(post.date)}</pubDate>
    <description>${escapeXml(post.excerpt)}</description>
  </item>`).join('\n')
      const urls = [
        `${siteUrl}/`,
        `${siteUrl}/blog`,
        `${siteUrl}/about`,
        ...posts.map((post) => `${siteUrl}/blog/${post.slug}`),
      ]
      this.emitFile({
        type: 'asset',
        fileName: 'rss.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>Prabhat Bhattarai — Blog</title>
  <link>${siteUrl}</link>
  <description>Engineering notes, web development, and photography from Kathmandu.</description>
  <language>en</language>
${items}
</channel></rss>`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`).join('\n')}
</urlset>`,
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), feedFiles()],
})
