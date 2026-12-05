import { assetPath } from './asset-path';
import { heroPosters } from './photo-previews';

export type Category = 'all' | 'keychain' | 'patch' | 'label' | 'coaster' | 'magnet' | 'pin';
export type Product = {
 id: string; name: string; subtitle: string; description: string;
 image: string; cutout: string; heroFallback?: string; alternateImage: string; artwork: string; model: string | null;
 modelScale?: number;
 modelRotation?: [number, number, number];
 material: string; dimensions: string; colors: string[];
 category: Exclude<Category, 'all'>; customization: string; inquiryText: string;
 accent: string; shape: 'tag' | 'flower' | 'pill' | 'heart' | 'star' | 'square';
};

const photoDirectory = '/products/asset_kayory_tambahan';

export function productCutout(name: string) {
  return assetPath(`${photoDirectory}/cutouts/${name}.webp`);
}

export const products: Product[] = [
  {
    "id": "keychain-acrylic",
    "name": "Keychain Acrylic",
    "category": "keychain",
    "material": "Acrylic",
    "subtitle": "Transparan, ringan, personal.",
    "description": "Gantungan kunci acrylic dengan ilustrasi, nama, atau identitas brand pilihanmu.",
    "shape": "tag",
    "accent": "#02b3cf",
    "heroFallback": "/products/cutouts/keychain-acrylic.png",
    "image": `${photoDirectory}/keychain-acrylic.webp`,
    "cutout": productCutout('keychain-acrylic'),
    "alternateImage": `${photoDirectory}/keychain-acrylic-shaker.webp`,
    "artwork": "/products/keychain-acrylic-face.svg",
    "model": "/showcase-optimized/majestic_boys_acrylic-webp-8dc40d2c8f96.glb",
    "dimensions": "Ukuran disesuaikan dengan desain; konfirmasi saat konsultasi.",
    "colors": [
      "#02b3cf",
      "#f2f4f4",
      "#494949"
    ],
    "customization": "Logo, ilustrasi, tulisan, warna, dan bentuk. Detail produksi dikonfirmasi sesuai desain.",
    "inquiryText": "Halo Kayory.id, saya ingin konsultasi Keychain Acrylic. Bisa dibantu informasi pilihan bahan dan pemesanannya?"
  },
  {
    "id": "keychain-rubber",
    "name": "Keychain Rubber",
    "category": "keychain",
    "material": "Rubber",
    "subtitle": "Warna dan bentuk yang berkarakter.",
    "description": "Gantungan kunci rubber untuk desain karakter, logo komunitas, atau merchandise brand.",
    "shape": "square",
    "accent": "#668d87",
    "heroFallback": "/products/cutouts/keychain-rubber.png",
    "image": `${photoDirectory}/keychain-rubber.webp`,
    "cutout": productCutout('keychain-rubber'),
    "alternateImage": `${photoDirectory}/keychain-rubber-2.webp`,
    "artwork": "/products/keychain-rubber-face.svg",
    "model": "/showcase-optimized/sunpride_rubber-webp-7a62c104a001.glb",
    "dimensions": "Ukuran disesuaikan dengan desain; konfirmasi saat konsultasi.",
    "colors": [
      "#668d87",
      "#f2f4f4",
      "#494949"
    ],
    "customization": "Logo, ilustrasi, tulisan, warna, dan bentuk. Detail produksi dikonfirmasi sesuai desain.",
    "inquiryText": "Halo Kayory.id, saya ingin konsultasi Keychain Rubber. Bisa dibantu informasi pilihan bahan dan pemesanannya?"
  },
  {
    "id": "keychain-enamel",
    "name": "Keychain Enamel",
    "category": "keychain",
    "material": "Enamel",
    "subtitle": "Detail kecil, kesan yang berbeda.",
    "description": "Pilihan keychain enamel untuk logo dan ilustrasi dengan karakter yang lebih tegas.",
    "shape": "star",
    "accent": "#b39b72",
    "heroFallback": "/products/cutouts/keychain-enamel.png",
    "image": `${photoDirectory}/keychain-enamel.webp`,
    "cutout": productCutout('keychain-enamel'),
    "alternateImage": `${photoDirectory}/keychain-enamel-2.webp`,
    "artwork": "/products/keychain-enamel-face.svg",
    "model": "/showcase-optimized/enamel_orange-webp-75733fdaac47.glb",
    "dimensions": "Ukuran disesuaikan dengan desain; konfirmasi saat konsultasi.",
    "colors": [
      "#b39b72",
      "#f2f4f4",
      "#494949"
    ],
    "customization": "Logo, ilustrasi, tulisan, warna, dan bentuk. Detail produksi dikonfirmasi sesuai desain.",
    "inquiryText": "Halo Kayory.id, saya ingin konsultasi Keychain Enamel. Bisa dibantu informasi pilihan bahan dan pemesanannya?"
  },
  {
    "id": "patch",
    "name": "Custom Patch",
    "category": "patch",
    "material": "Rubber / tatami / cameleon",
    "subtitle": "Identitas yang bisa dikenakan.",
    "description": "Patch rubber, tatami, dan cameleon untuk melengkapi pakaian, tas, atau identitas komunitas.",
    "shape": "square",
    "accent": "#789a91",
    "heroFallback": "/products/cutouts/patch.png",
    "image": `${photoDirectory}/patch-rubber-jersey.webp`,
    "cutout": productCutout('patch-rubber-jersey'),
    "alternateImage": `${photoDirectory}/patch-rubber-jersey-2.webp`,
    "artwork": "/products/patch-face.svg",
    "model": "/showcase-optimized/3xkick_rubber_patch_v3-meshopt-3fbce97460db.glb",
    "dimensions": "Ukuran disesuaikan dengan desain; konfirmasi saat konsultasi.",
    "colors": [
      "#789a91",
      "#f2f4f4",
      "#494949"
    ],
    "customization": "Logo, ilustrasi, tulisan, warna, dan bentuk. Detail produksi dikonfirmasi sesuai desain.",
    "inquiryText": "Halo Kayory.id, saya ingin konsultasi Custom Patch. Bisa dibantu informasi pilihan bahan dan pemesanannya?"
  },
  {
    "id": "patch-velcro",
    "name": "Rubber UV Patch Velcro",
    "category": "patch",
    "material": "Patch dengan velcro",
    "subtitle": "Ganti tampilan, tetap jadi dirimu.",
    "description": "Patch dengan pemasangan velcro. Diskusikan desain, bentuk, dan kebutuhan penggunaannya bersama kami.",
    "shape": "square",
    "accent": "#647780",
    "heroFallback": "/products/cutouts/patch-velcro.png",
    "image": `${photoDirectory}/patch-velcro.webp`,
    "cutout": productCutout('patch-velcro'),
    "alternateImage": `${photoDirectory}/patch-velcro-2.webp`,
    "artwork": "/products/patch-velcro-face.svg",
    "model": "/showcase-optimized/kri_john_lie_velcro-meshopt-b61a213f19aa.glb",
    "dimensions": "Ukuran disesuaikan dengan desain; konfirmasi saat konsultasi.",
    "colors": [
      "#647780",
      "#f2f4f4",
      "#494949"
    ],
    "customization": "Logo, ilustrasi, tulisan, warna, dan bentuk. Detail produksi dikonfirmasi sesuai desain.",
    "inquiryText": "Halo Kayory.id, saya ingin konsultasi Patch Velcro. Bisa dibantu informasi pilihan bahan dan pemesanannya?"
  },
  {
    "id": "label-rubber",
    "name": "Label Rubber",
    "category": "label",
    "material": "Rubber",
    "subtitle": "Tanda khas untuk produkmu.",
    "description": "Label rubber custom untuk memberi identitas pada produk dan koleksi brand.",
    "shape": "pill",
    "accent": "#b38e78",
    "heroFallback": "/products/cutouts/label-rubber.png",
    "image": `${photoDirectory}/label-rubber.webp`,
    "cutout": productCutout('label-rubber'),
    "alternateImage": `${photoDirectory}/label-rubber-2.webp`,
    "artwork": "/products/label-rubber-face.svg",
    "model": "/showcase-optimized/patterne_rubber_label_v2-meshopt-5ea283b7dd2c.glb",
    "dimensions": "Ukuran disesuaikan dengan desain; konfirmasi saat konsultasi.",
    "colors": [
      "#b38e78",
      "#f2f4f4",
      "#494949"
    ],
    "customization": "Logo, ilustrasi, tulisan, warna, dan bentuk. Detail produksi dikonfirmasi sesuai desain.",
    "inquiryText": "Halo Kayory.id, saya ingin konsultasi Label Rubber. Bisa dibantu informasi pilihan bahan dan pemesanannya?"
  },
  {
    "id": "coaster",
    "name": "Custom Coaster",
    "category": "coaster",
    "material": "Bahan dikonfirmasi sesuai desain",
    "subtitle": "Tempat untuk jeda sejenak.",
    "description": "Coaster dengan desain personal untuk meja, hadiah, atau kebutuhan merchandise.",
    "shape": "flower",
    "accent": "#02b3cf",
    "heroFallback": "/products/cutouts/coaster.png",
    "image": `${photoDirectory}/coaster.webp`,
    "cutout": productCutout('coaster'),
    "alternateImage": `${photoDirectory}/coaster-rubber.webp`,
    "artwork": "/products/coaster-face.svg",
    "model": "/showcase-optimized/kayory_coaster_boduo-webp-dd078015dbac.glb",
    "dimensions": "Ukuran disesuaikan dengan desain; konfirmasi saat konsultasi.",
    "colors": [
      "#02b3cf",
      "#f2f4f4",
      "#494949"
    ],
    "customization": "Logo, ilustrasi, tulisan, warna, dan bentuk. Detail produksi dikonfirmasi sesuai desain.",
    "inquiryText": "Halo Kayory.id, saya ingin konsultasi Custom Coaster. Bisa dibantu informasi pilihan bahan dan pemesanannya?"
  },
  {
    "id": "magnet",
    "name": "Custom Magnet",
    "category": "magnet",
    "material": "Magnet; detail bahan dikonfirmasi",
    "subtitle": "Kenangan yang tinggal dekat.",
    "description": "Magnet custom untuk ilustrasi, logo, kenang-kenangan, atau koleksi merchandise.",
    "shape": "heart",
    "accent": "#8e9d89",
    "image": `${photoDirectory}/magnet-acrylic.webp`,
    "cutout": productCutout('magnet-acrylic'),
    "alternateImage": `${photoDirectory}/magnet-enamel.webp`,
    "artwork": "/products/magnet-face.svg",
    "model": "/showcase-optimized/custom_acrylic_magnet_v2-webp-a55b9ab777e9.glb",
    "dimensions": "Ukuran disesuaikan dengan desain; konfirmasi saat konsultasi.",
    "colors": [
      "#8e9d89",
      "#f2f4f4",
      "#494949"
    ],
    "customization": "Logo, ilustrasi, tulisan, warna, dan bentuk. Detail produksi dikonfirmasi sesuai desain.",
    "inquiryText": "Halo Kayory.id, saya ingin konsultasi Custom Magnet. Bisa dibantu informasi pilihan bahan dan pemesanannya?"
  },
  {
    "id": "pin",
    "name": "Custom Pin",
    "category": "pin",
    "material": "Rubber / enamel / acrylic",
    "subtitle": "Satu detail untuk tampil beda.",
    "description": "Pin rubber, enamel, dan acrylic untuk dikenakan, dikoleksi, atau dibagikan bersama komunitas.",
    "shape": "star",
    "accent": "#b39b72",
    "image": `${photoDirectory}/pin-enamel.webp`,
    "cutout": productCutout('pin-enamel'),
    "alternateImage": `${photoDirectory}/pin-acrylic.webp`,
    "artwork": "/products/pin-face.svg",
    "model": "/models/custom_enamel_pin_gold.glb",
    "dimensions": "Ukuran disesuaikan dengan desain; konfirmasi saat konsultasi.",
    "colors": [
      "#b39b72",
      "#f2f4f4",
      "#494949"
    ],
    "customization": "Logo, ilustrasi, tulisan, warna, dan bentuk. Detail produksi dikonfirmasi sesuai desain.",
    "inquiryText": "Halo Kayory.id, saya ingin konsultasi Custom Pin. Bisa dibantu informasi pilihan bahan dan pemesanannya?"
  }
];

for (const product of products) {
  product.image = assetPath(product.image);
  product.alternateImage = assetPath(product.alternateImage);
  product.artwork = assetPath(product.artwork);
  if (product.heroFallback) product.heroFallback = assetPath(heroPosters[product.heroFallback] ?? product.heroFallback);
  if (product.model) product.model = assetPath(product.model);
}

export const categories: { id: Category; label: string }[] = [
  {
    "id": "all",
    "label": "Semua"
  },
  {
    "id": "keychain",
    "label": "Keychain"
  },
  {
    "id": "patch",
    "label": "Patch"
  },
  {
    "id": "label",
    "label": "Label"
  },
  {
    "id": "coaster",
    "label": "Coaster"
  },
  {
    "id": "magnet",
    "label": "Magnet"
  },
  {
    "id": "pin",
    "label": "Pin"
  }
];
