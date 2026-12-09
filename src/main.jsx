import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import 'bootstrap-icons/font/bootstrap-icons.min.css'
import 'swiper/css'
import 'swiper/css/pagination'
import './index.css'
import App from './App.jsx'
import { LanguageProvider } from './i18n/LanguageContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </BrowserRouter>
    {/* Statistik pengunjung Vercel (aktifkan "Analytics" di dashboard project Vercel) */}
    <Analytics />
  </StrictMode>,
)
