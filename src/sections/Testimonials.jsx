import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import Section from '../components/Section.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import Reveal from '../components/Reveal.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function Testimonials() {
  const { t: ui, site } = useLang()
  return (
    <Section id="testimonials">
      <SectionTitle eyebrow={ui.testiEyebrow} title={ui.testiTitle} center />
      <Reveal delay={100}>
        <Swiper
          modules={[Autoplay, Pagination]}
          loop
          speed={600}
          autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true }}
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 16 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1200: { slidesPerView: 3, spaceBetween: 24 },
            1700: { slidesPerView: 4, spaceBetween: 24 },
          }}
        >
          {site.testimonials.map((t) => (
            <SwiperSlide key={t.name}>
              <figure className="flex h-full flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-6">
                <i className="bi bi-quote text-3xl leading-none text-slate-300 dark:text-slate-600" aria-hidden="true" />
                <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">{t.quote}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-200 dark:border-slate-800 pt-5">
                  <img
                    src={t.photo}
                    alt={t.name}
                    loading="lazy"
                    className="h-12 w-12 rounded-full object-cover bg-slate-200 dark:bg-slate-700"
                  />
                  <div>
                    <p className="font-medium text-slate-900 dark:text-slate-50">{t.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{t.title}</p>
                  </div>
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </Reveal>
    </Section>
  )
}
