import { Link } from 'react-router-dom'
import RelativeTime from './RelativeTime.jsx'

export default function PostCard({ post, isTrending = false }) {
  return (
    <article className={`post-card${isTrending ? ' is-trending' : ''}`}>
      <Link className="post-card-link" to={`/blog/${post.slug}`}>
        {post.cover && (
          <div className="post-card-media">
            <img src={post.cover} alt="" loading="lazy" />
            {isTrending && <span className="card-trending-badge">TRENDING</span>}
          </div>
        )}
        <div className="post-card-content">
          <div className="post-card-meta">
            <span className="category-badge">{post.category}</span>
            <RelativeTime date={post.date} />
            {post.readTime && <span>{post.readTime}</span>}
          </div>
          <h3>{post.title}</h3>
          <p>{post.excerpt}</p>
          <div className="tag-row">
            {post.tags.slice(0, 3).map((tag) => (
              <span className="tag" key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </Link>
    </article>
  )
}
