import ProductPhoto from '@/components/product/ProductPhoto';
import { ArrowUpRight } from 'lucide-react';
import KeychainSymbol from '@/components/ui/KeychainSymbol';
import { products, type Product } from '@/data/products';

type GalleryProps = {
  onSelect: (product: Product) => void;
};

export default function Gallery({ onSelect }: GalleryProps) {
  return (
    <section
      id="gallery"
      className="gallery-section section-pad"
    >
      <div className="section-top" data-reveal>
        <p className="eyebrow">
          <span className="tiny-cross">+</span>
          OUT IN THE LITTLE WORLD
        </p>

        <span className="mono">
          THE KAYORY LOOKBOOK / CONCEPT STUDIES
        </span>
      </div>

      <div className="gallery-heading" data-reveal>
        <h2>
          Everyday objects.
          <br />
          <span className="muted">Extra personality.</span>
        </h2>

        <KeychainSymbol
          kind="clip"
          className="gallery-symbol"
        />
      </div>

      <div className="gallery-layout">
        <button
          type="button"
          className="gallery-item gallery-one"
          onClick={() => onSelect(products[3])}
          aria-label="Lihat Custom Patch"
          data-reveal
        >
          <div className="gallery-checkers" />

          <span className="gallery-art-type">
            good
            <br />
            little
            <br />
            <i>things.</i>
          </span>

          <ProductPhoto variant="alternate"
            className="gallery-charm"
            product={products[3]}
            width={330}
            height={440}
          />

          <div className="gallery-label">
            <span>GOOD MOOD, ON A LOOP.</span>
            <ArrowUpRight size={18} />
          </div>
        </button>

        <button
          type="button"
          className="gallery-item gallery-two"
          onClick={() => onSelect(products[6])}
          aria-label="Lihat Custom Coaster"
          data-reveal
        >
          <span className="gallery-art-type">
            100%
            <br />
            <i>you.</i>
          </span>

          <ProductPhoto variant="alternate"
            className="gallery-charm"
            product={products[6]}
            width={330}
            height={440}
          />

          <div className="gallery-label">
            <span>RUANG KECIL UNTUK IDEMU.</span>
            <ArrowUpRight size={18} />
          </div>
        </button>

        <button
          type="button"
          className="gallery-item gallery-three"
          onClick={() => onSelect(products[4])}
          aria-label="Lihat Rubber UV Patch Velcro"
          data-reveal
        >
          <span className="gallery-together">
            better together
          </span>

          <ProductPhoto variant="alternate"
            className="gallery-charm"
            product={products[4]}
            width={280}
            height={370}
          />

          <ProductPhoto variant="alternate"
            className="gallery-charm second-charm"
            product={products[0]}
            width={280}
            height={370}
          />

          <div className="gallery-label">
            <span>TWO LITTLE PIECES. ONE GOOD STORY.</span>
            <ArrowUpRight size={18} />
          </div>
        </button>

        <div className="gallery-note" data-reveal>
          <span className="tiny-cross">+</span>

          <p>
            Di pakaian.
            <br />
            Di meja.
            <br />
            <span className="muted">
              On your next
              <br />
              little adventure.
            </span>
          </p>

          <a href="#contact" className="text-link">
            Let’s make yours
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}