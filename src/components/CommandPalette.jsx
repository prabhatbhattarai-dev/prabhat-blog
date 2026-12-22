import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { allPosts } from "../utils/posts";

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allPosts.slice(0, 6);
    return allPosts
      .filter((p) =>
        [p.title, p.excerpt, p.category, ...p.tags]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 8);
  }, [query]);

  if (!open) return null;

  return (
    <div className="cmd-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Search articles">
      <div className="cmd-box" onClick={(e) => e.stopPropagation()}>
        <input
          className="cmd-input"
          autoFocus
          placeholder="Search articles, categories, tags..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="cmd-results">
          {results.length === 0 ? (
            <div style={{ padding: "1rem", color: "var(--muted)" }}>No matching articles.</div>
          ) : (
            results.map((p) => (
              <button
                key={p.slug}
                type="button"
                className="cmd-item"
                onClick={() => {
                  navigate(`/articles/${p.slug}`);
                  onClose();
                }}
              >
                <div className="cmd-item__title">{p.title}</div>
                <div className="cmd-item__meta">
                  {p.category} · {p.readTime}
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
