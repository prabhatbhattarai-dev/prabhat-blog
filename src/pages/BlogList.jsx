import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PostCard from '../components/PostCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { getAllPosts, getCategories } from '../utils/posts.js'

export default function BlogList() {
  const posts = getAllPosts()
  const categories = getCategories()
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const category = searchParams.get('category') || 'All'

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return posts.filter((post) => {
      const matchesCategory = category === 'All' || post.category === category
      const searchable = [post.title, post.excerpt, post.category, ...post.tags]
        .join(' ')
        .toLowerCase()
      return matchesCategory && (!normalizedQuery || searchable.includes(normalizedQuery))
    })
  }, [category, posts, query])

  function chooseCategory(nextCategory) {
    if (nextCategory === 'All') {
      setSearchParams({})
    } else {
      setSearchParams({ category: nextCategory })
    }
  }

  return (
    <>
      <header className="page-heading">
        <span className="eyebrow">The notebook</span>
        <h1>All posts</h1>
        <p>Experiments, lessons and observations from a life spent learning to build.</p>
      </header>

      <div className="blog-tools">
        <label className="sr-only" htmlFor="post-search">Search posts</label>
        <input
          className="search-input"
          id="post-search"
          type="search"
          placeholder="Search posts, topics, tags..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className="category-row" aria-label="Filter by category">
          {['All', ...categories].map((item) => (
            <button
              className={`category-pill${category === item ? ' active' : ''}`}
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => chooseCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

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
