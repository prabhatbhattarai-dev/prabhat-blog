import { useCallback, useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'
import SearchModal from './components/SearchModal.jsx'
import About from './pages/About.jsx'
import BlogList from './pages/BlogList.jsx'
import Home from './pages/Home.jsx'
import Post from './pages/Post.jsx'
import './App.css'

function AppContent() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || 'light',
  )
  const [searchOpen, setSearchOpen] = useState(false)
  const openSearch = useCallback(() => setSearchOpen(true), [])
  const closeSearch = useCallback(() => setSearchOpen(false), [])

  function toggleTheme(event) {
    const nextTheme = theme === 'light' ? 'dark' : 'light'
    const applyTheme = () => {
      document.documentElement.dataset.theme = nextTheme
      localStorage.setItem('theme', nextTheme)
      setTheme(nextTheme)
    }

    if (
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      document.startViewTransition
    ) {
      const bounds = event?.currentTarget?.getBoundingClientRect()
      const x = bounds ? bounds.left + bounds.width / 2 : window.innerWidth / 2
      const y = bounds ? bounds.top + bounds.height / 2 : window.innerHeight / 2
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      )
      document.documentElement.style.setProperty('--vt-x', `${x}px`)
      document.documentElement.style.setProperty('--vt-y', `${y}px`)
      document.documentElement.style.setProperty('--vt-radius', `${radius}px`)
      document.documentElement.classList.add('vt-running')
      const transition = document.startViewTransition(applyTheme)
      transition.finished.finally(() => {
        document.documentElement.classList.remove('vt-running')
      })
    } else {
      applyTheme()
    }
  }

  useEffect(() => {
    function handleShortcut(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen((open) => !open)
      }
      if (event.key === '/' && !event.metaKey && !event.ctrlKey) {
        const target = event.target
        if (
          target instanceof HTMLElement &&
          (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
        ) return
        event.preventDefault()
        const postSearch = window.location.pathname === '/blog'
          ? document.getElementById('post-search')
          : null
        if (postSearch) postSearch.focus()
        else setSearchOpen(true)
      }
    }
    document.addEventListener('keydown', handleShortcut)
    return () => document.removeEventListener('keydown', handleShortcut)
  }, [])

  return (
    <BrowserRouter>
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenSearch={openSearch}
      />
      <SearchModal
        open={searchOpen}
        onClose={closeSearch}
        onToggleTheme={toggleTheme}
      />
      <main className="site-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:slug" element={<Post />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default function App() {
  return <AppContent />
}
