'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import CoasterViewer from '@/components/product/CoasterViewer';

const materials = [
  {
    name: 'Acrylic',
    label: 'THE CLEAR FAVORITE',
    copy:
      'A smooth, glass-like canvas for your ideas. Lightweight, tactile, and ready for a little color.',
    detail: 'Smooth edges / custom shapes',
    type: 'acrylic',
  },
  {
    name: 'Rubber',
    label: 'THE EVERYDAY CONNECTION',
    copy:
      'Pilihan untuk keychain, patch, label, dan pin. Bentuk, warna, serta detailnya dibahas sesuai desain pesanan.',
    detail: 'Keychain / patch / label / pin',
    type: 'metal',
  },
  {
    name: 'Tatami & cameleon',
    label: 'YOUR PERSONALITY, IN COLOR',
    copy:
      'Pilihan patch untuk melengkapi identitas pakaian, tas, dan komunitas. Konsultasikan tampilan yang kamu inginkan.',
    detail: 'Pilihan patch / desain custom',
    type: 'print',
  },
  {
    name: 'Enamel & velcro',
    label: 'ONE LAST LITTLE DETAIL',
    copy:
      'Enamel tersedia untuk keychain dan pin; velcro untuk pemasangan patch. Keduanya dipilih sesuai fungsi produk, bukan sebagai bahan yang sama.',
    detail: 'Enamel: keychain & pin / velcro: patch',
    type: 'coating',
  },
  {
    name: 'Custom Coaster',
    label: 'BODUO / CUSTOM COASTER',
    copy: 'Coaster dengan desain personal untuk meja, hadiah, atau kebutuhan merchandise.',
    detail: 'Logo, ilustrasi, warna, dan bentuk custom',
    type: 'coaster',
  },
];

export default function Materials() {
  const [active, setActive] = useState(0);
  const material = materials[active];

  return (
    <section
      id="materials"
      className="materials-section section-pad"
    >
      <div className="section-top" data-reveal>
        <p className="eyebrow">
          <span className="tiny-cross">+</span>
          THE GOOD STUFF
        </p>

        <span className="mono">
          LOOK CLOSER. FEEL THE DIFFERENCE.
        </span>
      </div>

      <h2 data-reveal>
        Small details.
        <br />
        <span className="muted">Considered materials.</span>
      </h2>

      <div className="material-layout">
        {material.type === 'coaster' ? (
          <CoasterViewer />
        ) : (
          <div
            className={`material-macro macro-${material.type}`}
            role="img"
            aria-label={`Abstract macro representation of ${material.name}`}
          >
            <span className="macro-label mono">
              MATERIAL STUDY / 0{active + 1}
            </span>

            <div className="macro-object" key={material.type}>
              <i />
              <i />
              <i />
              <i />
              <span>k.</span>
            </div>

            <span className="macro-caption mono">
              KAYORY.ID / UP CLOSE
            </span>
          </div>
        )}

        <div className="material-content">
          <div
            className="material-tabs"
            role="tablist"
            aria-label="Explore materials"
          >
            {materials.map((item, index) => (
              <button
                key={item.type}
                role="tab"
                aria-selected={active === index}
                aria-controls="material-panel"
                id={`material-tab-${index}`}
                tabIndex={active === index ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(event) => {
                  const allowed = [
                    'ArrowDown',
                    'ArrowRight',
                    'ArrowUp',
                    'ArrowLeft',
                    'Home',
                    'End',
                  ];

                  if (!allowed.includes(event.key)) return;

                  event.preventDefault();

                  const step = ['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : -1;
                  const next =
                    event.key === 'Home'
                      ? 0
                      : event.key === 'End'
                        ? materials.length - 1
                        : (active + step + materials.length) % materials.length;

                  setActive(next);

                  document
                    .getElementById(`material-tab-${next}`)
                    ?.focus();
                }}
              >
                <span className="mono">0{index + 1}</span>
                {item.name}
                <ArrowUpRight size={17} />
              </button>
            ))}
          </div>

          <div
            id="material-panel"
            role="tabpanel"
            aria-labelledby={`material-tab-${active}`}
            className="material-text"
            key={material.type}
          >
            <p className="eyebrow">{material.label}</p>
            <p>{material.copy}</p>
            <span className="mono">{material.detail}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
