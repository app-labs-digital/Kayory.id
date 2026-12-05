# Verifikasi final Kayory.id

Pratinjau ekspor produksi tersedia di [localhost:3126](http://localhost:3126/).

## Foto Keychain Acrylic

[Cutout Keychain Acrylic](../public/products/asset_kayory_tambahan/cutouts/keychain-acrylic.webp) berasal dari JPEG yang berisi tiga gantungan. Masker mengikuti kontur pengait, ring, sambungan, dan acrylic. Lubang memakai alpha transparan. Tepi acrylic memakai alpha parsial dan koreksi warna latar pada piksel campuran. Bidang cetak memakai warna dari foto sumber. Cutout utama turun dari 171.888 ke 149.878 byte, dan varian 480 px dari 68.810 ke 62.368 byte.

Panel perbandingan memakai latar gelap, putih, dan checkerboard. Pembesaran 100%, 200%, dan 400% dipakai untuk memeriksa tepi pengait hijau. Katalog memakai cutout yang diperbarui. Modal produk tetap memakai foto dengan latar asli. [Perbandingan sebelum dan sesudah](final-evidence/keychain-acrylic-before-after.webp)

## Showcase 3D

Perubahan indeks sebelumnya langsung melepas viewer lama dan mengganti detail produk. Viewer baru masih harus mengambil dan mendekode GLB, menyiapkan shader, lalu menggambar frame. Poster menjadi tampilan sementara.

Kini Hero menyimpan pilihan yang diminta dan pilihan yang sedang tampil. Model berikutnya disiapkan pada elemen kedua yang tersembunyi dan berbagi renderer model-viewer. Setelah event load dan rendering dengan kamera yang sudah disesuaikan, model, nomor urut, detail, dan tombol produk berpindah bersamaan. Hanya permintaan terbaru yang bisa mengganti pilihan tampil. Viewer lama dilepas setelah pertukaran. Cache GLB tetap dibatasi tiga entri normal. Prefetch otomatis memprioritaskan tetangga berikutnya setelah model terlihat. Tombol arah tetap dapat melakukan prefetch ketika diarahkan dengan mouse.

Uji Chromium headless mencakup sembilan model, 55 perpindahan, putaran dua arah, dan 14 klik cepat. Dalam 1.176 sampel frame, pemantauan tidak menemukan frame tanpa viewer siap, poster berkedip, atau judul yang tidak cocok. Sampel alpha kanvas yang diperiksa berisi piksel model. Puncaknya dua elemen viewer dengan satu konteks WebGL. Uji terpisah menahan respons GLB lama hingga produk terbaru muncul. Respons lama tidak mengambil alih. Saat GLB berikutnya sengaja digagalkan, viewer lama tetap terlihat dan percobaan ulang berhasil setelah koneksi dipulihkan. Uji kegagalan GLB pertama juga mempertahankan poster dan memulihkan model lewat tombol Coba lagi. Build akhir diuji ulang untuk sembilan model dan mencatat 318 sampel tanpa viewer kosong atau detail yang tidak sinkron.

## Footer, metadata, dan aset

- Instagram @kayory.id mengarah ke profil resmi. Permintaan HEAD mengikuti pengalihan ke host www dan mendapat HTTP 200.
- WhatsApp +6285924801591 mengarah ke nomor yang sama di wa.me dan mendapat HTTP 302 ke endpoint WhatsApp. Pengujian berhenti pada tautan.
- Tautan Google Maps mendapat HTTP 200. TikTok belum tersedia pada konfigurasi resmi.
- Judul HTML adalah Kayory.id. Description, Open Graph, robots, dan favicon tetap tersedia pada ekspor.

Jumlah SVG turun dari 46 file (88.696 byte) menjadi 10 file (3.059 byte). Favicon dan sembilan ilustrasi muka tetap tersedia. Registry produk dan implementasi ProductScene lama masih merujuk ilustrasi tersebut. Skrip generator lama dapat membuat ulang SVG secara eksplisit, dan build produksi tidak menjalankannya. Aset yang dilepas dari public/products/ tercakup lengkap pada dua kelompok ini.

| Nama dasar | File yang dihapus |
| --- | --- |
| acrylic, bloom, couple, illustration, limited, name | .svg, -back.svg, dan -face.svg untuk masing-masing nama |
| coaster, keychain-acrylic, keychain-enamel, keychain-rubber, label-rubber, magnet, patch, patch-velcro, pin | .svg dan -back.svg untuk masing-masing nama |

## Pemeriksaan build

Lint, typecheck, build produksi, dan git diff --check berhasil. Ekspor memuat 94 referensi aset lokal yang diperiksa, dengan nol file hilang. Ukuran ekspor turun dari 43.764.757 ke 43.652.307 byte. Ukuran seluruh chunk JavaScript mentah bertambah 1.607 byte.

File aplikasi yang disentuh adalah src/app/globals.css, src/app/layout.tsx, src/components/layout/Footer.tsx, src/components/product/CoasterViewer.tsx, src/components/sections/Hero.tsx, src/data/site.ts, dan src/data/photo-previews.ts. Perubahan aset publik mencakup cutout Acrylic, pergantian satu varian WebP responsif, dan 36 SVG pada tabel.

## Responsivitas dan performa

Chromium memeriksa sembilan viewport dari 320 × 568 hingga 1920 × 1080. Pengujian mencakup lebar halaman dan modal, tautan footer, orbit dengan mouse dan sentuhan emulasi, rotasi otomatis, jeda rotasi saat Hero keluar viewport, serta reload normal dan hard reload. Screenshot pada 390 dan 1440 px tidak menunjukkan garis hitam di area Hero. Pemeriksaan UI tidak merekam error JavaScript atau HTTP 4xx/5xx dari aset lokal. Chromium headless tidak mengubah status visibilitas saat tab lain dibawa ke depan, sehingga pengujian tab nonaktif belum terverifikasi.

| Metrik lab | Baseline | Revisi |
| --- | ---: | ---: |
| Lighthouse desktop, skor Performance | 68 | 60 |
| Lighthouse desktop, LCP | 597 ms | 624 ms |
| Lighthouse desktop, TBT | 15.554 ms | 14.566 ms |
| Lighthouse mobile, skor Performance | 59 | 58 |
| Lighthouse mobile, LCP | 2.569 ms | 3.008 ms |
| Lighthouse mobile, TBT | 129.026 ms | 55.281 ms |
| Transfer Lighthouse desktop | 2.254.832 byte | 2.248.954 byte |
| Transfer Lighthouse mobile | 2.399.381 byte | 2.377.962 byte |

Lighthouse 12.8.2 memakai satu sampel per konfigurasi di Chromium headless dengan SwiftShader. Pengukuran revisi dilakukan sebelum perbaikan tombol percobaan ulang untuk GLB pertama. Kedua build mencatat CLS 0. Skor dan LCP memburuk pada sampel ini meski transfer menurun. TBT sangat tinggi pada lingkungan uji tersebut. Angka laboratorium ini belum memverifikasi performa pada GPU perangkat pengguna.

Heap JavaScript setelah garbage collection selama uji transisi tercatat 11,07 MB setelah putaran awal, lalu 13,27 MB, 14,86 MB, dan 13,67 MB pada interval 15 perpindahan. Waktu antarsampel frame persentil 95 mencapai 700 ms pada pengujian headless dengan throttling dan inspeksi kanvas. Penggunaan VRAM tidak tersedia pada pengukuran ini.

Uji build akhir pada slow 4G (1,44 Mbit/detik, RTT 150 ms, CPU 4×) dengan urutan revisi lalu baseline mencatat 12,99 detik dan 13,13 detik hingga model pertama siap pada cache dingin. Transfer masing-masing 1.695.195 dan 1.700.920 byte, dengan satu GLB pada keduanya. Pada cache hangat, revisi mencapai 4,06 detik dan baseline 3,87 detik. Keduanya mencatat 287 byte tanpa transfer ulang GLB. Uji dengan urutan sebaliknya menghasilkan waktu dingin yang berbeda, sehingga pengukuran ini belum menunjukkan perbaikan waktu muat yang konsisten.
