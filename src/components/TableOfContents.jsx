import { useState, useEffect } from 'react'

export default function TableOfContents({ items }) {
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-80px 0px -60% 0px' }
    )

    items.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [items])

  return (
    <nav className="sticky top-16 pt-6 px-4">
      <p className="text-xs font-semibold text-[#073042] uppercase tracking-wider mb-3 font-[Inter]">
        En esta página
      </p>
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item.id} style={{ paddingLeft: item.level === 2 ? '0.75rem' : '0' }}>
            <a
              href={`#${item.id}`}
              className={`block text-sm py-1 transition-colors font-[Inter] ${
                activeId === item.id
                  ? 'text-[#073042] font-medium'
                  : 'text-gray-500 hover:text-[#073042]'
              }`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
