const postModules = import.meta.glob('../posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

function parseValue(value) {
  const trimmed = value.trim()

  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    try {
      const parsed = JSON.parse(trimmed)
      return Array.isArray(parsed) ? parsed.map(String) : []
    } catch {
      return trimmed
        .slice(1, -1)
        .split(',')
        .map((item) => item.trim().replace(/^['"]|['"]$/g, ''))
        .filter(Boolean)
    }
  }

  return trimmed.replace(/^(['"])(.*)\1$/, '$2')
}

function getReadTime(content) {
  const words = content.trim().split(/\s+/).filter(Boolean).length
  return `${Math.max(1, Math.ceil(words / 220))} min read`
}

function parsePost(raw, filePath) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  const frontmatter = {}
  const content = match ? match[2].trim() : raw.trim()

  if (match) {
    for (const line of match[1].split(/\r?\n/)) {
      const separator = line.indexOf(':')
      if (separator === -1) continue
      const key = line.slice(0, separator).trim()
      frontmatter[key] = parseValue(line.slice(separator + 1))
    }
  }

  const slug = filePath.split('/').pop().replace(/\.md$/, '')
  return {
    slug,
    title: frontmatter.title || slug.replaceAll('-', ' '),
    date: frontmatter.date || '',
    category: frontmatter.category || 'General',
    excerpt: frontmatter.excerpt || '',
    cover: frontmatter.cover || '',
    tags: Array.isArray(frontmatter.tags) ? frontmatter.tags : [],
    readTime: frontmatter.readTime || getReadTime(content),
    content,
  }
}

const posts = Object.entries(postModules)
  .map(([filePath, raw]) => parsePost(raw, filePath))
  .sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0))

export function getAllPosts() {
  return posts
}

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug)
}

export function getCategories() {
  return [...new Set(posts.map((post) => post.category))].sort((a, b) =>
    a.localeCompare(b),
  )
}

export function getTags() {
  return [...new Set(posts.flatMap((post) => post.tags))].sort((a, b) =>
    a.localeCompare(b),
  )
}

export function getHeadings(content) {
  const usedIds = new Set()
  return [...content.matchAll(/^(##|###)\s+(.+)$/gm)].map((match) => {
    const [, level, source] = match
    const text = source.replace(/`([^`]+)`/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    const baseId = text
      .toLowerCase()
      .trim()
      .replace(/[^\p{L}\p{N}\s-]/gu, '')
      .replace(/\s+/g, '-')
    let id = baseId
    let suffix = 2
    while (usedIds.has(id)) {
      id = `${baseId}-${suffix}`
      suffix += 1
    }
    usedIds.add(id)
    return {
      id,
      level: level.length,
      text,
      line: content.slice(0, match.index).split('\n').length,
    }
  })
}
