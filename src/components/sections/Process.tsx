'use client';

import ProductPhoto from '@/components/product/ProductPhoto';
import { useEffect, useRef, useState } from 'react';
import { productCutout } from '@/data/products';

const steps = [
  [
    'Choose / submit a design',
    'Start with a little idea.',
    'Pick something from the collection or send us your own design. A name, an illustration, a tiny thing you love.',
  ],
  [
    'Design preparation',
    'Make it feel like you.',
    'We talk through your colors, shape, and personal details, then prepare the artwork for your piece.',
  ],
  [
    'Produksi sesuai bahan',
    'From pixels to personality.',
    'Desain diproses sesuai jenis produk dan bahan yang disepakati. Teknik pengerjaan menyesuaikan kebutuhan setiap pesanan.',
  ],
  [
    'Assembly',
    'Bring the details together.',
    'Komponen produk dirangkai sesuai kebutuhan: ring untuk keychain, pengait pin, velcro, atau kelengkapan lainnya sesuai pesanan.',
  ],
  [
    'Quality check',
    'A closer look. Every time.',
    'We look over the artwork, edges, and assembly before your piece is packed. Small details deserve attention.',
  ],
  [
    'Ready to ship',
    'Off on a little adventure.',
    'Your personal piece is packed and ready to meet you. The next chapter? Wherever you take it.',
  ],
];

const stepPhotos = [
  ['pin-enamel-2', 'Pin enamel'],
  ['magnet-rubber', 'Magnet rubber'],
  ['label-rubber-2', 'Label rubber'],
  ['webbing-strap', 'Webbing strap'],
  ['magnet-enamel', 'Magnet enamel'],
  ['strap-rubber', 'Strap rubber'],
] as const;

export default function Process() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const element = root.current;
    if (!element) return;

    let visible = false;
    let timer: ReturnType<typeof setInterval> | undefined;
    const stop = () => {
      if (timer !== undefined) clearInterval(timer);
      timer = undefined;
    };
    const update = () => {
      stop();
      if (visible && !document.hidden) {
        timer = setInterval(() => {
          setActive((current) => (current + 1) % steps.length);
        }, 5000);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    document.addEventListener('visibilitychange', update);

    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, [active]);

  return (
    <section
      id="process"
      className="process-section"
      ref={root}
    >
      <div className="process-sticky section-pad">
        <div className="section-top" data-reveal>
          <p className="eyebrow">
            <span className="tiny-cross">+</span>
            FROM IDEA TO EVERYDAY
          </p>

          <span className="mono">
            A LITTLE CARE. AT EVERY STEP.
          </span>
        </div>

        <h2 data-reveal>
          Your idea.
          <br />
          <span className="muted">Our little process.</span>
        </h2>

        <div className="process-body">
          <div
            className={`process-visual process-state-${active}`}
            aria-hidden="true"
          >
            <div className="process-grid" />
            <div className="process-orbit" />

            <ProductPhoto
              src={productCutout(stepPhotos[active][0])}
              name={stepPhotos[active][1]}
              key={active}
              sizes="(max-width: 540px) 62vw, 340px"
              width={340}
              height={430}
              className="process-charm"
            />

            <span className="process-coordinate mono">
              OBJECT {String(active + 1).padStart(3, '0')} / KAYORY COLLECTION
            </span>

            <div className="process-stamp">
              K.
              <span>CHECKED WITH CARE</span>
            </div>
          </div>

          <div className="process-story">
            <span
              className="process-number"
              aria-hidden="true"
            >
              {String(active + 1).padStart(2, '0')}
              <small>/{String(steps.length).padStart(2, '0')}</small>
            </span>

            <div
              key={active}
              className="process-copy"
            >
              <p className="eyebrow">{steps[active][0]}</p>
              <h3>{steps[active][1]}</h3>
              <p>{steps[active][2]}</p>
            </div>

            <div
              className="process-progress"
              aria-label="Production steps"
            >
              {steps.map((step, index) => (
                <button
                  key={step[0]}
                  onClick={() => setActive(index)}
                  aria-label={`Step ${index + 1}: ${step[0]}`}
                  aria-pressed={active === index}
                  className={index <= active ? 'active' : ''}
                >
                  <span />
                  <span className="mono">0{index + 1}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="process-mobile-steps">
          {steps.map((step, index) => (
            <button
              key={step[0]}
              onClick={() => setActive(index)}
              aria-pressed={active === index}
            >
              <span className="mono">0{index + 1}</span>
              {step[0]}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
