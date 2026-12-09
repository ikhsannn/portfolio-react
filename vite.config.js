import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { projects } from './src/data/projects.js'

// Alamat website untuk meta og:image / og:url (preview link harus pakai URL lengkap).
// Urutan: SITE_URL (kalau diisi manual, misal domain sendiri) -> domain production Vercel -> URL deploy Vercel.
function siteUrl(mode) {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env }
  const raw = env.SITE_URL || env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL || ''
  if (!raw) return ''
  return (raw.startsWith('http') ? raw : `https://${raw}`).replace(/\/+$/, '')
}

const escapeHtml = (s) =>
  String(s).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

// Ganti isi <meta name|property="key" content="..."> di HTML
function setMeta(html, key, value) {
  const re = new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*(")`)
  return html.replace(re, `$1${escapeHtml(value)}$2`)
}

// Saat build: bikin HTML per project (supaya preview link WhatsApp/LinkedIn menampilkan project-nya),
// plus sitemap.xml dan robots.txt. Website tetap SPA biasa, file ini cuma "pintu masuk" dengan meta berbeda.
function seoPages(url) {
  let outDir
  return {
    name: 'seo-pages',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const index = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')
      fs.mkdirSync(path.join(outDir, 'projects'), { recursive: true })

      for (const p of projects) {
        const pageUrl = `${url}/projects/${p.slug}`
        const ogFile = `/assets/img/og/${p.slug}.jpg`
        const hasJpg = fs.existsSync(path.join(outDir, ogFile))
        const image = `${url}${hasJpg ? ogFile : p.thumbnail}`
        const title = `${p.title} · Ikhsan Abdillah`

        let html = index
          .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)
          .replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${pageUrl}"`)
          // ukuran gambar project beda-beda, jadi baris ukuran logo dihapus
          .replace(/\s*<meta property="og:image:(width|height)"[^>]*>/g, '')
        html = setMeta(html, 'description', p.summary)
        html = setMeta(html, 'og:type', 'article')
        html = setMeta(html, 'og:title', title)
        html = setMeta(html, 'og:description', p.summary)
        html = setMeta(html, 'og:url', pageUrl)
        html = setMeta(html, 'og:image', image)
        html = setMeta(html, 'og:image:type', hasJpg ? 'image/jpeg' : 'image/webp')
        html = setMeta(html, 'og:image:alt', p.title)
        html = setMeta(html, 'twitter:card', 'summary_large_image')
        html = setMeta(html, 'twitter:title', title)
        html = setMeta(html, 'twitter:description', p.summary)
        html = setMeta(html, 'twitter:image', image)
        fs.writeFileSync(path.join(outDir, 'projects', `${p.slug}.html`), html)
      }

      // sitemap butuh URL lengkap, jadi hanya dibuat kalau alamat website diketahui
      const robots = ['User-agent: *', 'Allow: /']
      if (url) {
        const pages = ['/', ...projects.map((p) => `/projects/${p.slug}`)]
        const sitemap = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...pages.map((pg) => `  <url><loc>${url}${pg === '/' ? '/' : pg}</loc></url>`),
          '</urlset>',
          '',
        ].join('\n')
        fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap)
        robots.push('', `Sitemap: ${url}/sitemap.xml`)
      }
      fs.writeFileSync(path.join(outDir, 'robots.txt'), robots.join('\n') + '\n')
    },
  }
}

export default defineConfig(({ mode }) => {
  const url = siteUrl(mode)
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'inject-site-url',
        transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', url),
      },
      seoPages(url),
    ],
  }
})
