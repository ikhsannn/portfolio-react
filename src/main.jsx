import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import 'bootstrap-icons/font/bootstrap-icons.min.css'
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
    {/* Kecepatan website di HP/laptop pengunjung asli (aktifkan "Speed Insights" di dashboard Vercel) */}
    <SpeedInsights />
  </StrictMode>,
)
