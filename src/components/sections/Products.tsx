'use client';

import ProductPhoto from '@/components/product/ProductPhoto';
import { useRef, useState } from 'react';

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Plus,
} from 'lucide-react';

import {
  products,
  type Product,
} from '@/data/products';

export default function Products({
  onSelect,
}: {
  onSelect: (product: Product) => void;
}) {
  const [active, setActive] = useState(0);
  const startX = useRef(0);
  const product = products[active];

  const change = (direction: number) =>
    setActive(
      (index) =>
        (index + direction + products.length) %
        products.length,
    );

  const stageWord = product.category;

  return (
    <section
      id="products"
      className="products-section section-pad"
    >
      <div className="section-top" data-reveal>
        <p className="eyebrow">
          <span className="tiny-cross">+</span>
          THE COLLECTION
        </p>

        <span className="mono">
          BERAGAM BENTUK. SATU IDE MILIKMU.
        </span>
      </div>

      <div className="collection-heading" data-reveal>
        <h2>
          Pilih bentuk
          <br />
          <span className="muted">untuk idemu.</span>
        </h2>

        <p>
          Untuk brand. Untuk komunitas.
          <br />
          Untuk hadiah yang lebih personal.
        </p>
      </div>

      <div
        className="collection-stage"
        style={
          {
            '--product-accent': product.accent,
          } as React.CSSProperties
        }
        onTouchStart={(event) => {
          startX.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          const delta =
            event.changedTouches[0].clientX -
            startX.current;

          if (Math.abs(delta) > 50) {
            change(delta < 0 ? 1 : -1);
          }
        }}
      >
        <div
          className="stage-cross stage-cross-tl"
          aria-hidden="true"
        >
          +
        </div>

        <div
          className="stage-cross stage-cross-br"
          aria-hidden="true"
        >
          +
        </div>

        <span className="stage-word" aria-hidden="true">
          {stageWord}
        </span>

        <div className="product-index mono">
          <span>OBJECT / 0{active + 1}</span>
          <span>KAYORY.ID</span>
        </div>

        <button
          className="collection-object"
          onClick={() => onSelect(product)}
          aria-label={`Take a closer look at ${product.name}`}
        >
          <ProductPhoto cutout
            key={product.id}
            product={product}
            width={440}
            height={590}
            className="collection-keychain"
          />

          <span className="view-object">
            <Plus size={18} />
            Take a closer look
          </span>
        </button>

        <div
          className="collection-info"
          key={`info-${product.id}`}
        >
          <span className="eyebrow">
            {product.subtitle}
          </span>

          <h3>{product.name}</h3>

          <button
            className="text-link"
            onClick={() => onSelect(product)}
          >
            Make it yours
            <ArrowUpRight size={17} />
          </button>
        </div>

        <div className="collection-arrows">
          <button
            className="icon-button"
            onClick={() => change(-1)}
            aria-label="Previous product"
          >
            <ArrowLeft size={19} />
          </button>

          <span className="mono">
            0{active + 1}
            <span className="muted"> / {String(products.length).padStart(2, '0')}</span>
          </span>

          <button
            className="icon-button"
            onClick={() => change(1)}
            aria-label="Next product"
          >
            <ArrowRight size={19} />
          </button>
        </div>
      </div>

      <div
        className="collection-tabs"
        aria-label="Choose a product"
      >
        {products.map((item, index) => (
          <button
            key={item.id}
            onClick={() => setActive(index)}
            className={index === active ? 'active' : ''}
            aria-pressed={index === active}
          >
            <span className="mono">0{index + 1}</span>

            <span>
              {item.name
                .replace('Kayory ', '')
                .replace(' Keychain', '')}
            </span>

            <ArrowUpRight size={13} />
          </button>
        ))}
      </div>

      <p className="concept-note mono">
        ORIGINAL CONCEPT COLLECTION · EACH PIECE CAN START A
        CONVERSATION.
      </p>
    </section>
  );
}
