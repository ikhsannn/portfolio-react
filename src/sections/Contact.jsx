import { useEffect, useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import { container } from '../components/container.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { track } from '@vercel/analytics'

const card = 'flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3'

function CardBody({ icon, label, value }) {
  return (
    <>
      <i className={`bi ${icon} w-5 text-lg text-slate-400`} aria-hidden="true" />
      <span className="min-w-0">
        <span className="block text-xs text-slate-400">{label}</span>
        <span className="block text-sm font-medium break-all text-white">{value}</span>
      </span>
    </>
  )
}

export default function Contact() {
  const { t, site } = useLang()
  const { contact } = site
  const [copied, setCopied] = useState(false)
  const waHref = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappText)}`

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  // Banyak laptop nggak punya aplikasi email default, jadi sediakan tombol salin
  const copyEmail = async () => {
    track('contact', { via: 'copy_email' })
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  return (
    <section id="contact" className={`bg-white dark:bg-slate-950 pb-20 md:pb-28 ${container}`}>
      <Reveal className="rounded-3xl bg-slate-950 px-6 py-16 text-center sm:px-12 md:py-20 dark:bg-slate-900 dark:ring-1 dark:ring-white/10">
        <div>
          <p className="mb-3 font-mono text-[13px] text-slate-400">{t.contactEyebrow}</p>
          <h2 className="mx-auto max-w-3xl text-3xl font-medium tracking-tight text-balance text-white md:text-5xl">
            {contact.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-slate-300">{contact.text}</p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              onClick={() => track('contact', { via: 'whatsapp' })}
              className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-white px-5 text-sm font-medium text-slate-900 transition-[background-color,transform] duration-150 hover:bg-slate-200 active:scale-[0.98]"
            >
              <i className="bi bi-whatsapp" /> {t.whatsapp}
            </a>
            <a
              href={`mailto:${contact.email}`}
              onClick={() => track('contact', { via: 'email' })}
              className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-white/20 px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/10"
            >
              <i className="bi bi-envelope" /> {t.emailMe}
            </a>
            <a
              href={contact.socials[0].href}
              target="_blank"
              rel="noreferrer"
              onClick={() => track('contact', { via: 'linkedin' })}
              className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-white/20 px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/10"
            >
              <i className="bi bi-linkedin" /> {t.linkedin}
            </a>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl gap-3 text-left md:grid-cols-[1.4fr_1fr_1fr]">
            <div className={`${card} pr-2`}>
              <a href={`mailto:${contact.email}`} className="flex min-w-0 flex-1 items-center gap-3">
                <CardBody icon="bi-envelope" label={t.email} value={contact.email} />
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={t.copyEmail}
                title={copied ? t.copied : t.copyEmail}
                className="flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-sm text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <i className={`bi ${copied ? 'bi-check2 text-emerald-400' : 'bi-copy'}`} aria-hidden="true" />
                {copied && <span className="text-xs text-emerald-400">{t.copied}</span>}
              </button>
            </div>
            <a href={contact.phoneHref} className={`${card} transition-colors hover:bg-white/10`}>
              <CardBody icon="bi-telephone" label={t.phone} value={contact.phone} />
            </a>
            <div className={card}>
              <CardBody icon="bi-geo-alt" label={t.location} value={contact.location} />
            </div>
          </div>

          <span className="sr-only" aria-live="polite">
            {copied ? t.copied : ''}
          </span>

          <div className="mt-8 flex justify-center gap-2">
            {contact.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <i className={`bi ${s.icon}`} />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
