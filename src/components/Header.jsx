import { Link, NavLink } from "react-router-dom";
import { Bookmark, Moon, Search, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Header({ onOpenSearch, savedCount = 0 }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Link to="/" className="brand">
          <span className="brand__mark">P</span>
          <span>Prabhat Blog</span>
        </Link>

        <nav className="nav-links" aria-label="Primary">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/archive">Archive</NavLink>
          <NavLink to="/archive?category=Cybersecurity%20%26%20Privacy">Cybersecurity</NavLink>
          <NavLink to="/archive?category=Artificial%20Intelligence">AI</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        <div className="header-actions">
          <button type="button" className="icon-btn" onClick={onOpenSearch} aria-label="Search articles">
            <Search size={15} />
            <span className="label">Search</span>
            <span className="kbd">⌘K</span>
          </button>

          <Link to="/archive?view=saved" className="icon-btn" aria-label="Reading list">
            <Bookmark size={15} />
            <span className="label">Saved {savedCount > 0 ? `(${savedCount})` : ""}</span>
          </Link>

          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            <span className="label">{theme === "dark" ? "Light" : "Dark"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
