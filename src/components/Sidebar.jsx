import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { navSections } from '../data/navigation'

export default function Sidebar() {
  const [expanded, setExpanded] = useState(() =>
    navSections.reduce((acc, s) => ({ ...acc, [s.id]: true }), {})
  )

  const toggle = (id) => setExpanded((prev) => ({ ...prev, [id]: !prev[id] }))

  return (
    <aside className="w-60 shrink-0 border-r border-gray-200 bg-white overflow-y-auto sticky top-16 h-[calc(100vh-4rem)]">
      <nav className="py-4 px-2">
        {navSections.map((section) => (
          <div key={section.id} className="mb-2">
            <button
              onClick={() => toggle(section.id)}
              className="w-full flex items-center justify-between px-2 py-2 text-xs font-semibold text-[#073042] uppercase tracking-wider font-[Inter] hover:bg-gray-50 rounded transition-colors"
            >
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#073042]/60" style={{ fontSize: '16px' }}>
                  {section.icon}
                </span>
                {section.label}
              </div>
              <span className="material-symbols-outlined text-gray-400" style={{ fontSize: '16px' }}>
                {expanded[section.id] ? 'expand_less' : 'expand_more'}
              </span>
            </button>

            {expanded[section.id] && (
              <ul className="mt-1 space-y-0.5">
                {section.items.map((item) => (
                  <li key={item.id}>
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `block px-3 py-2 text-sm font-[Inter] rounded transition-colors ${
                          isActive
                            ? 'bg-[#EFF7CF] text-[#073042] font-medium border-l-2 border-[#073042] pl-[10px]'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-[#073042]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </nav>
    </aside>
  )
}
