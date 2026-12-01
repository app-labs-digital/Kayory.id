# Model produk final

Hero memakai `CoasterViewer.tsx` (Model Viewer) dengan field `model` pada registry
`src/data/products.ts`. Hanya model aktif dimuat; framing otomatis berdasarkan
bounding box. Sembilan GLB final berada di `public/models/`; jangan merekonstruksi
atau menimpa berkas model. Sudut depan produk dikonfigurasi per produk; jarak kamera memperhitungkan seluruh
geometri (termasuk ring/rantai), FOV dan rasio viewport. Orbit Custom Coaster
tetap 0°/36°/110%. Rotasi drag/swipe, Ctrl/Meta + wheel dan pinch zoom
tersedia di Home. Scroll vertikal tetap diperbolehkan.

Foto modal tetap berasal dari `image`. Koleksi, About, Process, Gallery, dan
fallback Home memakai `cutout` transparan melalui `ProductPhoto.tsx`. Loading Home
memakai teks minimal. Cutout dibuat dengan `node scripts/create-product-cutouts.mjs`
sebagai aset turunan, tanpa menimpa foto asli. Foto Custom Magnet dan Custom Pin belum
tersedia: tampilkan pesan ketersediaan, bukan render GLB atau ilustrasi pengganti.
Materials mempertahankan visual, poster, dan kontrol coaster sebelumnya.

`ProductScene.tsx` dan `ProductPrototype.tsx` adalah implementasi lama yang tidak
lagi digunakan Hero; field `modelScale`/`modelRotation` hanya berlaku di sana.
