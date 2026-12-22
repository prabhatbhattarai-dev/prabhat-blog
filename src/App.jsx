import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";
import HomePage from "./pages/HomePage";
import ArticlePage from "./pages/ArticlePage";
import ArchivePage from "./pages/ArchivePage";
import { AboutPage, ContactPage, NotFoundPage } from "./pages/AboutContactPages";

const STORAGE_KEY = "prabhat-saved-posts";

function AppShell() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [savedSlugs, setSavedSlugs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedSlugs));
    } catch {}
  }, [savedSlugs]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggleSave = (slug) => {
    setSavedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  return (
    <>
      <Header onOpenSearch={() => setSearchOpen(true)} savedCount={savedSlugs.length} />
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />

      <Routes>
        <Route path="/" element={<HomePage savedSlugs={savedSlugs} onToggleSave={toggleSave} />} />
        <Route path="/articles/:slug" element={<ArticlePage savedSlugs={savedSlugs} onToggleSave={toggleSave} />} />
        <Route path="/archive" element={<ArchivePage savedSlugs={savedSlugs} onToggleSave={toggleSave} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AppShell />
      </ThemeProvider>
    </BrowserRouter>
  );
}
