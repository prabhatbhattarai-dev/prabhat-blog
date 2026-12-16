import { useEffect } from 'react'

export function usePageMetadata(title, description) {
  useEffect(() => {
    document.title = title
    const setMeta = (selector, attribute, name, content) => {
      let meta = document.querySelector(selector)
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute(attribute, name)
        document.head.append(meta)
      }
      meta.content = content
    }
    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta('meta[property="og:title"]', 'property', 'og:title', title)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    setMeta(
      'meta[property="og:url"]',
      'property',
      'og:url',
      `${window.location.origin}${window.location.pathname}`,
    )

    return () => {
      document.title = "Prabhat's Blog — Code, Cameras & Nepal"
    }
  }, [description, title])
}
