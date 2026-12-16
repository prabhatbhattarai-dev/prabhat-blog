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

function parseBoolean(value) {
  return ['true', 'yes', '1'].includes(String(value).toLowerCase())
}

function parseNumber(value) {
  const number = Number(value)
  return Number.isFinite(number) ? number : 0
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
    trending: parseBoolean(frontmatter.trending),
    featured: parseBoolean(frontmatter.featured),
    popularity: parseNumber(frontmatter.popularity || 0),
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
  ).map((name) => ({
    name,
    count: posts.filter((post) => post.category === name).length,
  }))
}

export function getTags() {
  return [...new Set(posts.flatMap((post) => post.tags))].sort((a, b) =>
    a.localeCompare(b),
  )
}

export function getAllTags() {
  return getTags()
}

export function getRelatedPosts(slug, limit = 3) {
  const current = getPostBySlug(slug)
  if (!current) return []

  const currentTags = new Set(current.tags)
  return posts
    .filter((post) => post.slug !== slug)
    .map((post) => ({
      post,
      score:
        (post.category === current.category ? 2 : 0) +
        post.tags.filter((tag) => currentTags.has(tag)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ post }) => post)
}

export function getTrendingPosts(limit = 3, excludeSlug = null, now = Date.now()) {
  return posts
    .filter((post) => !excludeSlug || post.slug !== excludeSlug)
    .map((post) => {
      const timestamp = Date.parse(post.date)
      const ageDays = Number.isFinite(timestamp)
        ? Math.max(0, (now - timestamp) / 86400000)
        : Number.POSITIVE_INFINITY
      const score =
        (post.trending ? 1000 : 0) +
        (post.featured ? 400 : 0) +
        post.popularity * 25 +
        Math.max(0, 200 - ageDays * 12) +
        post.tags.length * 5
      return { post, score }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ post }) => post)
}

export function getTrendingSlugs(limit = 5, now = Date.now()) {
  return new Set(getTrendingPosts(limit, null, now).map((post) => post.slug))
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
