# Verifikasi render awal Home 3D

## Akar masalah

Saat `CoasterViewer` mengubah `data-state` ke `ready`, aturan khusus Home langsung menaikkan opacity `model-viewer` ke 1. Poster saudara masih memudar selama 220 ms. Tracing dari awal navigasi merekam 5, 5, dan 7 sampel yang menampilkan kedua objek pada desktop, tablet, dan ponsel. [Frame desktop sebelum perubahan](handoff-overlap-before.png) memperlihatkan dua cincin gantungan. Dalam setiap rekaman baseline hanya ada satu `model-viewer`.

Poster desktop juga meluap. Pengukuran computed style menunjukkan tinggi panggung 387 px dan baris implisit grid poster 429,1 px. Kotak foto 320 × 334,7 px mengikuti baris itu sehingga produk bergeser ke bawah. Setelah poster diposisikan langsung terhadap panggung, kotak foto menjadi 320 × 301,9 px. Pengukuran piksel alfa di bawah memperhitungkan padding transparan.

SSR menyediakan poster luar dan host kanvas transparan. Hydration mempertahankan struktur tersebut. Fallback error memakai poster yang sama. Komponen Home tidak memakai Suspense dengan visual produk atau AnimatePresence. Viewer tambahan hanya dibuat ketika ada pilihan yang menunggu, dengan wrapper transparan sampai pilihan diterapkan. Animasi masuk berlaku pada judul, bukan panggung produk. Audit `MotionSystem` dan skrip reset scroll tidak menemukan transform skala pada panggung. Sampel awal mempertahankan dimensi panggung, dan radius WebGL pertama cocok dengan radius setelah stabil. Perbaikan sebelumnya telah memperbaiki fitting kamera, tetapi uji lamanya memakai reduced motion dan mulai membaca kanvas setelah status `ready`, sehingga transisi poster terlewat.

## Perubahan

- `src/app/globals.css` menghilangkan durasi perubahan opacity pada kedua layer. Satu perubahan `data-state` kini menyembunyikan poster sekaligus memperlihatkan WebGL. Posisi absolut foto berpatokan pada viewport yang juga dipakai kanvas.
- `src/components/product/CoasterViewer.tsx`, `fitAndReveal` dan `onModelVisibility`, menunggu `load`, ukuran viewport positif, hasil fitting bounding box, visibilitas renderer, dan konfirmasi radius orbit aktual sebelum berpindah ke frame yang telah mendapat kesempatan render. `ResizeObserver` membatalkan pengungkapan lama jika ukuran berubah. Rotasi dimulai setelah fitting. Camera target, proyeksi, shader, tekstur, dan normalisasi mesh tetap ditangani oleh model-viewer dan konfigurasi GLB yang sudah ada.
- Regresi navigasi mencakup sembilan produk. Dari 282 sampel saat berpindah produk, terdapat 0 frame tanpa model aktif dan 0 ketidakcocokan judul/model. Pengujian juga lulus untuk klik cepat dengan permintaan terbaru yang menang, penanganan GLB gagal saat awal dan saat berpindah, tombol coba lagi, next/previous, rotasi, drag, serta jeda rotasi saat keluar viewport dan mulai lagi saat kembali.

## Pengukuran frame

Chromium headless dengan SwiftShader mencatat computed opacity, scroll, ukuran viewport dan orbit via `requestAnimationFrame` sejak skrip awal navigasi. Bounding box dihitung dari alfa poster dan kanvas pada kisi 120 × 120 lalu dikonversi ke CSS px. Pengujian geometri sesudah perubahan menyesuaikan area kanvas dengan resolusi render dinamis. Perekaman compositor CDP meminta setiap frame. Beban GPU perangkat lunak dan CPU throttling menurunkan frekuensi aktual sehingga bukti ini memiliki interval waktu variabel.

| Viewport | Tinggi poster lama | Tinggi poster baru | WebGL pertama | Rentang tinggi WebGL awal | Selisih pusat vertikal poster baru ↔ WebGL |
| --- | ---: | ---: | ---: | ---: | ---: |
| Desktop 1440 × 900 | 328,9 px | 296,7 px | 293,5 px | 293,5–296,7 px | 1,6 px |
| Tablet 768 × 1024 | 337,6 px | 337,6 px | 333,9 px | 333,9–337,6 px | 1,8 px |
| Ponsel 390 × 844 | 258,8 px | 258,8 px | 256,0 px | 256,0–258,8 px | 1,4 px |

Selisih tinggi setelah perubahan sebesar satu sel sampel. Radius kamera Keychain Acrylic adalah 0,2700206 m sejak frame WebGL pertama di ketiga viewport. Pemeriksaan blank frame dihitung sejak poster pertama yang sudah didekode, sehingga waktu sebelum browser menampilkan aset poster awal tetap tercatat terpisah.

| Viewport | Produksi sebelum | Produksi sesudah | Development sesudah |
| --- | --- | --- | --- |
| Desktop | [MP4](handoff-before-1440.mp4) | [MP4](handoff-production-geometry-1440.mp4) | [MP4](handoff-development-1440.mp4) |
| Tablet | [MP4](handoff-before-768.mp4) | [MP4](handoff-production-geometry-768.mp4) | [MP4](handoff-development-768.mp4) |
| Ponsel | [MP4](handoff-before-390.mp4) | [MP4](handoff-production-geometry-390.mp4) | [MP4](handoff-development-390.mp4) |

Frame desktop sesudah perpindahan ada di [tangkapan layar WebGL](handoff-single-after.png). Data pengukuran tersedia untuk [baseline](handoff-before.json), [produksi](handoff-production-geometry.json), dan [development](handoff-development.json).

## Matriks refresh

| Skenario | Produksi | Development |
| --- | ---: | ---: |
| Refresh normal | 26 | 3 |
| Hard refresh dengan cache diabaikan | 14 | 3 |
| Navigasi pertama cold cache | 12 | 5 |
| Tab baru dengan warm cache | 10 | 3 |
| Reload dari Footer | 3 | 1 |
| Reload dari Products | 3 | 1 |
| Reload dari Gallery | 3 | 1 |
| Reload dengan modal terbuka | 3 | 1 |
| Cold reload ponsel dengan slow 4G dan CPU 4× | 1 | 1 |

Matriks mencakup desktop, tablet, dan ponsel. Skenario desktop produksi mencakup 20 refresh normal, 10 hard refresh, 10 navigasi cold cache, dan 10 tab baru warm cache. Pada profil throttling, latensi jaringan disimulasikan 150 ms, unduh 200.000 byte/detik, unggah 90.000 byte/detik, dengan cache dinonaktifkan. Setiap run memeriksa perpindahan dari poster ke WebGL. Data mentah tersedia untuk [matriks produksi](handoff-after.json), [refresh development](handoff-development-reloads.json), dan [skenario scroll, modal, dan throttling development](handoff-development-stress.json).

Dari 2.763 sampel dalam 75 run produksi dan 1.671 sampel dalam 19 run development, tercatat 0 frame tumpang tindih dan 0 frame kosong setelah poster pertama. Tiap run memuat satu elemen `model-viewer` saat inisialisasi. Posisi scroll saat WebGL pertama selalu 0 dan radius orbit stabil. Rekaman geometri terpisah mencakup tiga cold load tambahan pada tiap build.

## Performa dan build

Pada cold load yang diperiksa, browser meminta satu GLB awal, dengan transfer 1.059.560 byte. Jalur lazy import, cache model tiga entri, pramuat tetangga, dan render scale adaptif menggunakan konfigurasi yang sama. Pergantian visual hanya menambah konfirmasi orbit sementara sebelum reveal. Waktu absolut antarrekaman dipengaruhi oleh kontensi SwiftShader, build development, dan throttling, sehingga rekaman ini tidak dipakai sebagai benchmark latensi perangkat nyata.

`npm run lint`, `npm run typecheck`, `npm run build`, dan `git diff --check` selesai dengan kode 0. Build menghasilkan ekspor statis. Tidak ada push atau deploy.
