import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext.jsx'
import { container } from './container.js'
import useTheme from '../hooks/useTheme.js'
import LanguageSwitcher from './LanguageSwitcher.jsx'

export default function Navbar({ activeSection }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
    const { theme, toggle } = useTheme()
  const { t, site, to, basePath } = useLang()
  const { navItems } = site
  const isDark = theme === 'dark'
  const onHome = basePath === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [basePath])

  const go = (href) => {
    setOpen(false)
    if (onHome) document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-200 ${
        open
          ? 'border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950'
          : scrolled
            ? 'border-b border-slate-200/70 dark:border-slate-800/70 bg-white/80 dark:bg-slate-950/80 backdrop-blur-lg'
            : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className={`flex h-20 items-center justify-between ${container}`}>
        <Link to={to('/')} onClick={() => onHome && window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Home">
          <img src="/assets/img/sansite-color.webp" alt="SANSITE" className="h-12 w-auto dark:hidden" />
          <img src="/assets/img/sansite-white.webp" alt="SANSITE" className="hidden h-12 w-auto dark:block" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {navItems.map((item) => {
            const active = onHome && activeSection === item.href.slice(1)
            return (
              <Link
                key={item.href}
                to={{ pathname: to('/'), hash: item.href }}
                onClick={() => go(item.href)}
                className={`relative rounded-lg px-3 py-2 text-[15px] font-medium transition-colors duration-150 xl:px-4 ${
                  active ? 'text-slate-900 dark:text-slate-50' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-50'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent transition-transform duration-200 xl:inset-x-4 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={isDark ? t.switchLight : t.switchDark}
            title={isDark ? t.lightMode : t.darkMode}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] border border-slate-200 bg-white text-lg text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:text-white"
          >
            <i className={`bi ${isDark ? 'bi-sun' : 'bi-moon-stars'}`} />
          </button>
          <LanguageSwitcher />
          <button
            type="button"
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xl text-slate-800 dark:text-slate-200 lg:hidden"
          >
            <i className={`bi ${open ? 'bi-x-lg' : 'bi-list'}`} />
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {open && (
      <div className="menu-in lg:hidden">
        <nav className={`space-y-1 pt-2 pb-5 ${container}`} aria-label="Mobile">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={{ pathname: to('/'), hash: item.href }}
              onClick={() => go(item.href)}
              className={`block rounded-[10px] px-4 py-3 text-base font-medium ${
                onHome && activeSection === item.href.slice(1) ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-50' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      )}
    </header>
  )
}
