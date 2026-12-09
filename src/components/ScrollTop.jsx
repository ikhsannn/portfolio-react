import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function ScrollTop() {
  const { t } = useLang()
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      aria-label={t.scrollTop}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed right-5 bottom-5 z-40 flex h-11 w-11 items-center justify-center rounded-[10px] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 shadow-sm transition-[opacity,transform,color,border-color] duration-200 hover:border-slate-900 dark:hover:border-slate-400 hover:text-slate-900 dark:hover:text-slate-50 ${
        show ? 'visible opacity-100' : 'invisible translate-y-3 opacity-0'
      }`}
    >
      <i className="bi bi-arrow-up text-lg" />
    </button>
  )
}
