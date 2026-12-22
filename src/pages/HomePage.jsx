import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { allPosts, categories, allTags, relativeTime } from "../utils/posts";
import Editorial3DMasthead from "../components/Editorial3DMasthead";
import ArticleCard from "../components/ArticleCard";

export default function HomePage({ savedSlugs, onToggleSave }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const featured = allPosts[0];
  const trending = allPosts.filter((p) => p.trending).slice(0, 4);
  const latest = allPosts.slice(1, 7);

  const filteredLatest = useMemo(() => {
    if (activeCategory === "All") return latest;
    return allPosts.filter((p) => p.category === activeCategory).slice(0, 6);
  }, [activeCategory, latest]);

  return (
    <>
      <Editorial3DMasthead
        featured={featured}
        postCount={allPosts.length}
        categoryCount={categories.length}
      />

      <div className="shell">
        {/* Featured Editorial Story */}
        {featured && (
          <section className="section">
            <div className="section-head">
              <h2 className="section-head__title">
                Featured <em>Editorial.</em>
              </h2>
              <span className="section-head__meta">Lead Story</span>
            </div>

            <article className="featured-story">
              <Link to={`/articles/${featured.slug}`} className="featured-story__media">
                <img src={featured.cover} alt={featured.title} loading="eager" />
              </Link>
              <div>
                <div className="pill-row">
                  <span className="cat-pill">{featured.category}</span>
                  <span className="meta-text">· {featured.date}</span>
                  <span className="meta-text">· {featured.readTime}</span>
                </div>
                <Link to={`/articles/${featured.slug}`}>
                  <h3 className="featured-story__title">{featured.title}</h3>
                </Link>
                <p className="featured-story__excerpt">{featured.excerpt}</p>
                <Link to={`/articles/${featured.slug}`} className="read-link">
                  Read full essay →
                </Link>
              </div>
            </article>
          </section>
        )}

        {/* Latest Articles */}
        <section className="section">
          <div className="section-head">
            <h2 className="section-head__title">
              Latest <em>Articles.</em>
            </h2>
            <span className="section-head__meta">Updated {relativeTime(allPosts[0]?.date)}</span>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Categories">
            {["All", ...categories].map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`filter-pill ${activeCategory === cat ? "is-active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="editorial-grid">
            {filteredLatest.map((post) => (
              <ArticleCard
                key={post.slug}
                post={post}
                isSaved={savedSlugs.includes(post.slug)}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        </section>

        {/* Trending */}
        {trending.length > 0 && (
          <section className="section">
            <div className="section-head">
              <h2 className="section-head__title">
                Trending <em>Stories.</em>
              </h2>
              <span className="section-head__meta">Most Read</span>
            </div>
            <div className="trending-list">
              {trending.map((post, i) => (
                <Link key={post.slug} to={`/articles/${post.slug}`} className="trending-item">
                  <span className="trending-num">0{i + 1}</span>
                  <div>
                    <div className="trending-title">{post.title}</div>
                    <div className="meta-text" style={{ marginTop: "0.25rem" }}>
                      {post.category} · {post.readTime}
                    </div>
                  </div>
                  <span className="cat-pill">↗</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Topics */}
        <section className="section">
          <div className="section-head">
            <h2 className="section-head__title">
              Explore <em>Topics.</em>
            </h2>
            <span className="section-head__meta">{allTags.length} Tags</span>
          </div>
          <div className="filter-bar">
            {allTags.map((tag) => (
              <Link
                key={tag}
                to={`/archive?tag=${encodeURIComponent(tag)}`}
                className="filter-pill"
              >
                #{tag}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
