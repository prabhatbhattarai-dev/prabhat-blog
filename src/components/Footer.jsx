import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <h4>Prabhat Blog</h4>
            <p style={{ color: "var(--muted)", fontSize: "0.92rem", maxWidth: "42ch" }}>
              Independent technology publication covering cybersecurity, AI, software engineering, digital privacy, and IT research.
            </p>
          </div>
          <div>
            <h4>Sections</h4>
            <div className="footer-links">
              <Link to="/archive">All Articles</Link>
              <Link to="/archive?trending=true">Trending</Link>
              <Link to="/about">About &amp; Author</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>
          <div>
            <h4>External</h4>
            <div className="footer-links">
              <a href="https://prabhatbhattarai.info.np" target="_blank" rel="noopener noreferrer">
                Portfolio ↗
              </a>
              <a href="https://github.com/prabhatbhattarai-dev" target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
              <a href="https://www.linkedin.com/in/prabhat-bhattarai-b45b7b378" target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Prabhat Bhattarai · Kathmandu, Nepal</span>
          <span>Built with React + Vite</span>
        </div>
      </div>
    </footer>
  );
}
