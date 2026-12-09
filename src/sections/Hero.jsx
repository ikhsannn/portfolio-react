import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import useTyped from '../hooks/useTyped.js'
import { btnPrimary, btnSecondary } from '../components/buttons.js'
import { container } from '../components/container.js'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function Hero() {
  const { t, site } = useLang()
  const { hero, contact } = site
  const typed = useTyped(hero.typed)

  return (
    <section id="hero" className="flex items-center bg-white pt-32 pb-20 md:pt-36 md:pb-24 lg:min-h-[min(100svh,960px)] dark:bg-slate-950">
      <div className={`grid w-full items-center gap-16 lg:grid-cols-[1.15fr_0.85fr] ${container}`}>
        <Reveal className="@container">
          <p className="flex items-center gap-2 font-mono text-[13px] text-slate-500 dark:text-slate-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            {hero.availability}
          </p>

          <h1 className="mt-6 text-[clamp(2.75rem,6cqw,4.5rem)] leading-[1.05] font-semibold tracking-tight text-balance">
            {hero.greeting} {hero.name}
          </h1>

          <p className="mt-4 h-8 text-xl font-medium text-slate-700 sm:h-9 sm:text-2xl dark:text-slate-200">
            <span className="sr-only">{hero.typed.join(', ')}</span>
            <span aria-hidden="true">
              {typed}
              <span className="typed-cursor ml-0.5 font-light text-slate-400">|</span>
            </span>
          </p>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-500 dark:text-slate-400">{hero.description}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to={{ hash: '#projects' }} className={btnPrimary}>
              {t.viewWork} <i className="bi bi-arrow-right" />
            </Link>
            <Link to={{ hash: '#contact' }} className={btnSecondary}>
              {t.getInTouch}
            </Link>
          </div>

          <div className="mt-6 -ml-2 flex items-center gap-1">
            {contact.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-lg text-slate-500 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-50"
              >
                <i className={`bi ${s.icon}`} />
              </a>
            ))}
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-slate-200 border-t border-slate-200 pt-6 dark:divide-slate-800 dark:border-slate-800">
            {hero.stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-1 px-4 first:pl-0">
                <dt className="text-[13px] leading-snug text-slate-500 dark:text-slate-400">{s.label}</dt>
                <dd className="order-first text-3xl font-semibold tracking-tight text-slate-900 tabular-nums dark:text-slate-50">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={120} className="mx-auto w-full max-w-sm lg:max-w-none">
          <figure className="mx-auto w-[85%] max-w-[420px]">
            <div className="relative aspect-[4/5]">
              <div className="absolute inset-x-0 bottom-0 h-[82%] rounded-3xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-slate-900" />
              <img
                src={hero.photo}
                alt="Ikhsan Abdillah"
                className="absolute inset-x-0 bottom-0 mx-auto h-full w-auto object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_88%,transparent)]"
                fetchPriority="high"
              />
            </div>
            <figcaption className="mt-4 flex justify-between gap-4 font-mono text-[13px] text-slate-500 dark:text-slate-400">
              <span>{hero.mainStack}</span>
              <span>{contact.location}</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
