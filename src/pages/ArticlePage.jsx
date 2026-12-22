import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { Bookmark, Copy, Check, ArrowLeft } from "lucide-react";
import { allPosts, getPostBySlug, getRelatedPosts } from "../utils/posts";
import ArticleCard from "../components/ArticleCard";

function ReadingProgress() {
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setScale(max > 0 ? Math.min(h.scrollTop / max, 1) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className="reading-progress" style={{ transform: `scaleX(${scale})` }} />;
}

export default function ArticlePage({ savedSlugs, onToggleSave }) {
  const { slug } = useParams();
  const post = getPostBySlug(slug);
  const [copied, setCopied] = useState(false);
  const [activeId, setActiveId] = useState("");

  const idx = allPosts.findIndex((p) => p.slug === slug);
  const prevPost = idx > 0 ? allPosts[idx - 1] : null;
  const nextPost = idx < allPosts.length - 1 ? allPosts[idx + 1] : null;
  const related = post ? getRelatedPosts(post, 3) : [];

  useEffect(() => {
    if (!post) return;
    document.title = `${post.title} — Prabhat Blog`;
    const setMeta = (name, content, attr = "name") => {
      let tag = document.querySelector(`meta[${attr}="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attr, name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };
    setMeta("description", post.excerpt);
    setMeta("og:title", post.title, "property");
    setMeta("og:description", post.excerpt, "property");
    setMeta("og:type", "article", "property");
    setMeta("og:image", post.cover, "property");

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `https://prabhat-blog.vercel.app/articles/${post.slug}`;

    const scriptId = "article-jsonld";
    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      image: [post.cover],
      author: { "@type": "Person", name: "Prabhat Bhattarai" },
      publisher: { "@type": "Organization", name: "Prabhat Blog" },
    });
  }, [post]);

  useEffect(() => {
    if (!post?.toc?.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    post.toc.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [post]);

  if (!post) {
    return (
      <div className="shell article-shell">
        <h1 className="article-title">Article not found</h1>
        <Link to="/" className="read-link">← Back to homepage</Link>
      </div>
    );
  }

  const isSaved = savedSlugs.includes(post.slug);

  const copyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <main className="article-shell">
      <ReadingProgress />
      <div className="shell">
        <Link to="/" className="read-link" style={{ marginBottom: "1.5rem", display: "inline-flex" }}>
          <ArrowLeft size={14} /> Back to all articles
        </Link>

        <header className="article-header">
          <div className="pill-row">
            <span className="cat-pill">{post.category}</span>
            <span className="meta-text">· {post.readTime}</span>
          </div>
          <h1 className="article-title">{post.title}</h1>
          <div className="article-meta">
            <span>By Prabhat Bhattarai</span>
            <span>Published {post.date}</span>
            <button type="button" className="icon-btn" onClick={copyLink}>
              {copied ? <Check size={13} /> : <Copy size={13} />}
              {copied ? "Copied" : "Copy link"}
            </button>
            <button
              type="button"
              className={`icon-btn ${isSaved ? "is-saved" : ""}`}
              onClick={() => onToggleSave(post.slug)}
            >
              <Bookmark size={13} fill={isSaved ? "currentColor" : "none"} />
              {isSaved ? "Saved" : "Save"}
            </button>
          </div>
        </header>

        <img className="article-cover" src={post.cover} alt={post.title} loading="eager" />

        <div className="article-layout">
          <article className="article-prose">
            <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]}>
              {post.content}
            </ReactMarkdown>

            <div className="pill-row" style={{ marginTop: "2rem", paddingTop: "1.25rem", borderTop: "1px solid var(--line)" }}>
              {post.tags.map((t) => (
                <Link key={t} to={`/archive?tag=${encodeURIComponent(t)}`} className="filter-pill">
                  #{t}
                </Link>
              ))}
            </div>

            <nav style={{ display: "flex", justifyContent: "space-between", gap: "1rem", marginTop: "2rem", paddingTop: "1.25rem", borderTop: "1px solid var(--line)" }}>
              {prevPost ? (
                <Link to={`/articles/${prevPost.slug}`} className="read-link">
                  ← {prevPost.title}
                </Link>
              ) : (
                <span />
              )}
              {nextPost ? (
                <Link to={`/articles/${nextPost.slug}`} className="read-link">
                  {nextPost.title} →
                </Link>
              ) : (
                <span />
              )}
            </nav>
          </article>

          {post.toc.length > 0 && (
            <aside className="toc" aria-label="Table of contents">
              <div className="toc__title">Contents</div>
              {post.toc.map((h) => (
                <a
                  key={h.id}
                  href={`#${h.id}`}
                  className={activeId === h.id ? "is-active" : ""}
                  style={{ paddingLeft: h.level === 3 ? "0.75rem" : 0 }}
                >
                  {h.label}
                </a>
              ))}
            </aside>
          )}
        </div>

        {related.length > 0 && (
          <section className="section" style={{ marginTop: "3rem" }}>
            <div className="section-head">
              <h2 className="section-head__title">
                Related <em>Reading.</em>
              </h2>
            </div>
            <div className="editorial-grid">
              {related.map((r) => (
                <ArticleCard
                  key={r.slug}
                  post={r}
                  isSaved={savedSlugs.includes(r.slug)}
                  onToggleSave={onToggleSave}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
