import Section from '../components/Section.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import Reveal from '../components/Reveal.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function Skills() {
  const { t, site } = useLang()
  return (
    <Section id="skills">
      <SectionTitle
        eyebrow={t.skillsEyebrow}
        title={t.skillsTitle}
        description={t.skillsDesc}
      />
      <div className="grid gap-6 md:grid-cols-2">
        {site.skillGroups.map((g, gi) => (
          <Reveal key={g.icon} delay={(gi % 2) * 100} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
            <h3 className="mb-5 flex items-center gap-2.5 text-lg font-medium">
              <i className={`bi ${g.icon} w-5 text-lg leading-5 text-slate-400 dark:text-slate-500`} aria-hidden="true" />
              {g.title}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li
                  key={s.name}
                  className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 py-1 pr-3 pl-1 text-sm text-slate-700 dark:text-slate-300"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-[5px] bg-white">
                    <img src={s.icon} alt="" className="h-5 w-5 object-contain" loading="lazy" />
                  </span>
                  {s.name}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
