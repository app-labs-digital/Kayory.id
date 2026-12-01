import Image from 'next/image';
import type { Product } from '@/data/products';

export default function ProductPhoto({ product, className = '', width = 440, height = 590, cutout = false }: {
  product: Product; className?: string; width?: number; height?: number; cutout?: boolean;
}) {
  const source = cutout ? product.cutout : product.image;
  return (
    <span className={`product-photo ${cutout ? 'product-cutout' : ''} ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      {source ? (
        <span className={!cutout && product.id === 'keychain-enamel' ? 'product-photo-frame product-photo-orange' : 'product-photo-frame'}>
          <Image src={source} alt={`Foto asli ${product.name}`} fill sizes="(max-width: 768px) 85vw, 480px" />
        </span>
      ) : <span className="product-photo-missing">Foto {product.name} belum tersedia.</span>}
    </span>
  );
}
