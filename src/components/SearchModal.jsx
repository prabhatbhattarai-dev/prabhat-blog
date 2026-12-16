import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getAllPosts } from '../utils/posts.js'

const pages = [
  { title: 'Home', path: '/', detail: 'Start here' },
  { title: 'Blog', path: '/blog', detail: 'Browse all posts' },
  { title: 'About', path: '/about', detail: 'About Prabhat' },
]

export default function SearchModal({ open, onClose, onToggleTheme }) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const results = useMemo(() => {
    const search = query.trim().toLowerCase()
    const commands = [
      ...pages,
      {
        title: 'Portfolio',
        path: 'https://prabhatbhattarai.info.np',
        detail: 'Open portfolio ↗',
        external: true,
      },
      {
        title: 'GitHub',
        path: 'https://github.com/prabhatbhattarai-dev',
        detail: 'Open GitHub ↗',
        external: true,
      },
      { title: 'Toggle theme', action: onToggleTheme, detail: 'Switch appearance' },
    ]
    const posts = getAllPosts().map((post) => ({
      title: post.title,
      path: `/blog/${post.slug}`,
      detail: `${post.category} · ${post.readTime}`,
      searchable: [post.title, post.excerpt, post.category, ...post.tags].join(' '),
    }))
    const allResults = [...commands, ...posts]
    return search
      ? allResults.filter((item) =>
          `${item.title} ${item.detail} ${item.searchable || ''}`.toLowerCase().includes(search),
        )
      : allResults.slice(0, 7)
  }, [onToggleTheme, query])
  const selectedIndex = Math.min(activeIndex, Math.max(results.length - 1, 0))

  useEffect(() => {
    if (!open) return undefined
    inputRef.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowDown') {
        event.preventDefault()
        setActiveIndex((selectedIndex + 1) % Math.max(results.length, 1))
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault()
        setActiveIndex((selectedIndex - 1 + results.length) % Math.max(results.length, 1))
      }
      if (event.key === 'Enter' && results[selectedIndex]) {
        const result = results[selectedIndex]
        if (result.action) {
          result.action(event)
          onClose()
        } else if (result.external) {
          window.open(result.path, '_blank', 'noopener,noreferrer')
          onClose()
        } else {
          navigate(result.path)
          onClose()
        }
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [navigate, onClose, open, results, selectedIndex])

  if (!open) return null

  return (
    <div className="command-backdrop" onMouseDown={onClose}>
      <section
        className="command-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Search the site"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <label className="sr-only" htmlFor="command-search">Search the site</label>
        <input
          ref={inputRef}
          id="command-search"
          className="command-input"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setActiveIndex(0)
          }}
          placeholder="Search posts, pages, and actions..."
        />
        <div className="command-results" role="listbox" aria-label="Search results">
          {results.map((result, index) => {
            const content = (
              <>
                <span>{result.title}</span>
                <small>{result.detail}</small>
              </>
            )
            const className = `command-result${index === selectedIndex ? ' active' : ''}`
            return result.action || result.external ? (
              <button
                className={className}
                key={result.title}
                type="button"
                role="option"
                aria-selected={index === selectedIndex}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => {
                  if (result.action) result.action()
                  else window.open(result.path, '_blank', 'noopener,noreferrer')
                  onClose()
                }}
              >
                {content}
              </button>
            ) : (
              <Link
                className={className}
                key={result.path}
                to={result.path}
                role="option"
                aria-selected={index === selectedIndex}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={onClose}
              >
                {content}
              </Link>
            )
          })}
          {!results.length && <p className="command-empty">No matching posts or pages.</p>}
        </div>
        <div className="command-hint"><kbd>↑</kbd><kbd>↓</kbd> to navigate <kbd>esc</kbd> to close</div>
      </section>
    </div>
  )
}
