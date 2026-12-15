import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import About from './pages/About.jsx'
import BlogList from './pages/BlogList.jsx'
import Home from './pages/Home.jsx'
import Post from './pages/Post.jsx'
import './App.css'

const currentYear = new Date().getFullYear()

function AppContent() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || 'light',
  )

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
      const bounds = event.currentTarget.getBoundingClientRect()
      const x = bounds.left + bounds.width / 2
      const y = bounds.top + bounds.height / 2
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

  return (
    <BrowserRouter>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className="site-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:slug" element={<Post />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <span>Built with curiosity in Kathmandu, Nepal.</span>
        <span>© {currentYear} Prabhat Bhattarai</span>
      </footer>
    </BrowserRouter>
  )
}

export default function App() {
  return <AppContent />
}
