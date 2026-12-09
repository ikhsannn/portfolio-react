# Portofolio Ikhsan Abdillah (React + Tailwind)

Versi React dari portofolio lama (HTML + Bootstrap). Konten dan gambar diambil dari versi lama (kalimatnya sudah dirapikan), desainnya diperbarui, dan sekarang pakai:

- **React 19** + **Vite 7**
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **React Router** untuk halaman detail project (`/projects/zetta`, `/projects/lovo`, dst.)
- **Swiper** untuk slider testimoni & screenshot project
- **Bootstrap Icons** 

## Jalankan di laptop

Butuh Node.js 20 ke atas.

```bash
npm install
npm run dev        # buka http://localhost:5173
npm run build      # hasil build ke folder dist/
npm run preview    # cek hasil build
```

## Edit konten

- `src/data/site.js`: profil, pengalaman, skill, layanan, testimoni, kontak (English).
- `src/data/site.id.js`: versi Bahasa Indonesia dari `site.js` (cukup teksnya, urutan item harus sama).
- `src/data/projects.js`: daftar project. Terjemahannya di `src/data/projects.id.js` (per slug).
- `src/i18n/ui.js`: teks tombol, judul section, dan label dalam dua bahasa.
- Angka "Projects delivered" dan "Clients served" dihitung otomatis dari `projects.js`.

### Tambah project baru

1. Tambah datanya di `projects.js` (+ terjemahan di `projects.id.js`, opsional).
2. Jalankan `npm run og-images` (macOS) untuk membuat gambar preview link di `public/assets/img/og/`.
3. Saat build, otomatis dibuat `dist/projects/<slug>.html` (preview WhatsApp/LinkedIn per project), `sitemap.xml`, dan `robots.txt`.

## Analytics

Statistik pengunjung pakai Vercel Analytics. Aktifkan sekali di dashboard Vercel: Project → Analytics → Enable.
