import { assetPath } from './asset-path';
import { photoPreviews } from './photo-previews';

const productPhotoRoot = '/products/asset_kayory_tambahan/';

export function photoSources(src: string) {
  const offset = src.indexOf(productPhotoRoot);
  const match = offset < 0 ? undefined : photoPreviews[src.slice(offset + productPhotoRoot.length)];
  if (!match) return { src };

  const variants = match.variants.map(({ width, preview }) => (
    `${assetPath(`/products/responsive/${preview}`)} ${width}w`
  ));
  return { src, srcSet: [...variants, `${src} ${match.width}w`].join(', ') };
}

export function canPrefetch() {
  const connection = (navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  }).connection;
  return !connection?.saveData && !connection?.effectiveType?.endsWith('2g');
}

export function warmPhoto(src: string, sizes: string) {
  if (!canPrefetch()) return;
  const sources = photoSources(src);
  const image = new window.Image();
  image.fetchPriority = 'low';
  image.sizes = sizes;
  if (sources.srcSet) image.srcset = sources.srcSet;
  image.src = sources.src;
}
