#!/bin/sh
# Bikin gambar preview link (og:image) JPG 1200px untuk setiap project dari thumbnail-nya.
# WhatsApp & beberapa aplikasi chat belum konsisten menampilkan WebP, jadi pakai JPG.
# Jalankan setelah menambah project baru:  npm run og-images   (pakai `sips`, bawaan macOS)
set -e
cd "$(dirname "$0")/.."
mkdir -p public/assets/img/og
node -e "import('./src/data/projects.js').then(m => m.projects.forEach(p => console.log(p.slug + ' ' + p.thumbnail)))" |
while read -r slug thumb; do
  out="public/assets/img/og/$slug.jpg"
  sips -s format jpeg -s formatOptions 80 --resampleWidth 1200 "public$thumb" --out "$out" >/dev/null
  echo "✓ $out"
done
