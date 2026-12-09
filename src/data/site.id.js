// Versi Bahasa Indonesia dari site.js. Ikon, link, dan angka diambil dari site.js,
// jadi di sini cukup teksnya saja. Urutan item harus sama dengan site.js.

import * as en from './site.js'

// Ganti teks per item, sisanya (ikon, link) tetap dari versi English
const withText = (list, texts) => list.map((item, i) => ({ ...item, ...texts[i] }))

export const navItems = withText(en.navItems, [
  { label: 'Tentang' },
  { label: 'Pengalaman' },
  { label: 'Proyek' },
  { label: 'Keahlian' },
  { label: 'Layanan' },
  { label: 'Testimoni' },
  { label: 'Kontak' },
])

export const certificationsUrl = en.certificationsUrl

export const hero = {
  ...en.hero,
  availability: 'Terbuka untuk proyek freelance & posisi full-time',
  greeting: 'Halo, saya',
  description:
    'Saya membangun aplikasi web yang cepat dan andal dengan Laravel, CodeIgniter, dan tools frontend modern, membantu bisnis dan institusi mengubah proses manual menjadi produk digital yang rapi.',
  stats: withText(en.hero.stats, [{ label: 'Tahun pengalaman' }, { label: 'Proyek selesai' }, { label: 'Klien dilayani' }]),
}

export const about = {
  ...en.about,
  headline: 'Full-stack developer yang juga peka desain',
  paragraphs: [
    'Saya Full-Stack Web Developer yang berbasis di Jakarta dengan pengalaman profesional lebih dari lima tahun dan gelar Sarjana Teknik Informatika dari Universitas Indraprasta PGRI.',
    'Saya merancang antarmuka yang bersih dan modern serta membangun backend yang kokoh dengan PHP, Laravel, dan CodeIgniter. Saya senang bekerja erat dengan klien dan tim lintas fungsi untuk menghadirkan solusi yang skalabel dan menjawab masalah bisnis nyata.',
  ],
  facts: withText(en.about.facts, [
    { label: 'Lokasi' },
    { label: 'Pendidikan', value: 'S.Kom. Teknik Informatika' },
    { label: 'Email' },
    { label: 'Freelance', value: 'Tersedia' },
  ]),
  objective:
    'Saat ini terbuka untuk posisi dan proyek yang memadukan full-stack development, software engineering, dan desain UI/UX.',
}

export const experience = withText(en.experience, [
  {
    period: 'Jun 2025 – Sekarang',
    points: [
      'Merancang wireframe UI/UX dan antarmuka modern untuk aplikasi berbasis web',
      'Mengembangkan dan me-redesign aplikasi web yang skalabel dengan PHP, CodeIgniter, dan Laravel',
      'Mengelola deployment server, maintenance, dan integrasi kode melalui pipeline CI/CD dan SSH',
    ],
  },
  {
    period: 'Agu 2022 – Jan 2024',
    points: [
      'Melakukan wawancara pengguna dan menerjemahkan kebutuhan menjadi spesifikasi perangkat lunak',
      'Merancang, membangun, dan menguji aplikasi dari nol sesuai kebutuhan teknis dan bisnis',
      'Menangani maintenance, optimasi performa, dan perbaikan bug agar aplikasi tetap stabil',
    ],
  },
  {
    points: [
      'Memelihara dan mengoptimalkan aplikasi web yang sudah berjalan agar performa dan keandalannya terjaga',
      'Mengembangkan layanan backend dan aplikasi web dengan PHP native dan Laravel',
      'Melakukan pengujian, debugging, dan peningkatan performa secara bertahap',
    ],
  },
])

export const education = withText(en.education, [
  { role: 'Sarjana Komputer, Teknik Informatika', points: ['IPK 3,56 / 4,00'] },
])

export const organization = withText(en.organization, [
  {
    role: 'Kepala Divisi Komunikasi & Informasi',
    company: 'Unit Kegiatan Mahasiswa Basket, Universitas Indraprasta PGRI',
    points: [
      'Menyebarkan jadwal latihan dan pengumuman melalui WhatsApp dan Instagram',
      'Merencanakan dan menerbitkan konten media sosial secara konsisten untuk memperluas jangkauan online klub',
      'Mendesain poster dan kampanye musiman yang meningkatkan keterlibatan anggota',
    ],
  },
])

export const skillGroups = withText(en.skillGroups, [
  { title: 'Frontend' },
  { title: 'Backend' },
  { title: 'Database' },
  { title: 'Tools & Desain' },
])

export const services = withText(en.services, [
  {
    title: 'Pengembangan Web',
    description: 'Aplikasi web yang cepat, responsif, dan skalabel, dibangun sesuai tujuan bisnis Anda',
  },
  {
    title: 'Pengembangan Software',
    description: 'Sistem backend, API, dan software custom yang andal untuk logika bisnis yang kompleks',
  },
  {
    title: 'Desain UI/UX',
    description: 'Antarmuka dan alur pengguna yang intuitif, dirancang di Figma dan siap diteruskan ke tim development',
  },
  {
    title: 'Desain Grafis',
    description: 'Visual pemasaran, aset branding, dan konten media sosial yang konsisten dengan identitas brand',
  },
])

export const testimonials = withText(en.testimonials, [
  {
    quote:
      'Bekerja sama dengan Ikhsan di proyek Hellocation adalah pengalaman yang menyenangkan. Aplikasinya berjalan lancar, semua fitur sesuai permintaan, dan hasilnya sangat bisa diandalkan untuk evaluasi internal kami',
  },
  {
    quote:
      'Senang sekali bekerja dengan Ikhsan. Ia mengeksekusi desain kami dengan sempurna dan menyumbang ide kreatif yang meningkatkan pengalaman pengguna. Ia benar-benar menangkap nuansa ceria yang kami inginkan untuk Lovo',
  },
  {
    quote:
      'Kami membutuhkan sistem yang terpusat, aman, dan stabil, dan Ikhsan menghadirkannya lewat SafeZone. Aplikasinya sangat andal untuk mengelola data petugas dan menjadi pusat informasi kami',
    title: 'Manajemen, Meadow Green Residence 3',
  },
  {
    quote:
      'Kami sangat puas dengan hasil kerja Ikhsan. Alurnya, dari daftar penyakit hingga riwayat diagnosis, jelas dan terstruktur. Aplikasi desktop yang praktis dan menyelesaikan masalah yang kami hadapi di lapangan',
    title: 'Ketua, PMI Jakarta Selatan',
  },
  {
    quote:
      'Bekerja sama dengan Ikhsan adalah pengalaman yang luar biasa. Ia menghadirkan sistem manajemen aset yang andal dan mudah digunakan, yang menyederhanakan alur kerja administrasi kami',
    title: 'Dosen, Universitas Muhammadiyah Bandung',
  },
])

export const contact = {
  ...en.contact,
  heading: 'Punya proyek? Yuk wujudkan bersama',
  text: 'Ceritakan sedikit tentang proyek Anda atau posisi yang sedang Anda buka, dan saya akan segera membalas',
  whatsappText: 'Halo Ikhsan, saya sudah lihat portofolio kamu dan ingin ngobrol soal proyek.',
}
