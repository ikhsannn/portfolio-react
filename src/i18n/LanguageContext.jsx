import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { ui } from './ui.js'
import * as siteEn from '../data/site.js'
import * as siteId from '../data/site.id.js'
import { projectsId } from '../data/projects.id.js'

const content = { en: siteEn, id: siteId }
const LangContext = createContext(null)

// Pilihan bahasa: yang pernah dipilih pengunjung -> bahasa browser -> English
function initialLang() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'en' || saved === 'id') return saved
  } catch {}
  return navigator.language?.toLowerCase().startsWith('id') ? 'id' : 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo(() => {
    const toggle = () =>
      setLang((l) => {
        const next = l === 'en' ? 'id' : 'en'
        try {
          localStorage.setItem('lang', next)
        } catch {}
        return next
      })
    // Gabungkan teks terjemahan project (kalau ada) ke data aslinya
    const localize = (p) => (lang === 'id' && projectsId[p.slug] ? { ...p, ...projectsId[p.slug] } : p)
    return { lang, toggle, t: ui[lang], site: content[lang], localize }
  }, [lang])

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
