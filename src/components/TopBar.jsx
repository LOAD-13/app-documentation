import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { searchIndex } from '../data/searchIndex'

export default function TopBar() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef(null)
  const navigate = useNavigate()

  const results = query.trim()
    ? searchIndex.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase()) ||
          item.section.toLowerCase().includes(query.toLowerCase())
      )
    : []

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleChange(e) {
    setQuery(e.target.value)
    setOpen(true)
  }

  function handleSelect(path) {
    setQuery('')
    setOpen(false)
    navigate(path)
  }

  function handleKeyDown(e) {
    if (e.key === 'Escape') {
      setOpen(false)
      setQuery('')
    }
  }

  return (
    <header className="sticky top-0 z-50 h-16 bg-white border-b border-gray-200 flex items-center px-5 gap-4">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
        <img src="/documentation.png" className="h-7 w-7" alt="DevDocs" />
        <span className="text-[#073042] font-semibold text-[15px] tracking-tight hidden sm:block">
          DevDocs Personal
        </span>
      </Link>

      {/* Divider */}
      <div className="hidden sm:block h-5 w-px bg-gray-200 mx-1" />

      {/* Spacer */}
      <div className="flex-1" />

      {/* Search — rectangular, Stitch style */}
      <div className="relative hidden sm:block" ref={wrapperRef}>
        <span
          className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          style={{ fontSize: '16px' }}
        >
          search
        </span>
        <input
          type="text"
          placeholder="Buscar documentación..."
          value={query}
          onChange={handleChange}
          onFocus={() => query.trim() && setOpen(true)}
          onKeyDown={handleKeyDown}
          className="bg-[#F8F9FA] text-[#191C1D] placeholder-gray-400 text-sm font-[Inter] rounded-lg border border-gray-300 pl-9 pr-4 py-2 w-56 focus:outline-none focus:ring-2 focus:ring-[#073042]/20 focus:border-[#073042]/50 focus:w-72 transition-all duration-200"
        />

        {/* Dropdown */}
        {open && query.trim() && (
          <div className="absolute top-full mt-2 right-0 w-72 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-50">
            {results.length > 0 ? (
              <ul>
                {results.map((item) => (
                  <li key={item.path}>
                    <button
                      onClick={() => handleSelect(item.path)}
                      className="w-full text-left px-4 py-3 hover:bg-[#F8F9FA] transition-colors border-b border-gray-100 last:border-0"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="material-symbols-outlined text-[#073042]/40 shrink-0"
                          style={{ fontSize: '16px' }}
                        >
                          description
                        </span>
                        <div>
                          <p className="text-sm font-medium text-[#073042]">{item.title}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>
                          <p className="text-[10px] text-gray-400 mt-0.5 uppercase tracking-wide">{item.section}</p>
                        </div>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="px-4 py-4 text-sm text-gray-500 text-center">Sin resultados</div>
            )}
          </div>
        )}
      </div>

      {/* GitHub button */}
      <a
        href="https://github.com"
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-1.5 text-gray-500 hover:text-[#073042] text-sm font-[Inter] px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors shrink-0"
        aria-label="GitHub"
      >
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
        <span className="hidden md:inline">GitHub</span>
      </a>
    </header>
  )
}
