import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PostCard from '../components/PostCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { getAllPosts, getCategories, getTags } from '../utils/posts.js'
import { usePageMetadata } from '../utils/seo.js'

export default function BlogList() {
  const posts = getAllPosts()
  const categories = getCategories()
  const tags = getTags()
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const category = searchParams.get('category') || 'All'
  const tag = searchParams.get('tag') || 'All'
  const [sort, setSort] = useState('newest')
  usePageMetadata(
    'Blog — Prabhat Bhattarai',
    'Notes on web development, student life, technology, and photography from Kathmandu.',
  )

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    const filtered = posts.filter((post) => {
      const matchesCategory = category === 'All' || post.category === category
      const matchesTag = tag === 'All' || post.tags.includes(tag)
      const searchable = [post.title, post.excerpt, post.category, ...post.tags]
        .join(' ')
        .toLowerCase()
      return matchesCategory && matchesTag && (!normalizedQuery || searchable.includes(normalizedQuery))
    })
    return filtered.sort((a, b) => {
      if (sort === 'oldest') return (Date.parse(a.date) || 0) - (Date.parse(b.date) || 0)
      if (sort === 'quick') {
        return Number.parseInt(a.readTime, 10) - Number.parseInt(b.readTime, 10)
      }
      return (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0)
    })
  }, [category, posts, query, sort, tag])

  function chooseFilter(key, value) {
    const nextParams = new URLSearchParams(searchParams)
    if (value === 'All') nextParams.delete(key)
    else nextParams.set(key, value)
    setSearchParams(nextParams)
  }

  return (
    <>
      <header className="page-heading">
        <span className="eyebrow">The notebook</span>
        <h1>All posts</h1>
        <p>Experiments, lessons and observations from a life spent learning to build.</p>
      </header>

      <div className="blog-tools">
        <div className="blog-search-row">
          <label className="sr-only" htmlFor="post-search">Search posts</label>
          <input
            className="search-input"
            id="post-search"
            type="search"
            placeholder="Search posts, topics, tags..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <label className="sort-control">
            <span>Sort</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="quick">Quick read</option>
            </select>
          </label>
        </div>
        <div className="filter-group">
          <span className="filter-label">Category</span>
          <div className="category-row" aria-label="Filter by category">
            {['All', ...categories].map((item) => (
              <button
                className={`category-pill${category === item ? ' active' : ''}`}
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => chooseFilter('category', item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <span className="filter-label">Topic</span>
          <div className="category-row" aria-label="Filter by topic">
            {['All', ...tags].map((item) => (
              <button
                className={`category-pill${tag === item ? ' active' : ''}`}
                key={item}
                type="button"
                aria-pressed={tag === item}
                onClick={() => chooseFilter('tag', item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="result-count" aria-live="polite">
        {filteredPosts.length} {filteredPosts.length === 1 ? 'post' : 'posts'}
        {query && ` matching “${query}”`}
      </p>
      {filteredPosts.length ? (
        <div className="post-grid">
          {filteredPosts.map((post) => (
            <Reveal key={post.slug}>
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="empty-state">No posts found. Try a different search or category.</div>
      )}
    </>
  )
}
