import { Link } from 'react-router-dom'

function formatDate(date) {
  if (!date) return ''
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`))
}

export default function PostCard({ post }) {
  return (
    <article className="post-card">
      <Link className="post-card-link" to={`/blog/${post.slug}`}>
        <img src={post.cover} alt="" loading="lazy" />
        <div className="post-card-content">
          <div className="post-card-meta">
            <span className="category-badge">{post.category}</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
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
