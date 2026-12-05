import ProductPhoto from '@/components/product/ProductPhoto';
import { ArrowUpRight } from 'lucide-react';
import KeychainSymbol from '@/components/ui/KeychainSymbol';
import { productCutout, products } from '@/data/products';

export default function About() {
  const words =
    'Setiap ide punya bentuknya sendiri. Kami membantu kamu menemukannya.'
      .split(' ');

  return (
    <section
      id="about"
      className="about-section section-pad"
    >
      <div className="section-top" data-reveal>
        <p className="eyebrow">
          <span className="tiny-cross">+</span>
          A LITTLE ABOUT US
        </p>

        <span className="mono">
          UNTUK BRAND, KOMUNITAS, DAN CERITA PERSONAL.
        </span>
      </div>

      <div className="about-composition">
        <h2 className="about-copy">
          {words.map((word, index) => (
            <span key={index} className="word">
              {word}{' '}
            </span>
          ))}
        </h2>

        <div className="about-charm" data-parallax>
          <ProductPhoto
            src={productCutout('keychain-rubber-2')}
            name={products[1].name}
            sizes="(max-width: 540px) 135px, 255px"
            width={310}
            height={400}
          />
        </div>

        <KeychainSymbol
          kind="rings"
          className="about-symbol"
        />
      </div>

      <div className="about-bottom" data-reveal>
        <span className="about-signature">
          A little piece
          <br />
          <span>of you.</span>
        </span>

        <div>
          <p>
            Kayory.id menghadirkan merchandise custom: gantungan kunci,
            patch, label rubber, coaster, magnet, dan pin.
          </p>

          <p>
            Mulai dari logo brand, identitas komunitas, hingga hadiah personal.
            Kita pilih bentuk dan bahan yang sesuai dengan ide dan penggunaannya.
          </p>

          <a className="text-link" href="#process">
            See how it comes together
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}