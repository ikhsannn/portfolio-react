import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'

// Halaman detail project baru dimuat saat dibuka, jadi halaman utama lebih ringan
const ProjectDetail = lazy(() => import('./pages/ProjectDetail.jsx'))

export default function App() {
  return (
    <Routes>
      {/* "/id?" = rute yang sama untuk English (/...) dan Indonesia (/id/...) */}
      <Route path="/id?" element={<Layout />}>
        <Route index element={<Home />} />
        <Route
          path="projects/:slug"
          element={
            <Suspense fallback={<div className="min-h-screen bg-white dark:bg-slate-950" />}>
              <ProjectDetail />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
