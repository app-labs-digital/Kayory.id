import { assetPath } from './asset-path';

export const site = {
  name: 'Kayory.id',
  tagline: 'Small Things. Big Personality.',
  description:
    'Merchandise custom: keychain, patch, label rubber, coaster, magnet, dan pin. Ide kamu, dalam bentuk yang tepat.',

  // Contoh: '/brand/kayory-logo.webp'
  logo: null as string | null,

  // Format internasional, hanya angka. Contoh: '6281234567890'
  whatsapp: '[WHATSAPP_NUMBER]',

  instagram: '[INSTAGRAM_USERNAME]',
  tiktok: '[TIKTOK_USERNAME]',
  address: 'Jalan Pasundan No. 137, Pungkur, Bandung, Jawa Barat',
  googleMapsUrl: '[GOOGLE_MAPS_URL]',
  googleMapsEmbedUrl: null as string | null,

  storePhoto: assetPath('/products/asset_kayory_tambahan/toko-fisik.webp'),
  storePhotoAlt: 'Tampak depan toko Kayory.id',

  defaultMessage:
    'Halo Kayory.id, saya tertarik dengan produk ini dan ingin mengetahui informasi lebih lanjut.',
};

export const navigation = [
  ['Home', 'home'],
  ['Products', 'products'],
  ['About', 'about'],
  ['Materials', 'materials'],
  ['Process', 'process'],
  ['Gallery', 'gallery'],
  ['Contact', 'contact'],
] as const;

export function whatsappUrl(message = site.defaultMessage) {
  return /^\d{8,15}$/.test(site.whatsapp)
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
    : null;
}

export function socialUrl(platform: 'instagram' | 'tiktok') {
  const handle = site[platform];

  return handle.startsWith('[')
    ? null
    : `https://${platform}.com/${
        platform === 'tiktok' ? '@' : ''
      }${handle.replace(/^@/, '')}`;
}

export function storeMapsLink() {
  try {
    const url = new URL(site.googleMapsUrl);

    const validHost =
      /^(www\.)?google\.(com|co\.id)$/.test(url.hostname) ||
      ['maps.google.com', 'maps.app.goo.gl', 'goo.gl'].includes(
        url.hostname,
      );

    if (url.protocol === 'https:' && validHost) {
      return url.href;
    }
  } catch {
    // Gunakan alamat jika URL belum tersedia.
  }

  const address = site.address.trim();

  return address && !address.startsWith('[')
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
    : null;
}

export function storeMapEmbed() {
  if (site.googleMapsEmbedUrl) {
    try {
      const url = new URL(site.googleMapsEmbedUrl);

      if (
        url.protocol === 'https:' &&
        ['www.google.com', 'maps.google.com', 'www.google.co.id'].includes(
          url.hostname,
        ) &&
        url.pathname.startsWith('/maps')
      ) {
        return url.href;
      }
    } catch {
      // Pertahankan placeholder jika konfigurasi belum lengkap.
    }
  }

  const address = site.address.trim();

  return address && !address.startsWith('[')
    ? `https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=16&output=embed`
    : null;
}
