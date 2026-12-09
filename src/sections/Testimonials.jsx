import { lazy, Suspense } from 'react'
import Section from '../components/Section.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import Reveal from '../components/Reveal.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'

const TestimonialSlider = lazy(() => import('./TestimonialSlider.jsx'))

export default function Testimonials() {
  const { t: ui, site } = useLang()
  return (
    <Section id="testimonials">
      <SectionTitle eyebrow={ui.testiEyebrow} title={ui.testiTitle} center />
      <Reveal delay={100}>
        {/* Tinggi placeholder mendekati kartu asli, supaya halaman tidak loncat saat slider selesai dimuat */}
        <Suspense fallback={<div className="min-h-[300px]" />}>
          <TestimonialSlider testimonials={site.testimonials} />
        </Suspense>
      </Reveal>
    </Section>
  )
}
