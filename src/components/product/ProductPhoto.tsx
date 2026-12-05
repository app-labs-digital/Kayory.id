'use client';

import { useState } from 'react';
import { photoSources } from '@/data/photo-sources';

export default function ProductPhoto({
  src, name, className = '', width = 440, height = 590,
  sizes = '(max-width: 540px) 80vw, 440px', eager = false, critical = false, decorative = false,
}: {
  src?: string; name: string; className?: string; width?: number; height?: number;
  sizes?: string; eager?: boolean; critical?: boolean; decorative?: boolean;
}) {
  const [failedSource, setFailedSource] = useState<string>();
  const sources = src && src !== failedSource ? photoSources(src) : undefined;
  return (
    <span className={`product-photo ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      {sources ? (
        <span className="product-photo-frame">
          {/* Static hosting serves the generated widths directly without the Next image optimizer. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={sources.src}
            srcSet={sources.srcSet}
            alt={decorative ? '' : `Foto asli ${name}`}
            sizes={sizes}
            loading={eager || critical ? 'eager' : 'lazy'}
            fetchPriority={critical ? 'high' : undefined}
            decoding={critical ? 'auto' : 'async'}
            onError={({ currentTarget }) => {
              if (currentTarget.currentSrc && currentTarget.currentSrc !== currentTarget.src) {
                currentTarget.removeAttribute('srcset');
              }
              else setFailedSource(sources.src);
            }}
          />
        </span>
      ) : <span className="product-photo-missing">Foto {name} belum tersedia.</span>}
    </span>
  );
}
