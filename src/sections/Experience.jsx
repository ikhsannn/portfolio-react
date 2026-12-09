import Section from '../components/Section.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import Reveal from '../components/Reveal.jsx'
import { experience, education, organization } from '../data/site.js'

function TimelineItem({ item, current }) {
  return (
    <li className="group relative pb-10 pl-8 last:pb-0">
      <span className="absolute top-0 bottom-0 left-1.5 w-px bg-slate-200 group-last:hidden dark:bg-slate-800" />
      <span
        className={`absolute top-2 left-0 h-3 w-3 -translate-x-[0.5px] rounded-full ring-4 ring-white dark:ring-slate-900 ${
          current ? 'bg-accent' : 'bg-slate-300 dark:bg-slate-600'
        }`}
      />
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h4 className="text-lg font-medium">{item.role}</h4>
        <span className="font-mono text-[13px] whitespace-nowrap text-slate-500 tabular-nums dark:text-slate-400">{item.period}</span>
      </div>
      <p className="mt-1 text-slate-600 dark:text-slate-300">{item.company}</p>
      <ul className="mt-3 space-y-2">
        {item.points.map((p) => (
          <li key={p} className="flex gap-2.5 text-[15px] leading-relaxed text-slate-500 dark:text-slate-400">
            <i className="bi bi-check2 mt-0.5 text-slate-400 dark:text-slate-500" aria-hidden="true" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </li>
  )
}

function Block({ title, icon, items, highlightFirst }) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8">
      <h3 className="mb-8 flex items-center gap-2.5 text-xl font-medium">
        <i className={`bi ${icon} w-5 text-lg leading-5 text-slate-400 dark:text-slate-500`} aria-hidden="true" />
        {title}
      </h3>
      <ol>
        {items.map((item, i) => (
          <TimelineItem key={item.role} item={item} current={highlightFirst && i === 0} />
        ))}
      </ol>
    </div>
  )
}

export default function Experience() {
  return (
    <Section id="experience">
      <SectionTitle
        eyebrow="Experience"
        title="Where I have worked and studied"
        description="More than five years of building, shipping, and maintaining production web applications."
      />
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <Reveal delay={100}>
          <Block title="Professional experience" icon="bi-briefcase" items={experience} highlightFirst />
        </Reveal>
        <Reveal delay={200} className="space-y-6">
          <Block title="Education" icon="bi-mortarboard" items={education} />
          <Block title="Organization" icon="bi-people" items={organization} />
        </Reveal>
      </div>
    </Section>
  )
}
