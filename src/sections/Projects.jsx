import { useMemo, useState } from 'react'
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

export default function Projects() {
  const { t, localize } = useLang()
  const [filter, setFilter] = useState('all')
  const [featured, rest] = useMemo(() => {
    const all = projects.map(localize)
    const visible = filter === 'all' ? all : all.filter((p) => p.category === filter)
    return [visible.filter((p) => p.featured), visible.filter((p) => !p.featured)]
  }, [filter, localize])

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
    </Section>
  )
}
