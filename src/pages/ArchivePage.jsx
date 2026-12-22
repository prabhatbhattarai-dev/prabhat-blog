import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { allPosts, categories, allTags } from "../utils/posts";
import ArticleCard from "../components/ArticleCard";

export default function ArchivePage({ savedSlugs, onToggleSave }) {
  const [params, setParams] = useSearchParams();
  const category = params.get("category") || "All";
  const tag = params.get("tag") || "";
  const view = params.get("view") || "";
  const trendingOnly = params.get("trending") === "true";

  const filtered = useMemo(() => {
    return allPosts.filter((p) => {
      if (view === "saved" && !savedSlugs.includes(p.slug)) return false;
      if (category !== "All" && p.category !== category) return false;
      if (tag && !p.tags.includes(tag)) return false;
      if (trendingOnly && !p.trending) return false;
      return true;
    });
  }, [category, tag, view, trendingOnly, savedSlugs]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === "All") next.delete(key);
    else next.set(key, value);
    setParams(next);
  };

  return (
    <main className="shell section">
      <div className="section-head">
        <h1 className="section-head__title">
          {view === "saved" ? "Reading List" : "Article Archive"}
        </h1>
        <span className="section-head__meta">{filtered.length} Articles</span>
      </div>

      <div className="filter-bar">
        {["All", ...categories].map((c) => (
          <button
            key={c}
            type="button"
            className={`filter-pill ${category === c ? "is-active" : ""}`}
            onClick={() => updateParam("category", c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="filter-bar">
        {allTags.map((t) => (
          <button
            key={t}
            type="button"
            className={`filter-pill ${tag === t ? "is-active" : ""}`}
            onClick={() => updateParam("tag", tag === t ? "" : t)}
          >
            #{t}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p style={{ color: "var(--muted)", padding: "2rem 0" }}>
          No articles match the current filter.
        </p>
      ) : (
        <div className="editorial-grid">
          {filtered.map((post) => (
            <ArticleCard
              key={post.slug}
              post={post}
              isSaved={savedSlugs.includes(post.slug)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      )}
    </main>
  );
}
