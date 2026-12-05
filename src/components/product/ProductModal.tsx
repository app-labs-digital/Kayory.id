'use client';

import { useEffect, useRef, useState } from 'react';
import ProductPhoto from '@/components/product/ProductPhoto';

import {
  ArrowLeft,
  ArrowRight,
  MoveUpRight,
  X,
} from 'lucide-react';

import type { Product } from '@/data/products';
import WhatsAppLink from '@/components/ui/WhatsAppLink';

export default function ProductModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  const [activePhoto, setActivePhoto] = useState(0);

  useEffect(() => {
    if (!product) return;

    previousFocus.current =
      document.activeElement as HTMLElement;

    dialog.current?.showModal();

    document.documentElement.classList.add(
      'overlay-open',
    );

    return () => {
      document.documentElement.classList.remove(
        'overlay-open',
      );

      previousFocus.current?.focus({ preventScroll: true });
    };
  }, [product]);

  const close = () => {
    dialog.current?.close();
  };

  if (!product) return null;

  const photos = [product.image, product.alternateImage];
  const movePhoto = (direction: number) => setActivePhoto((index) => (
    (index + direction + photos.length) % photos.length
  ));

  return (
    <dialog
      ref={dialog}
      className="product-modal"
      aria-labelledby="product-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          close();
        }
      }}
    >
      <div className="modal-close-dock">
        <button
          className="modal-close icon-button"
          autoFocus
          onClick={close}
          aria-label="Close product details"
        >
          <X size={20} />
        </button>
      </div>
      <div
        className="modal-shell"
        style={
          {
            '--product-accent': product.accent,
          } as React.CSSProperties
        }
      >
        <div className="modal-art">
          <span className="eyebrow">
            KAYORY OBJECTS / {product.id.toUpperCase()}
          </span>

          <ProductPhoto src={photos[activePhoto]} name={product.name} width={480} height={620} className="modal-product" sizes="(max-width: 540px) 88vw, 480px" eager />

          <div className="image-controls" role="group" aria-label="Galeri foto produk">
            <button type="button" className="icon-button" onClick={() => movePhoto(-1)} aria-label="Foto sebelumnya">
              <ArrowLeft size={16} />
            </button>
            <span className="mono" aria-live="polite">{activePhoto + 1} / {photos.length}</span>
            <button type="button" className="icon-button" onClick={() => movePhoto(1)} aria-label="Foto berikutnya">
              <ArrowRight size={16} />
            </button>
          </div>

        </div>

        <div className="modal-info">
          <p className="eyebrow">{product.subtitle}</p>
          <h2 id="product-title">{product.name}</h2>

          <p className="modal-description">
            {product.description}
          </p>

          <dl>
            <div>
              <dt>Material</dt>
              <dd>{product.material}</dd>
            </div>

            <div>
              <dt>Dimensions</dt>
              <dd>{product.dimensions}</dd>
            </div>

            <div>
              <dt>Make it personal</dt>
              <dd>{product.customization}</dd>
            </div>
          </dl>

          <WhatsAppLink
            className="button-cyan"
            message={product.inquiryText}
          >
            Ask about this piece
          </WhatsAppLink>

          <p className="modal-fine">
            <MoveUpRight size={12} />
            Concept preview. Final details and availability
            confirmed in chat.
          </p>
        </div>
      </div>
    </dialog>
  );
}
