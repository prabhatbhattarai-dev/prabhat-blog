import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle.jsx'

export default function Navbar({ theme, onToggleTheme, onOpenSearch }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="nav-inner">
        <Link className="brand" to="/" onClick={closeMenu} aria-label="Prabhat's Blog home">
          <span className="brand-mark">PB</span>
          <span>Prabhat Bhattarai <span className="brand-subtitle">/ Blog</span></span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={`nav-links${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/blog" onClick={closeMenu}>Blog</NavLink>
          <NavLink to="/about#projects" onClick={closeMenu}>Projects</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
          <div className="nav-actions">
            <button
              className="search-trigger"
              type="button"
              onClick={() => {
                closeMenu()
                onOpenSearch()
              }}
              aria-label="Search (Control K)"
            >
              <span className="search-trigger-icon" aria-hidden="true">⌕</span>
              <span>Search</span>
              <kbd>⌘K</kbd>
            </button>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <a
              className="github-link"
              href="https://github.com/prabhatbhattarai-dev"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.63c.55.1.76-.24.76-.53v-2.02c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.63 1.21 3.27.93.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.02.76 2.06V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
            </a>
            <a
              className="portfolio-link"
              href="https://prabhatbhattarai.info.np"
              target="_blank"
              rel="noreferrer"
            >
              Portfolio <span aria-hidden="true">↗</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
