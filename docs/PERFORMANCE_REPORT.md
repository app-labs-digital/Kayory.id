# Audit responsif dan performa Kayory.id

Pengukuran 5 Desember 2026 membandingkan snapshot produksi dari working tree sebelum putaran ini dengan hasil static export. Kedua build memakai Next.js 16.4.6, React 19.3.1, Model Viewer 4.4.0, Three.js 0.183.2, GSAP 3.15.0, dan Lenis 1.3.27.

## Responsif dan fungsi

- Navbar tetap mengambang. Offset anchor dihitung dari batas bawah navbar aktual. Indikator aktif mengikuti posisi section, dan tombol WhatsApp serta Menu dapat diakses pada layar sempit.
- Hero memakai tinggi panggung yang lebih rendah pada ponsel pendek dan landscape, dengan ruang tetap untuk poster dan model. Daftar produk memakai tiga kolom di desktop, dua pada 360–768 px, dan satu di bawah 360 px. Tombol kategori mempunyai tinggi minimal 44 px dan nama panjang bisa membungkus.
- About menyediakan ruang khusus untuk foto di bawah headline pada ponsel. Judul dekoratif Gallery memakai ukuran fluida. Tombol tahap Process, tautan peta, dan tautan footer memiliki target sentuh lebih besar. Label Contact dapat membungkus.
- Foto bahan menempati panel Materials yang sudah ada. Tatami & cameleon menampilkan status ketersediaan karena bahan tersebut belum dapat dipastikan dari foto tambahan.
- Modal memakai foto asli, navigasi foto, dan panel putih secara default. Tiga pilihan latar panel terpisah dari pilihan warna produk untuk pesan WhatsApp. Tombol tutup menetap saat modal digulir, fokus kembali ke pemicu, dan halaman belakang tetap terkunci saat modal terbuka.
- Reload membersihkan hash dan posisi scroll sebelum hidrasi, lalu memulai ulang state. Navigasi baru ke anchor tetap tersedia. Cache resource mengikuti cache HTTP biasa.
- Cutout SIBUE dan kedua varian Velcro diperiksa pada latar gelap, putih, dan checkerboard. Bagian karet putih asli pada SIBUE tetap terlihat, dan velcro belakang menggunakan area alpha solid. Foto toko dan file sumber foto diperiksa terhadap snapshot awal.

[Screenshot desktop 1440 px](performance-evidence/desktop-1440.webp) · [Screenshot mobile 390 px](performance-evidence/mobile-390.webp) · [Pemeriksaan cutout](performance-evidence/cutouts.webp)

## Cara ukur

Lighthouse 12.8.2 dijalankan pada Chromium headless dengan SwiftShader, memakai preset bawaan Mobile dan Desktop, masing-masing tiga pengulangan untuk tiap build. Tabel memakai median. Server baseline menyajikan respons asli, sedangkan preview final memakai Brotli untuk teks dan ETag untuk validasi cache. Angka transfer mengukur gabungan dampak pipeline aset dan konfigurasi preview lokal. Nilai benchmark CPU pada berkas pengukuran memperlihatkan variasi antarrun. Pengukuran ini memakai emulasi dan perangkat lunak GPU. INP pengguna produksi dan VRAM fisik memerlukan pengukuran di luar audit ini.

## Hasil pengukuran

| Metrik | Mobile awal | Mobile optimasi | Desktop awal | Desktop optimasi |
| --- | ---: | ---: | ---: | ---: |
| Performance | 41 | 65 | 56 | 76 |
| Accessibility | 96 | 96 | 96 | 96 |
| Best Practices | 96 | 96 | 100 | 100 |
| SEO | 100 | 100 | 100 | 100 |
| LCP | 13,63 s | 3,12 s | 2,74 s | 0,63 s |
| CLS | 0 | 0 | 0 | 0 |
| TBT | 2.739 ms | 2.504 ms | 772 ms | 572 ms |
| Time to Interactive (lab) | 16,00 s | 7,19 s | 3,37 s | 1,70 s |
| Transfer total | 3,71 MB | 1,90 MB | 3,59 MB | 1,76 MB |
| Transfer JS | 1,72 MB | 0,46 MB | 1,72 MB | 0,46 MB |
| Transfer gambar | 0,38 MB | 0,30 MB | 0,26 MB | 0,16 MB |
| GLB dalam pengukuran awal | 1 | 1 | 1 | 1 |

LCP dan transfer turun. Target Performance 90 mobile, 95 desktop, dan TBT 200 ms belum tercapai. LCP desktop memenuhi target 2,5 s, sedangkan LCP mobile belum memenuhi target pada median simulasi. Skor aksesibilitas, Best Practices, SEO, dan CLS memenuhi ambang pada run ini. Trace lokal masih menunjukkan tugas panjang saat evaluasi bundle renderer dan startup WebGL. Pengujian memakai WebGL SwiftShader, jadi angka tersebut perlu dipisahkan dari hasil GPU perangkat pengguna. Putaran awal optimasi juga diukur. Pemuatan animasi scroll berdasarkan kedekatan, poster yang tampil sebelum inisialisasi renderer, dan penskalaan minimum pada perangkat sentuh diterapkan pada iterasi berikutnya.

### Muatan, jaringan, dan cache

- Seluruh keluaran chunk JS mentah berubah dari 1,83 MB (9 file) menjadi 1,85 MB (13 file). Modal dan animasi dipisahkan ke chunk yang dipakai saat dibutuhkan. Transfer aktual tercantum pada tabel Lighthouse dan termasuk Brotli pada preview final.
- Folder foto publik dalam hasil ekspor bertambah dari 16,63 MB menjadi 18,69 MB. 55 poster/varian responsif menambah 2,06 MB. File asli dipertahankan, dan browser memilih satu resolusi per gambar lewat `srcset`. Format font lokal dikonversi dari TTF sekitar 137 kB ke WOFF2 sekitar 49 kB pada jalur kritis.
- Sampel Chrome seluler memakai slow 4G emulasi sebesar 1,44 Mbit/s, RTT 150 ms dan CPU 4×. Transfer dicatat hingga model pertama siap. Cache hangat memakai reload biasa dalam konteks yang sama.

| Build | Cache | Hingga model siap | Transfer (byte) | GLB (byte) | Hit cache / permintaan |
| --- | --- | ---: | ---: | ---: | ---: |
| Baseline | cold | 20,79 s | 3.501.352 | 1.349.127 | 0 / 13 |
| Baseline | warm | 12,05 s | 1.565.705 | 1.349.127 | 10 / 13 |
| Optimasi | cold | 11,05 s | 1.803.972 | 1.059.536 | 0 / 14 |
| Optimasi | warm | 2,25 s | 513 | 0 | 13 / 14 |

### Model dan kualitas visual

| Produk | GLB awal | GLB aktif | Verteks awal | Segitiga | Mesh / material / primitif awal | Tekstur awal |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| keychain-acrylic | 1,35 MB | 1,06 MB | 18.538 | 35.336 | 16 / 4 / 16 | 1024×1024 |
| keychain-rubber | 0,60 MB | 0,50 MB | 10.078 | 15.944 | 15 / 4 / 15 | 362×808 |
| keychain-enamel | 0,46 MB | 0,42 MB | 10.668 | 20.828 | 11 / 4 / 11 | 275×420 |
| patch | 2,25 MB | 0,55 MB | 46.704 | 93.264 | 10 / 8 / 10 | — |
| patch-velcro | 8,22 MB | 2,44 MB | 121.684 | 241.920 | 3 / 3 / 3 | 860×861, 768×768 |
| label-rubber | 1,51 MB | 0,38 MB | 31.390 | 62.652 | 7 / 7 / 7 | — |
| coaster | 1,27 MB | 0,70 MB | 2.510 | 3.932 | 3 / 3 / 3 | 1200×1200 |
| magnet | 0,23 MB | 0,17 MB | 3.305 | 6.468 | 3 / 3 / 3 | 1024×1024 |
| pin | 0,64 MB | 0,64 MB | 19.282 | 38.540 | 27 / 8 / 27 | — |

WebP lossless dipakai untuk tekstur pada lima model; Meshopt dipakai pada tiga model dengan geometri terbesar. Primitif adalah perkiraan batas bawah draw call utama dan mengecualikan shadow passes serta render lingkungan. Jumlah segitiga sama dalam sembilan pemeriksaan. Perbandingan sembilan tangkapan dengan kamera tetap menghasilkan selisih RGB rata-rata maksimum 0,01%. Aset GLB asli tersedia dan lolos pembandingan byte. Ekspor subpath juga menguji poster, `srcset`, lima GLB dan decoder Meshopt melalui HTTP.

Pengukuran Chromium mencatat 1 konteks WebGL dan batas cache 3. Sampel heap JS setelah GC berubah dari 1,82 MB sebelum pemuatan katalog lengkap menjadi 11,18 MB setelah satu putaran sembilan model dan tiga perpindahan ulang. Pertumbuhan heap menunjukkan data yang dimuat atau disimpan di cache. Satu sampel lintasan belum cukup untuk menyimpulkan bebas leak. Observasi browser mengonfirmasi rotasi aktif pada stage yang terlihat dan berhenti saat keluar viewport. Ukuran tekstur WebP mengurangi transfer, sedangkan alokasi GPU masih bergantung pada format hasil dekode dan mipmap.

[Data pengukuran tiap run dan inventaris](performance-evidence/measurements.json)

## Pengujian

- Chromium headless memeriksa 14 viewport yang diminta dan dua viewport landscape tambahan, tujuh anchor, reload dari seluruh section, URL anchor baru, sembilan modal, tiga warna latar, lima tab Materials, enam tahap Process, menu mobile, dan hard reload melalui CDP dengan `ignoreCache: true`. Percobaan pintasan Ctrl+R pada headless tidak memicu shortcut browser. Jalur reload biasa dan hard reload diuji lewat API browser.
- Firefox headless menjalankan alur yang sama pada empat viewport. WebKit unduhan Playwright gagal diluncurkan karena dependensi sistem Linux seperti GTK dan ICU. Emulasi touch dijalankan di Chromium pada 390 px, termasuk orbit horizontal dan scroll halaman melalui gesture vertikal di atas viewer. Perangkat fisik belum diuji.
- Pengujian WebGL memuat sembilan item, menguji drag pada setiap model, memeriksa bilah progres hero, dan mengamati pausing auto-rotation di luar viewport. Hitungan konteks serta sampel heap JavaScript dicatat terpisah dari memori GPU.
- Lint, typecheck, build produksi dan pemeriksaan URL export dijalankan. Repositori belum memiliki perintah test runner bawaan. Regresi UI diuji melalui otomasi Playwright sementara.
- Preview akhir tersedia di `http://localhost:3125/`. Untuk menjalankan ulang secara lokal, gunakan `npm run build` lalu `npm start`.

## Hosting

Untuk custom domain, gunakan host statis/CDN dengan HTTPS yang mendukung Brotli atau Gzip, cache immutable pada nama file berversi, validasi cepat untuk HTML, dan MIME GLB. Pilih paket yang mengizinkan situs bisnis dan ukur lagi dari wilayah pengguna. Kebijakan penggunaan GitHub Pages membatasi situs yang tujuan utamanya memfasilitasi transaksi komersial. [Batas GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

## Lokasi perubahan

| Area | File |
| --- | --- |
| Responsif, reload, dan modal | `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/components/layout/Navbar.tsx`, `src/components/product/ProductModal.tsx` |
| Foto, ukuran responsif, dan konten | `scripts/create-responsive-images.mjs`, `src/data/photo-previews.ts`, `src/data/photo-sources.ts`, `src/components/product/ProductPhoto.tsx`, `src/components/layout/Footer.tsx`, `src/components/sections/{About,Gallery,Materials,Process,Products}.tsx` |
| 3D dan animasi | `src/data/products.ts`, `src/components/sections/Hero.tsx`, `src/components/product/CoasterViewer.tsx`, `src/components/motion/MotionSystem.tsx` |
| Preview dan aset | `scripts/serve.mjs`, `public/fonts/space-variable.woff2`, `public/products/responsive/`, `public/showcase-optimized/`, `docs/PROJECT_MAP.md` |
