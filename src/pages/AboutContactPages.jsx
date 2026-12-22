import { Link } from "react-router-dom";

export function AboutPage() {
  return (
    <main className="shell section">
      <div className="article-prose" style={{ margin: "0 auto" }}>
        <div className="masthead__eyebrow">ABOUT &amp; AUTHOR</div>
        <h1 className="article-title">Prabhat Bhattarai</h1>
        <p>
          IT student, web developer, and photographer based in Kathmandu, Nepal. I write engineering notes
          and research articles covering <strong>Cybersecurity &amp; Privacy</strong>,{" "}
          <strong>Artificial Intelligence</strong>, <strong>Software &amp; Development</strong>, and{" "}
          <strong>Philosophy of Technology</strong>.
        </p>
        <h2>Expertise &amp; Focus</h2>
        <ul>
          <li>Full-stack web development (React, Vite, FastAPI, Python)</li>
          <li>Digital safety, privacy, and biometric/security research</li>
          <li>Geospatial web applications and interactive mapping</li>
          <li>Editorial photography and visual storytelling</li>
        </ul>
        <h2>Links</h2>
        <ul>
          <li><a href="https://prabhatbhattarai.info.np" target="_blank" rel="noopener noreferrer">Portfolio ↗</a></li>
          <li><a href="https://github.com/prabhatbhattarai-dev" target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
        </ul>
      </div>
    </main>
  );
}

export function ContactPage() {
  return (
    <main className="shell section">
      <div className="article-prose" style={{ margin: "0 auto" }}>
        <div className="masthead__eyebrow">CONTACT</div>
        <h1 className="article-title">Get in touch</h1>
        <p>
          For research inquiries, corrections, or collaborations, email{" "}
          <a href="mailto:prabhatbhattarai456@gmail.com" style={{ color: "var(--accent)" }}>
            prabhatbhattarai456@gmail.com
          </a>.
        </p>
      </div>
    </main>
  );
}

export function NotFoundPage() {
  return (
    <main className="shell section" style={{ textAlign: "center", padding: "5rem 1rem" }}>
      <div className="cat-pill">404 — PAGE NOT FOUND</div>
      <h1 className="article-title" style={{ maxWidth: "18ch", marginInline: "auto" }}>
        This story does not exist in this timeline.
      </h1>
      <Link to="/" className="icon-btn" style={{ marginTop: "1rem" }}>
        ← Return to homepage
      </Link>
    </main>
  );
}
