# Kayory.id

- Jawab singkat dalam bahasa Indonesia. Kerjakan permintaan yang jelas langsung.
- Baca file sasaran dan dependensi langsung. Cari lokasi dengan `rg --files src` atau `rg -n` dalam folder terkait. Buka bagian relevan `docs/PROJECT_MAP.md` jika tabel ini belum cukup. Gunakan kembali konteks yang masih berlaku dan cek isi terbaru sebelum mengedit.
- Lewati lockfile, aset biner, `node_modules/`, `.next/`, `out/`, serta payload `scripts/create-products.cjs` kecuali diperlukan. Batasi keluaran log dan pertahankan perubahan pengguna.

| Tugas | Mulai di |
| --- | --- |
| Susunan halaman, modal | `src/app/page.tsx` |
| SEO, font | `src/app/layout.tsx` |
| Gaya, responsif | Selector terkait di `src/app/globals.css` |
| Produk | `src/data/products.ts`, `src/components/sections/Products.tsx` |
| Kontak, alamat, Maps, foto toko | `src/data/site.ts`, `src/components/layout/Footer.tsx`, `src/components/sections/Contact.tsx` |
| Bagian halaman | `src/components/sections/` |
| Detail, adegan 3D | `src/components/product/`; `docs/PRODUCT_MODELS.md` khusus model |
| Animasi | `src/components/motion/MotionSystem.tsx` |

- Node >=22. Pertahankan static export ke `out/`. Pengembangan: `npm run dev`. Pratinjau hasil build: `npm run build`, lalu `npm start`.
- Dokumentasi: cek path dan perintah. TS/TSX: `npm run lint` dan `npm run typecheck`. Build jika integrasi/export terpengaruh. Ulangi cek setelah perubahan atau kegagalan, laporkan hasil aktual. Instal dependensi hanya jika perlu.
- Akses desktop, layar, dan Computer Use hanya dengan permintaan eksplisit. Hentikan sesi akses layar setelah selesai. Pengaturan VS Code dan sistem hanya diubah atas permintaan.
- Perbarui peta proyek hanya saat struktur, perintah, atau konfigurasi penting berubah. Simpan fakta yang masih berlaku.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
