import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import PostCard from '../components/PostCard.jsx'
import { getAllPosts, getPostBySlug } from '../utils/posts.js'

function formatDate(date) {
  if (!date) return ''
  return new Intl.DateTimeFormat('en', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`))
}

export default function Post() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)
  const posts = getAllPosts()
  const [progress, setProgress] = useState(0)
  const [shareStatus, setShareStatus] = useState('')

  useEffect(() => {
    if (!post) return undefined
    const previousTitle = document.title
    document.title = `${post.title} — Prabhat's Blog`
    return () => {
      document.title = previousTitle
    }
  }, [post])

  useEffect(() => {
    function updateProgress() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setProgress(scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0)
    }
    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [slug])

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setShareStatus('Link copied')
    } catch {
      setShareStatus('Could not copy link. Copy the address from your browser.')
    }
  }

  if (!post) {
    return (
      <div className="post-page">
        <Link className="back-link" to="/blog">← Back to the blog</Link>
        <div className="empty-state">That post could not be found.</div>
      </div>
    )
  }

  const morePosts = posts.filter((item) => item.slug !== post.slug).slice(0, 3)

  return (
    <>
      <div
        className="reading-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <article className="post-page">
        <Link className="back-link" to="/blog">← Back to the blog</Link>
        <div className="post-meta">
          <span className="category-badge">{post.category}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.readTime && <span>{post.readTime}</span>}
        </div>
        <h1 className="post-title">{post.title}</h1>
        {post.tags.length > 0 && (
          <div className="tag-row">
            {post.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
          </div>
        )}
        {post.cover && <img className="post-cover" src={post.cover} alt="" />}
        <div className="post-actions">
          <span className="post-meta">A field note by Prabhat Bhattarai</span>
          <div className="button-row">
            <button className="button" type="button" onClick={copyLink}>Share / copy link</button>
            {shareStatus && <span className="copy-status" role="status">{shareStatus}</span>}
          </div>
        </div>
        <div className="markdown-body">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
        </div>
      </article>
      {morePosts.length > 0 && (
        <section className="section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Keep exploring</span>
              <h2>More posts</h2>
            </div>
          </div>
          <div className="post-grid">
            {morePosts.map((item) => <PostCard key={item.slug} post={item} />)}
          </div>
        </section>
      )}
    </>
  )
}
