import { Link } from 'react-router-dom'
import PostCard from '../components/PostCard.jsx'
import Reveal from '../components/Reveal.jsx'
import RelativeTime from '../components/RelativeTime.jsx'
import TrendingSection from '../components/TrendingSection.jsx'
import { getAllPosts, getCategories, getTags } from '../utils/posts.js'
import { usePageMetadata } from '../utils/seo.js'

export default function Home() {
  const posts = getAllPosts()
  const featured = posts[0]
  usePageMetadata(
    "Prabhat's Blog — Engineering Notes, Web Development & Photography",
    'Engineering notes, web development, and photography by Prabhat Bhattarai, an IT student and developer in Kathmandu.',
  )

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">IT Student · Web Developer · Kathmandu, NPT</span>
          <h1 className="hero-title">Prabhat Bhattarai — <span>Engineering Notes</span></h1>
          <p className="hero-subtitle">
            Web development, things I am learning, and photographs from Kathmandu.
            A practical notebook for building useful things and paying attention.
          </p>
          <div className="button-row">
            <Link className="button button-primary" to="/blog">Read Blog <span aria-hidden="true">→</span></Link>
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
                <div className="post-card-meta">
                  <RelativeTime date={featured.date} />
                  {featured.readTime && <span>{featured.readTime}</span>}
                </div>
                <h3>{featured.title}</h3>
                <p>{featured.excerpt}</p>
                <span className="text-link">Read the story →</span>
              </div>
            </Link>
          </section>
        </Reveal>
      )}

      <TrendingSection excludeSlug={featured?.slug || null} />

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
                key={category.name}
                to={`/blog?cat=${encodeURIComponent(category.name)}`}
              >
                {category.name} <span className="category-count">{category.count}</span>
              </Link>
            ))}
          </div>
          <div className="category-row topic-strip">
            {getTags().slice(0, 8).map((tag) => (
              <Link className="tag" key={tag} to={`/blog?tag=${encodeURIComponent(tag)}`}>
                {tag}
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

      <Reveal>
        <section className="stack-strip">
          <span className="eyebrow">Tools I reach for</span>
          <div>{['React', 'Python', 'FastAPI', 'Leaflet', 'Figma', 'Lightroom'].map((tool) => (
            <span key={tool}>{tool}</span>
          ))}</div>
        </section>
      </Reveal>
    </>
  )
}
