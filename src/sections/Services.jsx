import Section from '../components/Section.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import Reveal from '../components/Reveal.jsx'
import { services } from '../data/site.js'

export default function Services() {
  return (
    <Section id="services" muted>
      <SectionTitle eyebrow="Services" title="How I can help" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <Reveal
            key={s.title}
            delay={i * 80}
            className="h-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6"
          >
            <i className={`bi ${s.icon} block text-lg leading-5 text-slate-400 dark:text-slate-500`} aria-hidden="true" />
            <h3 className="mt-6 mb-2 text-lg font-medium">{s.title}</h3>
            <p className="text-[15px] leading-relaxed text-slate-500 dark:text-slate-400">{s.description}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
