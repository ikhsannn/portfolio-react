import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { projects } from './src/data/projects.js'
import { projectsId } from './src/data/projects.id.js'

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

// Alamat lengkap halaman per bahasa: English di /..., Indonesia di /id/...
const pageHref = (url, lang, pg) => `${url}${lang === 'id' ? (pg === '/' ? '/id' : `/id${pg}`) : pg}`

// Sesuaikan HTML untuk satu bahasa & alamat: <html lang>, canonical, hreflang, og:url, og:locale
function localizePage(html, url, lang, pg) {
  const href = pageHref(url, lang, pg)
  html = html
    .replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
    .replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${href}"`)
    .replace(/(hreflang="(?:en|x-default)" href=")[^"]*"/g, `$1${pageHref(url, 'en', pg)}"`)
    .replace(/(hreflang="id" href=")[^"]*"/, `$1${pageHref(url, 'id', pg)}"`)
  html = setMeta(html, 'og:url', href)
  html = setMeta(html, 'og:locale', lang === 'id' ? 'id_ID' : 'en_US')
  html = setMeta(html, 'og:locale:alternate', lang === 'id' ? 'en_US' : 'id_ID')
  return html
}

// Deskripsi halaman utama versi Indonesia (versi English ada di index.html)
const homeDescriptionId =
  'Ikhsan Abdillah adalah full-stack web developer di Jakarta dengan pengalaman 5+ tahun membangun aplikasi web yang cepat dan andal dengan CodeIgniter, Laravel, dan tools frontend modern.'

// Saat build: bikin HTML per project dan per bahasa (supaya preview link WhatsApp/LinkedIn menampilkan
// project-nya, dan Google mengenali versi /id), plus sitemap.xml dan robots.txt.
// Website tetap SPA biasa, file ini cuma "pintu masuk" dengan meta berbeda.
function seoPages(url) {
  let outDir
  const write = (file, html) => {
    fs.mkdirSync(path.dirname(path.join(outDir, file)), { recursive: true })
    fs.writeFileSync(path.join(outDir, file), html)
  }
  return {
    name: 'seo-pages',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const index = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')

      // Halaman utama versi Indonesia -> /id
      let home = localizePage(index, url, 'id', '/')
      home = setMeta(home, 'description', homeDescriptionId)
      home = setMeta(home, 'og:description', homeDescriptionId)
      home = setMeta(home, 'twitter:description', homeDescriptionId)
      write('id.html', home)

      for (const lang of ['en', 'id']) {
        for (const base of projects) {
          const p = lang === 'id' ? { ...base, ...projectsId[base.slug] } : base
          const ogFile = `/assets/img/og/${p.slug}.jpg`
          const hasJpg = fs.existsSync(path.join(outDir, ogFile))
          const image = `${url}${hasJpg ? ogFile : p.thumbnail}`
          const title = `${p.title} · Ikhsan Abdillah`

          let html = localizePage(index, url, lang, `/projects/${p.slug}`)
            .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)
            // ukuran gambar project beda-beda, jadi baris ukuran logo dihapus
            .replace(/\s*<meta property="og:image:(width|height)"[^>]*>/g, '')
          html = setMeta(html, 'description', p.summary)
          html = setMeta(html, 'og:type', 'article')
          html = setMeta(html, 'og:title', title)
          html = setMeta(html, 'og:description', p.summary)
          html = setMeta(html, 'og:image', image)
          html = setMeta(html, 'og:image:type', hasJpg ? 'image/jpeg' : 'image/webp')
          html = setMeta(html, 'og:image:alt', p.title)
          html = setMeta(html, 'twitter:card', 'summary_large_image')
          html = setMeta(html, 'twitter:title', title)
          html = setMeta(html, 'twitter:description', p.summary)
          html = setMeta(html, 'twitter:image', image)
          // Data terstruktur per project: karya (CreativeWork) + jalur breadcrumb Beranda > Proyek > Judul
          if (url) {
            const pageUrl = pageHref(url, lang, `/projects/${p.slug}`)
            const home = pageHref(url, lang, '/')
            const ld = [
              {
                '@context': 'https://schema.org',
                '@type': 'CreativeWork',
                name: p.title,
                description: p.summary,
                url: pageUrl,
                image: `${url}${p.thumbnail}`,
                inLanguage: lang,
                dateCreated: p.year,
                keywords: p.stack.join(', '),
                creator: { '@type': 'Person', name: 'Ikhsan Abdillah', url: `${url}/` },
                ...(p.client ? { sourceOrganization: { '@type': 'Organization', name: p.client } } : {}),
                ...(p.link ? { sameAs: p.link.url } : {}),
              },
              {
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Ikhsan Abdillah', item: home },
                  { '@type': 'ListItem', position: 2, name: lang === 'id' ? 'Proyek' : 'Projects', item: `${home}#projects` },
                  { '@type': 'ListItem', position: 3, name: p.title, item: pageUrl },
                ],
              },
            ]
            const json = JSON.stringify(ld).replaceAll('<', '\\u003c')
            html = html.replace('</head>', `    <script type="application/ld+json">${json}</script>\n  </head>`)
          }
          write(`${lang === 'id' ? 'id/' : ''}projects/${p.slug}.html`, html)
        }
      }

      // Halaman 404 asli: Vercel menampilkannya dengan status 404 untuk alamat yang tidak ada,
      // jadi Google tidak mengindeks halaman "tidak ditemukan" sebagai halaman biasa.
      // Isinya tetap aplikasi React, yang lalu menampilkan komponen NotFound.
      write(
        '404.html',
        index
          .replace(/<title>[^<]*<\/title>/, '<title>404 · Ikhsan Abdillah</title>')
          .replace(/\s*<link rel="(?:canonical|alternate)"[^>]*>/g, '')
          .replace('<meta charset="UTF-8" />', '<meta charset="UTF-8" />\n    <meta name="robots" content="noindex" />'),
      )

      // sitemap butuh URL lengkap, jadi hanya dibuat kalau alamat website diketahui
      const robots = ['User-agent: *', 'Allow: /']
      if (url) {
        const pages = ['/', ...projects.map((p) => `/projects/${p.slug}`)]
        const entry = (lang, pg) =>
          [
            `  <url><loc>${pageHref(url, lang, pg)}</loc>`,
            `    <xhtml:link rel="alternate" hreflang="en" href="${pageHref(url, 'en', pg)}"/>`,
            `    <xhtml:link rel="alternate" hreflang="id" href="${pageHref(url, 'id', pg)}"/>`,
            '  </url>',
          ].join('\n')
        const sitemap = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
          ...pages.flatMap((pg) => [entry('en', pg), entry('id', pg)]),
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
