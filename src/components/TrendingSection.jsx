import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getTrendingPosts } from '../utils/posts.js'
import RelativeTime from './RelativeTime.jsx'

export default function TrendingSection({ excludeSlug = null }) {
  const [now, setNow] = useState(() => Date.now())
  const trending = useMemo(
    () => getTrendingPosts(3, excludeSlug, now),
    [excludeSlug, now],
  )

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setNow(Date.now())
    }, 60000)
    return () => window.clearInterval(intervalId)
  }, [])

  if (!trending.length) return null

  return (
    <section className="trending-section" aria-labelledby="trending-heading">
      <div className="trending-head">
        <div>
          <span className="trending-kicker">
            <span className="live-dot" aria-hidden="true" />
            AUTO-UPDATED
          </span>
          <h2 className="trending-title" id="trending-heading">Trending now</h2>
        </div>
        <Link className="trending-all" to="/blog?sort=trending">
          View all trending →
        </Link>
      </div>
      <div className="trending-grid">
        {trending.map((post, index) => (
          <Link className="trending-card" key={post.slug} to={`/blog/${post.slug}`}>
            <div className="trending-card-top">
              <span className="trending-rank">{String(index + 1).padStart(2, '0')}</span>
              <span className="trending-badge">TRENDING</span>
            </div>
            {post.cover && (
              <div className="trending-cover">
                <img src={post.cover} alt="" loading="lazy" />
              </div>
            )}
            <div className="trending-card-body">
              <div className="post-card-meta">
                <span className="category-badge">{post.category}</span>
                <RelativeTime date={post.date} />
                <span>{post.readTime}</span>
              </div>
              <h3>{post.title}</h3>
              {post.excerpt && <p>{post.excerpt}</p>}
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
