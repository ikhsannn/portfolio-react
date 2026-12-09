import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Section from '../components/Section.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import Reveal from '../components/Reveal.jsx'
import { projects, projectFilters } from '../data/projects.js'
import { useLang } from '../i18n/LanguageContext.jsx'

export function ProjectCard({ p, featured = false }) {
  const { t, to } = useLang()
  return (
    <Link
      to={to(`/projects/${p.slug}`)}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors duration-150 hover:border-slate-400 dark:hover:border-slate-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <div className="relative overflow-hidden border-b border-slate-100 dark:border-slate-800 bg-slate-100 dark:bg-slate-800">
        <img
          src={p.thumbnail}
          alt={p.title}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
      </div>
      <div className={`flex flex-1 flex-col ${featured ? 'p-6 sm:p-7' : 'p-5'}`}>
        <div className="flex items-start justify-between gap-3">
          <p className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
            {t.categories[p.category]}
          </p>
          {p.link && (
            <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {t.live}
            </span>
          )}
        </div>
        <h3
          className={`mt-2 flex items-start justify-between gap-3 leading-snug font-medium ${
            featured ? 'text-xl sm:text-2xl' : 'text-lg'
          }`}
        >
          {p.title}
          <i className="bi bi-arrow-up-right shrink-0 text-base text-slate-300 transition-colors duration-150 group-hover:text-slate-900 dark:text-slate-600 dark:group-hover:text-slate-50" />
        </h3>
        <p
          className={`mt-2 flex-1 leading-relaxed text-slate-500 dark:text-slate-400 ${featured ? 'text-base' : 'text-sm'}`}
        >
          {p.summary}
        </p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {p.stack.map((t) => (
            <li key={t} className="rounded-[5px] bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  )
}

// true kalau layar selebar HP (di bawah breakpoint `sm` Tailwind = 640px)
function useIsMobile() {
  const query = '(max-width: 639px)'
  const [mobile, setMobile] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setMobile(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return mobile
}

// Versi HP: kartu digeser ke samping (scroll-snap bawaan browser, tanpa library),
// kartu berikutnya sedikit kelihatan di kanan sebagai tanda bisa digeser.
function ProjectCarousel({ items, resetKey }) {
  const { t } = useLang()
  const track = useRef(null)
  const [active, setActive] = useState(0)

  // Kembali ke kartu pertama saat filter diganti
  useEffect(() => {
    track.current?.scrollTo({ left: 0 })
    setActive(0)
  }, [resetKey])

  const step = () => {
    const el = track.current
    const first = el?.firstElementChild
    if (!first) return 1
    return first.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || 0)
  }
  const onScroll = () => {
    const el = track.current
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
    setActive(atEnd ? items.length - 1 : Math.round(el.scrollLeft / step()))
  }
  const go = (i) => {
    const target = Math.max(0, Math.min(items.length - 1, i))
    track.current?.scrollTo({ left: target * step(), behavior: 'smooth' })
  }

  const arrow =
    'flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 transition-[opacity,border-color] duration-150 hover:border-slate-900 dark:hover:border-slate-400 disabled:cursor-default disabled:opacity-40 disabled:hover:border-slate-300 dark:disabled:hover:border-slate-700'

  return (
    <Reveal>
      <div
        ref={track}
        onScroll={onScroll}
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="region"
        aria-roledescription="carousel"
        aria-label={t.projTitle}
      >
        {items.map((p, i) => (
          <div
            key={p.slug}
            className="w-[86%] shrink-0 snap-start"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${items.length}`}
          >
            <ProjectCard p={p} />
          </div>
        ))}
      </div>

      {items.length > 1 && (
        <div className="mt-6 flex items-center gap-4">
          <p className="font-mono text-sm text-slate-500 tabular-nums dark:text-slate-400" aria-live="polite">
            <span className="text-slate-900 dark:text-slate-50">{String(active + 1).padStart(2, '0')}</span>
            {' / '}
            {String(items.length).padStart(2, '0')}
          </p>
          <div className="h-0.5 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-300"
              style={{ width: `${((active + 1) / items.length) * 100}%` }}
            />
          </div>
          <div className="flex gap-2">
            <button type="button" className={arrow} onClick={() => go(active - 1)} disabled={active === 0} aria-label={t.prevSlide}>
              <i className="bi bi-arrow-left" />
            </button>
            <button
              type="button"
              className={arrow}
              onClick={() => go(active + 1)}
              disabled={active === items.length - 1}
              aria-label={t.nextSlide}
            >
              <i className="bi bi-arrow-right" />
            </button>
          </div>
        </div>
      )}
    </Reveal>
  )
}

export default function Projects() {
  const { t, localize } = useLang()
  const isMobile = useIsMobile()
  const [filter, setFilter] = useState('all')
  const [featured, rest] = useMemo(() => {
    const all = projects.map(localize)
    const visible = filter === 'all' ? all : all.filter((p) => p.category === filter)
    return [visible.filter((p) => p.featured), visible.filter((p) => !p.featured)]
  }, [filter, localize])
  const mobileItems = useMemo(() => [...featured, ...rest], [featured, rest])

  return (
    <Section id="projects" muted>
      <SectionTitle
        eyebrow={t.projEyebrow}
        title={t.projTitle}
        description={t.projDesc}
      />
      <Reveal delay={100} className="-mt-4 mb-10 overflow-x-auto pb-1">
        <div className="inline-flex gap-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1">
          {projectFilters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`h-9 cursor-pointer rounded-lg px-4 text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                filter === f ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-50'
              }`}
            >
              {t.categories[f]}
            </button>
          ))}
        </div>
      </Reveal>

      {isMobile ? (
        <ProjectCarousel items={mobileItems} resetKey={filter} />
      ) : (
        <>
          {featured.length > 0 && (
            <div className={`mb-6 grid gap-6 ${featured.length > 1 ? 'md:grid-cols-2' : ''}`}>
              {featured.map((p, i) => (
                <Reveal key={p.slug} delay={i * 80}>
                  <ProjectCard p={p} featured />
                </Reveal>
              ))}
            </div>
          )}

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 4) * 80}>
                <ProjectCard p={p} />
              </Reveal>
            ))}
          </div>
        </>
      )}
    </Section>
  )
}
