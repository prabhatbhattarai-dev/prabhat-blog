import { useState } from 'react'

export default function CodeBlock({ children }) {
  const [copyStatus, setCopyStatus] = useState('')
  const code = children?.props?.children
  const className = children?.props?.className || ''
  const language = className.match(/language-([\w-]+)/)?.[1] || 'code'

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(String(code ?? '').replace(/\n$/, ''))
      setCopyStatus('Copied')
      window.setTimeout(() => setCopyStatus(''), 1800)
    } catch {
      setCopyStatus('Copy failed')
    }
  }

  return (
    <div className="code-block">
      <div className="code-block-toolbar">
        <span>{language}</span>
        <button type="button" onClick={copyCode} aria-label="Copy code">
          {copyStatus || 'Copy'}
        </button>
        <span className="sr-only" role="status">{copyStatus}</span>
      </div>
      <pre>{children}</pre>
    </div>
  )
}
