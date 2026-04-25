import { useState, useEffect } from 'react'
import { codeToHtml } from 'shiki'

export default function CodeBlock({ filename, language = 'kotlin', children }) {
  const [copied, setCopied] = useState(false)
  const [highlighted, setHighlighted] = useState('')

  const code = typeof children === 'string' ? children.trim() : ''

  useEffect(() => {
    let cancelled = false
    codeToHtml(code, { lang: language, theme: 'github-dark' }).then((html) => {
      if (!cancelled) setHighlighted(html)
    })
    return () => { cancelled = true }
  }, [code, language])

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-lg overflow-hidden border border-white/10 my-4" style={{ background: '#0d1117' }}>
      <div
        className="flex items-center justify-between px-4 py-2 border-b border-white/10"
        style={{ background: '#161b22', borderTop: '2px solid #3fb950' }}
      >
        <span className="text-white text-xs font-medium font-[Space_Grotesk]">
          {filename || language}
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-white/60 hover:text-white transition-colors text-xs"
          title="Copiar código"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
            {copied ? 'check' : 'content_copy'}
          </span>
          {copied ? 'Copiado' : 'Copiar'}
        </button>
      </div>
      {highlighted ? (
        <div
          className="overflow-x-auto text-sm leading-relaxed font-[Space_Grotesk] [&>pre]:p-4 [&>pre]:!bg-transparent [&>pre]:m-0"
          style={{ background: '#0d1117' }}
          dangerouslySetInnerHTML={{ __html: highlighted }}
        />
      ) : (
        <pre className="p-4 text-sm leading-relaxed font-[Space_Grotesk] text-[#e6edf3] overflow-x-auto" style={{ background: '#0d1117' }}>
          <code>{code}</code>
        </pre>
      )}
    </div>
  )
}
