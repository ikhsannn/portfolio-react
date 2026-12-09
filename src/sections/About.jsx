import Section from '../components/Section.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import Reveal from '../components/Reveal.jsx'
import { btnPrimary } from '../components/buttons.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { track } from '@vercel/analytics'

export default function About() {
  const { t, site } = useLang()
  const { about, certificationsUrl } = site
  return (
    <Section id="about" muted>
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 xl:gap-24">
        <div>
          <SectionTitle eyebrow={t.aboutEyebrow} title={about.headline} />
          <Reveal delay={100} className="-mt-4 max-w-3xl space-y-5 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="border-l-2 border-slate-300 pl-4 text-base text-slate-500 dark:border-slate-700 dark:text-slate-400">{about.objective}</p>
          </Reveal>
          <Reveal delay={150} className="mt-8 flex flex-wrap items-center gap-6">
            <a href={about.cv} target="_blank" rel="noreferrer" className={btnPrimary} onClick={() => track('cv_download')}>
              <i className="bi bi-file-earmark-arrow-down" /> {t.downloadCv}
            </a>
            <a
              href={certificationsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 underline-offset-4 transition-colors duration-150 hover:text-slate-900 hover:underline dark:text-slate-300 dark:hover:text-slate-50"
            >
              {t.viewCerts} <i className="bi bi-arrow-up-right" />
            </a>
          </Reveal>
        </div>

        <Reveal delay={200} className="grid content-start gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-1 2xl:grid-cols-2">
          {about.facts.map((f) => (
            <div
              key={f.label}
              className="flex items-start gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
            >
              <i className={`bi ${f.icon} mt-0.5 w-5 shrink-0 text-lg leading-5 text-slate-400 dark:text-slate-500`} aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm text-slate-500 dark:text-slate-400">{f.label}</p>
                <p className="mt-1 font-medium text-slate-900 dark:text-slate-50 [overflow-wrap:anywhere]">{f.value}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  )
}
