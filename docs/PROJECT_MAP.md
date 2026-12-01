# Peta proyek (baca sesuai kebutuhan)

Buka bagian yang sesuai dengan tugas.

## Alur halaman
`src/app/page.tsx` menyusun Navbar → Hero → ticker → Products → About → Materials → Process → Gallery → Contact → Footer.
State `selected` menghubungkan pilihan produk dari Hero/Products/Gallery ke ProductModal.
MotionSystem dipasang dari halaman utama.

## Lokasi menurut tugas
| Permintaan | Mulai di | Lanjutan bila perlu |
| --- | --- | --- |
| Kontak, WhatsApp, sosial, alamat, peta, foto toko, logo | `src/data/site.ts` | `ui/WhatsAppLink.tsx`, `sections/Contact.tsx`, `layout/Footer.tsx` di `src/components/` |
| Isi/kategori produk | `src/data/products.ts` | `src/components/sections/Products.tsx` |
| Hero dan interaksi 3D | `src/components/sections/Hero.tsx` | `src/components/product/CoasterViewer.tsx`, registry `src/data/products.ts` |
| Showcase Coaster di Materials | `src/components/sections/Materials.tsx` | `src/components/product/CoasterViewer.tsx`, `public/models/` |
| Detail dan inquiry produk | `src/components/product/ProductModal.tsx` | `src/components/product/ProductPhoto.tsx`, `src/components/ui/WhatsAppLink.tsx` |
| Menu/mobile navigation | `src/components/layout/Navbar.tsx` | `src/data/site.ts`, selector terkait di CSS |
| Animasi scroll | `src/components/motion/MotionSystem.tsx` | `src/components/sections/Process.tsx`, selector terkait di CSS |
| SEO/font/favicon | `src/app/layout.tsx` | `public/brand/`, `public/fonts/` |
| Warna/tata letak/responsif | `src/app/globals.css` | Komponen yang menggunakan selector sasaran |
| Build/export | `next.config.ts`, `package.json` | `tsconfig.json`, `eslint.config.mjs` |
| Preview hasil build | `scripts/serve.mjs` | `out/` hanya jika mendiagnosis hasil build |

## Detail teknis yang berguna
- Katalog Kayory mencakup keychain rubber/acrylic/enamel, patch rubber/tatami/cameleon dan velcro, label rubber, coaster, magnet, serta pin rubber/enamel/acrylic. Jangan membatasi narasi toko menjadi gantungan kunci saja.
- Registry `products.ts` memasangkan sembilan GLB final di `public/models/` dan tujuh foto asli di `public/products/`. Cutout PNG transparan terpisah ada di `public/products/cutouts/`, dibuat lokal dengan `node scripts/create-product-cutouts.mjs`; foto asli tidak ditimpa. Foto Custom Magnet dan Custom Pin belum tersedia (`image: ''`); tampilkan pesan ketersediaan, jangan gunakan ilustrasi/model sebagai foto. `ProductPhoto.tsx` memakai foto lengkap untuk modal (termasuk crop tampilan enamel oranye), dan mode `cutout` untuk Products/About/Process/Gallery. `scripts/update-catalog.mjs` menimpa registry dan ilustrasi; jangan menjalankannya setelah pemetaan manual ini.
- Hero memakai Model Viewer melalui `CoasterViewer.tsx` untuk produk aktif saja; bounding box/framing otomatis, orbit coaster tetap 0°/36°/110%; produk lain memakai sudut depan per produk dan jarak kamera dihitung dari seluruh bounding box, FOV, serta rasio viewport. Kontrol baris zoom hanya dipertahankan untuk Materials. Home mendukung Ctrl/Meta + wheel dan pinch untuk zoom tanpa mengganggu scroll biasa. `ProductScene.tsx`/`ProductPrototype.tsx` adalah implementasi lama yang tidak dipakai Hero.
- Hero menyorot satu produk per tampilan: judul → scene tunggal → detail → kategori. Panah berpindah dalam kategori aktif, perubahan kategori kembali ke produk pertama. Loading memakai teks minimal, fallback error memakai cutout transparan. Aturan `.hero-highlight` di akhir CSS mengatur layout responsif; menu ringkas aktif sampai 1200px.
- Offset anchor dimiliki `MotionSystem.tsx`: posisi awal konten `.section-top` dikurangi batas bawah navbar dan 20 px. Lenis anchors dimatikan dan CSS scroll-padding nol agar offset tidak ganda; hash langsung dan reduced motion memakai jalur yang sama.
- Animasi global memakai GSAP/ScrollTrigger dan Lenis. Bagian Process berganti poin otomatis setiap 5 detik (01–06, berulang), tanpa tombol jeda, sticky, atau perpindahan berdasarkan scroll; timer berhenti hanya saat bagian di luar layar atau tab tersembunyi. Pilihan nomor manual tetap tersedia dan tidak menghentikan pergantian otomatis.
- CSS berpusat di `globals.css`; tema awal gelap dengan aksen cyan `--brand: #02b3cf`. Periksa token terbaru sebelum mengubah warna.
- Font lokal didefinisikan dari layout; aset font di `public/fonts/`.
- Root `<html>` di layout memakai `suppressHydrationWarning` khusus untuk perubahan atribut `lang`/kelas oleh penerjemah browser (`translated-ltr`), yang terkonfirmasi di log development. Jangan memperluas pengecualian ini ke komponen lain untuk menutupi error hydration.
- Data Product mencakup image, alternateImage, artwork, model, material, dimensions, colors, category, customization, inquiryText, accent, shape. Periksa tipe aktual sebelum menambah field.
- `scripts/create-products.cjs` berisi payload terkompresi besar. Jangan tampilkan payload; cari kode yang relevan dengan output terbatas jika tugas menyangkut generator.
- Preview mendukung `npm start -- --port 3001 --host 127.0.0.1` dan memakai output build, bukan dev server.

## Lokasi toko
- `site.address` mengisi bagian Contact dan footer. `storeMapsLink()` dan `storeMapEmbed()` memakai alamat itu hingga URL Maps khusus tersedia.
- Isi `site.storePhoto` dengan path aset publik saat foto tersedia. Footer menampilkan foto berdasarkan konfigurasi tersebut.
