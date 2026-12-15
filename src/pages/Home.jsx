import { Link } from 'react-router-dom'
import PostCard from '../components/PostCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { getAllPosts, getCategories } from '../utils/posts.js'

export default function Home() {
  const posts = getAllPosts()
  const featured = posts[0]

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">A developer journal from Kathmandu, Nepal</span>
          <h1 className="hero-title">Prabhat&apos;s <span>Blog</span></h1>
          <p className="hero-subtitle">Notes on code, cameras &amp; building in Nepal.</p>
          <div className="button-row">
            <Link className="button button-primary" to="/blog">Read the Blog <span aria-hidden="true">→</span></Link>
            <Link className="button" to="/about">About Me</Link>
          </div>
        </div>
      </section>

      {featured && (
        <Reveal>
          <section className="section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Start here</span>
                <h2>Latest note</h2>
              </div>
            </div>
            <Link className="featured-card" to={`/blog/${featured.slug}`}>
              <img src={featured.cover} alt="" />
              <div className="featured-copy">
                <span className="category-badge">{featured.category}</span>
                <h3>{featured.title}</h3>
                <p>{featured.excerpt}</p>
                <span className="text-link">Read the story →</span>
              </div>
            </Link>
          </section>
        </Reveal>
      )}

      <Reveal>
        <section className="section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Browse by topic</span>
              <h2>What I write about</h2>
            </div>
          </div>
          <div className="category-row">
            {getCategories().map((category) => (
              <Link
                className="category-pill"
                key={category}
                to={`/blog?category=${encodeURIComponent(category)}`}
              >
                {category}
              </Link>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">The notebook</span>
              <h2>Recent posts</h2>
            </div>
            <Link className="text-link" to="/blog">All posts →</Link>
          </div>
          <div className="post-grid">
            {posts.slice(0, 4).map((post) => <PostCard key={post.slug} post={post} />)}
          </div>
        </section>
      </Reveal>
    </>
  )
}
