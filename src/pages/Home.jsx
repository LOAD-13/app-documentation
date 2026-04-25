import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { searchIndex } from '../data/searchIndex'

/* ─── data ──────────────────────────────────────────────────── */

const collectionPages = [
  {
    icon: 'rocket_launch',
    title: 'Comenzar',
    desc: 'Configura Navigation 3 en tu proyecto. Dependencias para las versiones 1.0.1 (la que funciona) y 1.1.1 (oficial actual).',
    label: 'VER GUÍA',
    to: '/navigation3/get-started',
  },
  {
    icon: 'menu_book',
    title: 'Conceptos básicos',
    desc: 'Back stack como List<T>, EntryProvider con lambda y DSL, y NavDisplay completo con ejemplos de código.',
    label: 'VER GUÍA',
    to: '/navigation3/understand-basics',
  },
]

const latestUpdates = [
  {
    icon: 'route',
    badge: 'DEPENDENCIAS',
    title: 'Navigation 3 — Dependencias por versión',
    desc: 'Preservación de las dependencias de Navigation 3 para las versiones 1.0.1 (la que funciona) y 1.1.1 (oficial actual).',
    date: 'Abr 24, 2026',
    read: '5 min',
    to: '/navigation3/get-started',
  },
  {
    icon: 'code_blocks',
    badge: 'GUÍA',
    title: 'Comprender e implementar Navigation 3',
    desc: 'Back stack como List<T>, EntryProvider con lambda y DSL, y NavDisplay completo con ejemplos de código Kotlin.',
    date: 'Abr 24, 2026',
    read: '8 min',
    to: '/navigation3/understand-basics',
  },
]

/* ─── Hero search ────────────────────────────────────────────── */

function HeroSearch() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef(null)
  const navigate = useNavigate()

  const results = query.trim()
    ? searchIndex.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase())
      )
    : []

  useEffect(() => {
    function onOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onOutside)
    return () => document.removeEventListener('mousedown', onOutside)
  }, [])

  function handleSelect(path) {
    setQuery('')
    setOpen(false)
    navigate(path)
  }

  return (
    <div className="relative w-full max-w-xl mx-auto" ref={wrapperRef}>
      <div className="flex items-center bg-white border border-gray-300 rounded-xl shadow-sm overflow-hidden focus-within:ring-2 focus-within:ring-[#073042]/25 focus-within:border-[#073042]/60 transition-all duration-200">
        <span className="material-symbols-outlined text-gray-400 ml-5 shrink-0" style={{ fontSize: '20px' }}>
          search
        </span>
        <input
          type="text"
          placeholder="¿Qué estás buscando?"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true) }}
          onFocus={() => query.trim() && setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') { setOpen(false); setQuery('') }
          }}
          className="flex-1 py-4 pl-3 pr-2 text-[16px] text-[#191C1D] placeholder-gray-400 font-[Inter] focus:outline-none bg-transparent"
        />
        <button className="bg-[#073042] text-white text-sm font-medium px-6 py-4 hover:bg-[#0d4a60] active:bg-[#052535] transition-colors shrink-0">
          Buscar
        </button>
      </div>

      {open && query.trim() && (
        <div className="absolute top-full mt-2 left-0 right-0 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden z-50 anim-scale-in">
          {results.length > 0 ? (
            <ul>
              {results.map((item) => (
                <li key={item.path}>
                  <button
                    onClick={() => handleSelect(item.path)}
                    className="w-full text-left px-5 py-3.5 hover:bg-[#F8F9FA] transition-colors border-b border-gray-100 last:border-0 flex items-center gap-3"
                  >
                    <span className="material-symbols-outlined text-[#073042]/40 shrink-0" style={{ fontSize: '18px' }}>
                      description
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#073042]">{item.title}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>
                    </div>
                    <span className="text-[10px] text-gray-400 uppercase tracking-wide shrink-0">{item.section}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-5 py-4 text-sm text-gray-500 text-center">
              Sin resultados para "<span className="font-medium">{query}</span>"
            </div>
          )}
        </div>
      )}
    </div>
  )
}

/* ─── Hero (full-width, passed to Layout slot) ───────────────── */

function Hero() {
  return (
    <div className="w-full bg-white border-b border-gray-200 py-16 px-8 anim-fade-up">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-[44px] leading-[54px] font-bold tracking-[-0.025em] text-[#001A27] mb-4">
          Mi Documentación
        </h1>
        <p className="text-[17px] leading-[27px] text-[#42474C] mb-8 max-w-lg mx-auto">
          Referencias técnicas para Android development, guardadas antes de que cambien
          o desaparezcan de la documentación oficial.
        </p>

        <HeroSearch />

        {/* Tag pills */}
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <span className="text-xs font-medium bg-[#EFF7CF] text-[#5a6243] px-3 py-1.5 rounded-full border border-[#C2CAA5] select-none hover:bg-[#ddf0a0] transition-colors cursor-default">
            Navigation 3
          </span>
        </div>
      </div>
    </div>
  )
}

/* ─── Home page ──────────────────────────────────────────────── */

export default function Home() {
  return (
    <Layout hero={<Hero />}>

      {/* Overview card */}
      <div className="anim-fade-up anim-delay-1 mb-10 mt-2">
        <h2 className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-3">
          Overview
        </h2>
        <Link
          to="/navigation3/get-started"
          className="group flex items-start gap-5 bg-[#073042] text-white rounded-xl p-7 hover:bg-[#0d4a60] active:bg-[#052535] transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
        >
          <div className="w-11 h-11 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-white/20 transition-colors">
            <span className="material-symbols-outlined text-[#EFF7CF]" style={{ fontSize: '22px' }}>
              route
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[18px] font-semibold text-white">Navigation 3</span>
              <span className="text-[10px] font-semibold bg-[#EFF7CF] text-[#073042] px-2 py-0.5 rounded-full uppercase tracking-wide">
                Activo
              </span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Librería de navegación para Jetpack Compose. Cubre las versiones 1.0.1 y 1.1.1
              con sus dependencias exactas, conceptos básicos y ejemplos de código completos.
            </p>
            <div className="flex items-center gap-4 mt-3 text-xs text-white/50">
              <span>2 páginas</span>
              <span className="w-1 h-1 rounded-full bg-white/30" />
              <span>Actualizado Abr 2026</span>
            </div>
          </div>
          <span className="material-symbols-outlined text-white/40 group-hover:text-white/80 group-hover:translate-x-1 transition-all mt-1" style={{ fontSize: '20px' }}>
            arrow_forward
          </span>
        </Link>
      </div>

      {/* Collection cards */}
      <section className="anim-fade-up anim-delay-2 mb-14">
        <h2 className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-4">
          Navigation 3
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {collectionPages.map((card, i) => (
            <Link
              key={card.title}
              to={card.to}
              className={`group border border-gray-200 bg-white rounded-xl p-6 hover:border-[#073042]/30 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col anim-fade-up ${i === 0 ? 'anim-delay-3' : 'anim-delay-4'}`}
            >
              <span className="material-symbols-outlined text-[#073042] text-[28px] mb-4 block group-hover:scale-110 transition-transform duration-200">
                {card.icon}
              </span>
              <h3 className="text-[17px] font-semibold text-[#001A27] mb-2">{card.title}</h3>
              <p className="text-sm leading-relaxed text-[#42474C] mb-5 flex-1">{card.desc}</p>
              <span className="text-[11px] font-bold text-[#073042] flex items-center gap-1 group-hover:gap-2 transition-all uppercase tracking-wider">
                {card.label}
                <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>chevron_right</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Updates */}
      <section className="anim-fade-up anim-delay-3 border-t border-gray-200 pt-10 mb-14">
        <div className="flex items-center justify-between mb-7">
          <h2 className="text-[20px] font-semibold text-[#001A27]">Últimas actualizaciones</h2>
          <Link
            to="/navigation3/get-started"
            className="text-sm text-[#073042] font-medium flex items-center gap-0.5 hover:underline transition-colors"
          >
            Ver todo
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>chevron_right</span>
          </Link>
        </div>

        <div className="space-y-5">
          {latestUpdates.map((item, i) => (
            <Link
              key={item.to}
              to={item.to}
              className={`flex gap-5 items-start group hover:bg-white rounded-xl p-3 -mx-3 transition-all duration-200 hover:shadow-sm anim-fade-up ${i === 0 ? 'anim-delay-4' : 'anim-delay-5'}`}
            >
              <div className="w-36 h-24 shrink-0 rounded-lg bg-[#073042] border border-gray-200 flex items-center justify-center overflow-hidden group-hover:scale-[1.03] transition-transform duration-200">
                <span className="material-symbols-outlined text-[#EFF7CF] text-4xl">{item.icon}</span>
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[10px] uppercase tracking-widest text-[#5a6243] bg-[#EFF7CF] px-2 py-0.5 rounded font-semibold">
                  {item.badge}
                </span>
                <h4 className="text-[15px] font-semibold text-[#001A27] mt-2 mb-1 group-hover:text-[#073042] transition-colors leading-snug">
                  {item.title}
                </h4>
                <p className="text-sm text-[#42474C] line-clamp-2 leading-relaxed">{item.desc}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                  <span>{item.date}</span>
                  <span className="w-1 h-1 bg-gray-300 rounded-full" />
                  <span>{item.read} de lectura</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Stats — centered, at the bottom */}
      <div className="border-t border-gray-200 pt-10 pb-4 flex justify-center gap-10 anim-fade anim-delay-5">
        <div className="text-center">
          <p className="text-3xl font-bold text-[#073042]">1</p>
          <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest">Colección</p>
        </div>
        <div className="w-px bg-gray-200" />
        <div className="text-center">
          <p className="text-3xl font-bold text-[#073042]">2</p>
          <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest">Páginas</p>
        </div>
        <div className="w-px bg-gray-200" />
        <div className="text-center">
          <p className="text-3xl font-bold text-[#073042]">Abr 2026</p>
          <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest">Última actualización</p>
        </div>
      </div>

    </Layout>
  )
}
