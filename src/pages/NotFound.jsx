import { Link } from 'react-router-dom'
import { btnPrimary } from '../components/buttons.js'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function NotFound() {
  const { t, to } = useLang()
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center bg-white dark:bg-slate-950 px-4 pt-16 text-center">
      {/* React 19 memindahkan tag ini ke <head> */}
      <meta name="robots" content="noindex" />
      <p className="text-8xl font-semibold tracking-tight text-slate-200 dark:text-slate-800">404</p>
      <h1 className="mt-4 text-2xl font-medium">{t.notFoundTitle}</h1>
      <p className="mt-2 mb-8 text-slate-500 dark:text-slate-400">{t.notFoundText}</p>
      <Link to={to('/')} className={btnPrimary}>
        {t.backHome}
      </Link>
    </section>
  )
}
