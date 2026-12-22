import { Link } from "react-router-dom";
import { Bookmark } from "lucide-react";
import { relativeTime } from "../utils/posts";

export default function ArticleCard({ post, isSaved, onToggleSave }) {
  return (
    <article className="article-card">
      <Link to={`/articles/${post.slug}`} className="article-card__media">
        <img src={post.cover} alt={post.title} loading="lazy" />
      </Link>

      <div className="article-card__body">
        <div className="pill-row">
          <span className="cat-pill">{post.category}</span>
          <span className="meta-text">· {post.readTime}</span>
          <span className="meta-text">· {relativeTime(post.date)}</span>
        </div>

        <Link to={`/articles/${post.slug}`}>
          <h3 className="article-card__title">{post.title}</h3>
        </Link>

        <p className="article-card__excerpt">{post.excerpt}</p>

        <div className="article-card__footer">
          <div className="pill-row" style={{ marginBottom: 0 }}>
            {post.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="meta-text">
                #{tag}
              </span>
            ))}
          </div>

          <button
            type="button"
            className={`bookmark-btn ${isSaved ? "is-saved" : ""}`}
            onClick={() => onToggleSave?.(post.slug)}
            aria-label={isSaved ? "Remove bookmark" : "Save article"}
            title={isSaved ? "Saved to reading list" : "Save to reading list"}
          >
            <Bookmark size={14} fill={isSaved ? "currentColor" : "none"} />
          </button>
        </div>
      </div>
    </article>
  );
}
