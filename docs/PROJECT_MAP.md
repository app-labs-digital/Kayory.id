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
| Foto Materials | `src/components/sections/Materials.tsx` | `src/data/products.ts`, `public/products/asset_kayory_tambahan/cutouts/` |
| Detail dan inquiry produk | `src/components/product/ProductModal.tsx` | `src/components/product/ProductPhoto.tsx`, `src/components/ui/WhatsAppLink.tsx` |
| Menu/mobile navigation | `src/components/layout/Navbar.tsx` | `src/data/site.ts`, selector terkait di CSS |
| Animasi scroll | `src/components/motion/MotionSystem.tsx` | `src/components/sections/Process.tsx`, selector terkait di CSS |
| SEO/font/favicon | `src/app/layout.tsx` | `public/brand/`, `public/fonts/` |
| Warna/tata letak/responsif | `src/app/globals.css` | Komponen yang menggunakan selector sasaran |
| Build/export | `next.config.ts`, `package.json` | `tsconfig.json`, `eslint.config.mjs` |
| Preview hasil build | `scripts/serve.mjs` | `out/` hanya jika mendiagnosis hasil build |

## Detail teknis yang berguna
- Katalog Kayory mencakup keychain rubber/acrylic/enamel, patch rubber/tatami/cameleon dan velcro, label rubber, coaster, magnet, serta pin rubber/enamel/acrylic. Jangan membatasi narasi toko menjadi gantungan kunci saja.
- Registry `products.ts` menghubungkan sembilan produk ke GLB, foto modal, dan cutout. Delapan model punya varian di `public/showcase-optimized/`. Sumber GLB tersedia di `public/models/`.
- Foto modal bersumber dari WebP foto lengkap. Cutout editorial tersedia di `public/products/asset_kayory_tambahan/cutouts/`. Jalankan `node scripts/create-responsive-images.mjs` setelah mengganti foto untuk membangun versi 480 dan 720 piksel, poster Hero, dan manifest `src/data/photo-previews.ts`.
- Hero memakai satu Model Viewer dengan framing dari dimensi model serta cache tiga entri. Poster dan fallback hanya mengisi tahap pemuatan atau error. Home mendukung orbit manual, auto-rotation, Ctrl/Meta + wheel, dan pinch untuk zoom. Materials menampilkan cutout dan status ketersediaan untuk Tatami & cameleon.
- Offset anchor dimiliki `MotionSystem.tsx`: posisi awal konten `.section-top` dikurangi batas bawah navbar dan 20 px. Lenis anchors dimatikan dan CSS scroll-padding nol agar offset tidak ganda; hash langsung dan reduced motion memakai jalur yang sama.
- Animasi scroll memakai GSAP/ScrollTrigger dan Lenis yang dimuat ketika pengguna mendekati Products atau mulai scroll. Bagian Process berganti poin otomatis setiap 5 detik (01–06, berulang), tanpa tombol jeda, sticky, atau perpindahan berdasarkan scroll; timer berhenti hanya saat bagian di luar layar atau tab tersembunyi. Pilihan nomor manual tetap tersedia dan tidak menghentikan pergantian otomatis.
- CSS berpusat di `globals.css`; tema awal gelap dengan aksen cyan `--brand: #02b3cf`. Periksa token terbaru sebelum mengubah warna.
- Font WOFF2 lokal dan reset khusus reload sebelum hidrasi ada di `src/app/layout.tsx`. Anchor langsung pada navigasi baru tetap didukung.
- Root `<html>` di layout memakai `suppressHydrationWarning` khusus untuk perubahan atribut `lang`/kelas oleh penerjemah browser (`translated-ltr`), yang terkonfirmasi di log development. Jangan memperluas pengecualian ini ke komponen lain untuk menutupi error hydration.
- Data Product mencakup image, alternateImage, artwork, model, material, dimensions, colors, category, customization, inquiryText, accent, shape. Periksa tipe aktual sebelum menambah field.
- `scripts/create-products.cjs` berisi payload terkompresi besar. Jangan tampilkan payload; cari kode yang relevan dengan output terbatas jika tugas menyangkut generator.
- Preview mendukung `npm start -- --port 3001 --host 127.0.0.1` dan menyajikan `out/` melalui Brotli, ETag, dan cache aset berversi. Lihat [laporan pengujian](PERFORMANCE_REPORT.md).

## Lokasi toko
- `site.address` mengisi bagian Contact dan footer. `storeMapsLink()` dan `storeMapEmbed()` memakai alamat itu hingga URL Maps khusus tersedia.
- Isi `site.storePhoto` dengan path aset publik saat foto tersedia. Footer menampilkan foto berdasarkan konfigurasi tersebut.
