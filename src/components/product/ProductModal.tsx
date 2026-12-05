'use client';

import { useEffect, useRef, useState } from 'react';
import ProductPhoto from '@/components/product/ProductPhoto';

import {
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

  const [selectedColor, setSelectedColor] = useState(0);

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

      previousFocus.current?.focus();
    };
  }, [product]);

  const close = () => {
    dialog.current?.close();
  };

  if (!product) return null;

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
      <div
        className="modal-shell"
        style={
          {
            '--product-accent': product.accent,
          } as React.CSSProperties
        }
      >
        <button
          className="modal-close icon-button"
          autoFocus
          onClick={close}
          aria-label="Close product details"
        >
          <X size={20} />
        </button>

        <div className="modal-art">
          <span className="eyebrow">
            KAYORY OBJECTS / {product.id.toUpperCase()}
          </span>

          <ProductPhoto variant="alternate" product={product} width={480} height={620} className="modal-product" />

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

          <fieldset className="color-options">
            <legend>Color inspiration</legend>

            {product.colors.map((color, index) => (
              <button
                key={color}
                style={{ backgroundColor: color }}
                className={
                  selectedColor === index
                    ? 'selected'
                    : ''
                }
                aria-label={`Color ${color}`}
                aria-pressed={selectedColor === index}
                onClick={() => setSelectedColor(index)}
              />
            ))}

            <span>Made your way</span>
          </fieldset>

          <WhatsAppLink
            className="button-cyan"
            message={
              `${product.inquiryText} ` +
              `Saya tertarik dengan warna ${
                product.colors[selectedColor]
              }.`
            }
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