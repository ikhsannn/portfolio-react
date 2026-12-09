import { createContext, useContext, useEffect, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ui } from './ui.js'
import * as siteEn from '../data/site.js'
import * as siteId from '../data/site.id.js'
import { projectsId } from '../data/projects.id.js'

const content = { en: siteEn, id: siteId }
const LangContext = createContext(null)

// Bahasa ditentukan oleh URL: /id/... = Indonesia, selain itu English.
// Jadi tiap bahasa punya alamat sendiri yang bisa dibagikan dan diindeks Google.
// (Pengalihan ke /id untuk pengunjung yang memilih/berbahasa Indonesia ada di script index.html)
export function splitLang(pathname) {
  if (pathname === '/id' || pathname.startsWith('/id/')) return { lang: 'id', base: pathname.slice(3) || '/' }
  return { lang: 'en', base: pathname }
}

export const withLang = (lang, path) => (lang === 'id' ? (path === '/' ? '/id' : `/id${path}`) : path)

export function LanguageProvider({ children }) {
  const { pathname, search, hash } = useLocation()
  const navigate = useNavigate()
  const { lang, base } = splitLang(pathname)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo(() => {
    const choose = (next) => {
      if (next !== 'en' && next !== 'id') return
      try {
        localStorage.setItem('lang', next)
      } catch {}
      if (next !== lang) navigate({ pathname: withLang(next, base), search, hash }, { replace: true })
    }
    const toggle = () => choose(lang === 'en' ? 'id' : 'en')
    // Alamat halaman sesuai bahasa yang aktif, misal to('/projects/x') -> '/id/projects/x'
    const to = (path) => withLang(lang, path)
    // Gabungkan teks terjemahan project (kalau ada) ke data aslinya
    const localize = (p) => (lang === 'id' && projectsId[p.slug] ? { ...p, ...projectsId[p.slug] } : p)
    return { lang, basePath: base, setLang: choose, toggle, to, t: ui[lang], site: content[lang], localize }
  }, [lang, base, search, hash, navigate])

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
