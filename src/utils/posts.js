const rawPosts = import.meta.glob("../posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

function parseFrontmatter(raw) {
  const match = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/.exec(raw);
  if (!match) return { meta: {}, content: raw };

  const meta = {};
  const lines = match[1].split("\n");

  for (const line of lines) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();

    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    } else if (val.startsWith("[") && val.endsWith("]")) {
      try {
        val = JSON.parse(val);
      } catch {
        val = val
          .slice(1, -1)
          .split(",")
          .map((s) => s.trim().replace(/^["']|["']$/g, ""))
          .filter(Boolean);
      }
    } else if (val === "true") {
      val = true;
    } else if (val === "false") {
      val = false;
    }

    meta[key] = val;
  }

  return { meta, content: match[2].trim() };
}

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function extractToc(markdown) {
  const out = [];
  const lines = markdown.split("\n");
  for (const line of lines) {
    const m = /^(##|###)\s+(.+)$/.exec(line.trim());
    if (m) {
      const label = m[2].replace(/[*_`]/g, "");
      out.push({
        id: slugify(label),
        label,
        level: m[1].length,
      });
    }
  }
  return out;
}

export function relativeTime(dateStr) {
  if (!dateStr) return "";
  const then = new Date(dateStr).getTime();
  if (Number.isNaN(then)) return dateStr;
  const diff = Date.now() - then;
  const day = 86400000;
  if (diff < day && diff >= 0) return "Today";
  const days = Math.floor(diff / day);
  if (days === 1) return "1 day ago";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months > 1 ? "s" : ""} ago`;
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function estimateReadTime(content, provided) {
  if (provided) return provided;
  const words = content.trim().split(/\s+/).length;
  const mins = Math.max(1, Math.round(words / 210));
  return `${mins} min read`;
}

const posts = Object.entries(rawPosts).map(([path, raw]) => {
  const filename = path.split("/").pop().replace(/\.md$/, "");
  const { meta, content } = parseFrontmatter(raw);
  const slug = filename;
  return {
    slug,
    title: meta.title || slug,
    date: meta.date || "",
    category: meta.category || "Technology & Innovation",
    excerpt: meta.excerpt || content.slice(0, 160) + "...",
    cover:
      meta.cover ||
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
    tags: Array.isArray(meta.tags) ? meta.tags : [],
    readTime: estimateReadTime(content, meta.readTime),
    trending: Boolean(meta.trending),
    content,
    toc: extractToc(content),
  };
});

posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

export const allPosts = posts;

export const categories = Array.from(
  new Set(posts.map((p) => p.category))
).sort();

export const allTags = Array.from(
  new Set(posts.flatMap((p) => p.tags))
).sort();

export function getPostBySlug(slug) {
  return posts.find((p) => p.slug === slug);
}

export function getRelatedPosts(post, limit = 3) {
  return posts
    .filter((p) => p.slug !== post.slug)
    .map((p) => {
      let score = 0;
      if (p.category === post.category) score += 3;
      score += p.tags.filter((t) => post.tags.includes(t)).length * 2;
      return { p, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p);
}
