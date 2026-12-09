import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import Reveal from '../components/Reveal.jsx'
import Lightbox from '../components/Lightbox.jsx'
import { container } from '../components/container.js'
import NotFound from './NotFound.jsx'
import { projects, getProject } from '../data/projects.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { track } from '@vercel/analytics'
import { defaultTitle } from '../components/pageTitle.js'

function CaseBlock({ label, children }) {
  return (
    <div>
      <h2 className="mb-3 flex items-center gap-3 text-xl font-medium">
        <span className="h-5 w-1 rounded-full bg-accent" />
        {label}
      </h2>
      <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-300">{children}</p>
    </div>
  )
}

function NeighbourLink({ project, label, align }) {
  const { to } = useLang()
  const isPrev = align === 'left'
  return (
    <Link
      to={to(`/projects/${project.slug}`)}
      className={`group flex items-center gap-5 ${isPrev ? '' : 'flex-row-reverse text-right sm:col-start-2'}`}
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 text-xl transition-colors group-hover:border-slate-900 dark:group-hover:border-slate-400">
        <i className={`bi ${isPrev ? 'bi-arrow-left' : 'bi-arrow-right'}`} />
      </span>
      <div className="min-w-0">
        <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
        <p className="mt-1 text-xl font-medium text-slate-900 dark:text-slate-50 transition-colors group-hover:text-accent md:text-2xl">
          {project.title}
        </p>
      </div>
    </Link>
  )
}

// Pindah ke project lain (tombol sebelumnya/berikutnya) memakai halaman yang sama.
// `key` memaksa halaman dibuat ulang, supaya slider mulai dari gambar pertama dan state lama tidak terbawa.
export default function ProjectDetail() {
  const { slug } = useParams()
  return <ProjectPage key={slug} slug={slug} />
}

function ProjectPage({ slug }) {
  const { t, to, localize } = useLang()
  const base = getProject(slug)
  const project = base && localize(base)
  const title = project?.title
  const [lightboxIndex, setLightboxIndex] = useState(null)

  useEffect(() => {
    if (title) document.title = `${title} · Ikhsan Abdillah`
    return () => {
      document.title = defaultTitle
    }
  }, [title])

  if (!project) return <NotFound />

  const idx = projects.indexOf(base)
  const prev = localize(projects[(idx - 1 + projects.length) % projects.length])
  const next = localize(projects[(idx + 1) % projects.length])
  const gallery = project.images.map((src, i) => ({ src, title: `${project.title} (${i + 1}/${project.images.length})` }))

  const info = [
    { label: t.client, value: project.client },
    { label: t.category, value: t.categories[project.category] },
    { label: t.year, value: project.year },
    { label: t.role, value: project.role },
    { label: t.visibility, value: t.visibilityValue[project.visibility] ?? project.visibility },
  ]

  return (
    <article className="bg-white dark:bg-slate-950 pt-28 pb-20 md:pt-32">
      <div className={container}>
        <Reveal>
          <Link
            to={{ pathname: to('/'), hash: '#projects' }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 dark:text-slate-400 transition-colors hover:text-slate-900 dark:hover:text-slate-50"
          >
            <i className="bi bi-arrow-left" /> {t.allProjects}
          </Link>
          <p className="mt-8 font-mono text-[13px] text-slate-500 dark:text-slate-400">
            {t.categories[project.category]}
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl leading-tight font-semibold tracking-tight text-balance md:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-500 dark:text-slate-400">{project.summary}</p>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px] xl:gap-14">
          <div className="min-w-0">
            <Reveal delay={100} className="overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-2 shadow-sm sm:p-3">
              <Swiper
                modules={[Autoplay, Pagination]}
                loop
                speed={600}
                autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
                pagination={{ clickable: true }}
                className="!pb-4"
              >
                {project.images.map((src, i) => (
                  <SwiperSlide key={src}>
                    <button
                      type="button"
                      className="block w-full cursor-zoom-in overflow-hidden rounded-2xl"
                      onClick={() => setLightboxIndex(i)}
                      aria-label={t.enlarge}
                    >
                      <img
                        src={src}
                        alt={`${project.title} ${t.screenshot} ${i + 1}`}
                        className="w-full"
                        loading={i === 0 ? 'eager' : 'lazy'}
                        fetchPriority={i === 0 ? 'high' : undefined}
                        decoding="async"
                      />
                    </button>
                  </SwiperSlide>
                ))}
              </Swiper>
            </Reveal>

            <Reveal delay={100} className="mt-14 max-w-4xl space-y-10">
              <CaseBlock label={t.overview}>{project.overview}</CaseBlock>
              <CaseBlock label={t.challenge}>{project.challenge}</CaseBlock>
              <CaseBlock label={t.solution}>{project.solution}</CaseBlock>
            </Reveal>
          </div>

          <Reveal delay={200} className="self-start lg:sticky lg:top-28">
            <aside className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-6">
              <h3 className="mb-4 text-base font-medium">{t.projectDetails}</h3>
              <dl className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                {info.map((row) => (
                  <div key={row.label} className="flex justify-between gap-4 py-3">
                    <dt className="text-slate-500 dark:text-slate-400">{row.label}</dt>
                    <dd className="text-right font-semibold text-slate-900 dark:text-slate-50">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 mb-2.5 text-sm text-slate-500 dark:text-slate-400">{t.techStack}</p>
              <ul className="flex flex-wrap gap-1.5">
                {project.stack.map((t) => (
                  <li key={t} className="rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-2 py-1 text-xs font-medium text-slate-700 dark:text-slate-300">
                    {t}
                  </li>
                ))}
              </ul>
              {project.link ? (
                <a
                  href={project.link.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => track('visit_live', { project: project.slug })}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent dark:bg-accent dark:hover:bg-accent-dark"
                >
                  {t.visitLive} <i className="bi bi-arrow-up-right" />
                </a>
              ) : (
                <p className="mt-6 flex items-center justify-center gap-2 rounded-full border border-dashed border-slate-300 dark:border-slate-700 px-6 py-3 text-sm font-medium text-slate-500 dark:text-slate-400">
                  <i className="bi bi-lock" /> {t.privateProject}
                </p>
              )}
            </aside>
          </Reveal>
        </div>

        <Reveal className="mt-20 grid gap-8 border-t border-slate-200 dark:border-slate-800 pt-10 sm:grid-cols-2">
          <NeighbourLink project={prev} label={t.prevProject} align="left" />
          <NeighbourLink project={next} label={t.nextProject} align="right" />
        </Reveal>
      </div>

      <Lightbox images={gallery} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onChange={setLightboxIndex} />
    </article>
  )
}
