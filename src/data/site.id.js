// Versi Bahasa Indonesia dari site.js. Ikon, link, dan angka diambil dari site.js,
// jadi di sini cukup teksnya saja. Urutan item harus sama dengan site.js.
// Gaya bahasa: natural dan profesional, bukan terjemahan kata per kata dari versi English.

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
  availability: 'Terbuka untuk proyek freelance & kerja full-time',
  greeting: 'Halo, saya',
  description:
    'Saya membuat aplikasi web yang cepat dan stabil dengan CodeIgniter, Laravel, dan tools frontend modern, untuk membantu bisnis dan instansi beralih dari proses manual ke sistem digital yang rapi.',
  stats: withText(en.hero.stats, [{ label: 'Tahun pengalaman' }, { label: 'Proyek selesai' }, { label: 'Klien' }]),
}

export const about = {
  ...en.about,
  headline: 'Full-stack developer yang juga paham desain',
  paragraphs: [
    'Saya Full-Stack Web Developer di Jakarta dengan pengalaman lebih dari lima tahun, lulusan S1 Teknik Informatika Universitas Indraprasta PGRI.',
    'Saya terbiasa mengerjakan dua sisi sekaligus: merancang tampilan yang bersih dan modern, lalu membangun backend yang solid dengan PHP, Laravel, dan CodeIgniter. Saya suka bekerja dekat dengan klien dan tim, supaya aplikasi yang dibuat benar-benar menjawab masalah di lapangan dan mudah dikembangkan.',
  ],
  facts: withText(en.about.facts, [
    { label: 'Lokasi' },
    { label: 'Pendidikan', value: 'S.Kom. Teknik Informatika' },
    { label: 'Email' },
    { label: 'Freelance', value: 'Tersedia' },
  ]),
  objective:
    'Saat ini saya terbuka untuk posisi atau proyek di bidang full-stack development, software engineering, dan desain UI/UX.',
}

export const experience = withText(en.experience, [
  {
    period: 'Jun 2025 – Sekarang',
    points: [
      'Membuat wireframe dan desain UI/UX untuk aplikasi web',
      'Mengembangkan dan me-redesign aplikasi web dengan PHP, CodeIgniter, dan Laravel',
      'Mengurus deployment, maintenance server, dan integrasi kode lewat CI/CD dan SSH',
    ],
  },
  {
    period: 'Agu 2022 – Jan 2024',
    points: [
      'Mewawancarai pengguna dan menerjemahkan kebutuhan mereka menjadi spesifikasi software',
      'Merancang, membangun, dan menguji aplikasi dari nol sesuai kebutuhan bisnis dan teknis',
      'Menangani maintenance, optimasi performa, dan perbaikan bug supaya aplikasi tetap stabil',
    ],
  },
  {
    points: [
      'Merawat dan mengoptimalkan aplikasi web yang sudah berjalan supaya lebih cepat dan stabil',
      'Mengembangkan backend dan aplikasi web dengan PHP native dan Laravel',
      'Melakukan testing, debugging, dan perbaikan performa secara bertahap',
    ],
  },
])

export const education = withText(en.education, [
  { role: 'Sarjana Komputer, Teknik Informatika', points: ['IPK 3,56 / 4,00'] },
])

export const organization = withText(en.organization, [
  {
    role: 'Kepala Divisi Komunikasi & Informasi',
    company: 'UKM Basket, Universitas Indraprasta PGRI',
    points: [
      'Mengabarkan jadwal latihan dan pengumuman lewat WhatsApp dan Instagram',
      'Merencanakan dan mengunggah konten media sosial secara rutin untuk memperluas jangkauan klub',
      'Mendesain poster dan kampanye musiman yang membuat anggota lebih aktif',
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
    description: 'Aplikasi web yang cepat, responsif, dan mudah dikembangkan, dibuat sesuai kebutuhan bisnis Anda',
  },
  {
    title: 'Pengembangan Software',
    description: 'Backend, API, dan software custom yang andal untuk proses bisnis yang rumit',
  },
  {
    title: 'Desain UI/UX',
    description: 'Tampilan dan alur aplikasi yang mudah dipahami, didesain di Figma dan siap dikerjakan tim developer',
  },
  {
    title: 'Desain Grafis',
    description: 'Materi promosi, aset branding, dan konten media sosial yang selaras dengan identitas brand',
  },
])

export const testimonials = withText(en.testimonials, [
  {
    quote:
      'Senang bekerja sama dengan Ikhsan di proyek Hellocation. Aplikasinya lancar, semua fitur sesuai permintaan, dan sangat membantu evaluasi internal kami',
  },
  {
    quote:
      'Senang sekali bisa bekerja dengan Ikhsan. Desain kami dikerjakan dengan sangat rapi, dan dia juga menyumbang ide-ide kreatif yang membuat pengalaman pengguna jadi lebih baik. Nuansa ceria yang kami mau untuk Lovo benar-benar dapat',
  },
  {
    quote:
      'Kami butuh sistem yang terpusat, aman, dan stabil, dan Ikhsan mewujudkannya lewat SafeZone. Aplikasinya sangat bisa diandalkan untuk mengelola data petugas dan kini jadi pusat informasi kami',
    title: 'Manajemen, Meadow Green Residence 3',
  },
  {
    quote:
      'Kami sangat puas dengan hasil kerja Ikhsan. Alurnya jelas dan runtut, dari daftar penyakit sampai riwayat diagnosis. Aplikasi desktopnya praktis dan benar-benar menjawab masalah kami di lapangan',
    title: 'Ketua, PMI Jakarta Selatan',
  },
  {
    quote:
      'Bekerja sama dengan Ikhsan sangat menyenangkan. Sistem manajemen asetnya andal dan mudah dipakai, dan membuat pekerjaan administrasi kami jauh lebih ringkas',
    title: 'Dosen, Universitas Muhammadiyah Bandung',
  },
])

export const contact = {
  ...en.contact,
  heading: 'Punya proyek? Yuk, kita wujudkan bersama',
  text: 'Ceritakan sedikit soal proyek Anda atau posisi yang sedang dibuka, nanti saya balas secepatnya',
  whatsappText: 'Halo Ikhsan, saya sudah lihat portofolio kamu dan ingin ngobrol soal proyek.',
}
