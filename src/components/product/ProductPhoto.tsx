import Image from 'next/image';
import type { Product } from '@/data/products';

export default function ProductPhoto({ product, className = '', width = 440, height = 590, variant = 'primary' }: {
  product: Product; className?: string; width?: number; height?: number; variant?: 'primary' | 'alternate' | 'cutout';
}) {
  const source = variant === 'cutout' ? product.cutout
    : variant === 'alternate' ? product.alternateImage : product.image;
  return (
    <span className={`product-photo ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      {source ? (
        <span className="product-photo-frame">
          <Image src={source} alt={`Foto asli ${product.name}`} fill sizes="(max-width: 768px) 85vw, 480px" />
        </span>
      ) : <span className="product-photo-missing">Foto {product.name} belum tersedia.</span>}
    </span>
  );
}
