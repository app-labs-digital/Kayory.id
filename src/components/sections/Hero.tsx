'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import CoasterViewer from '@/components/product/CoasterViewer';
import { categories, products, type Category, type Product } from '@/data/products';

export default function Hero({ onSelect }: { onSelect: (product: Product) => void }) {
  const [category, setCategory] = useState<Category>('all');
  const [active, setActive] = useState(0);
  const matching = products.filter((item) => category === 'all' || item.category === category);
  const product = matching[active % matching.length];
  const change = (direction: number) => setActive((current) => (current + direction + matching.length) % matching.length);

  return (
    <section className="hero hero-highlight" id="home" aria-label="Sorotan produk Kayory">
      <div className="hero-intro">
        <p className="eyebrow"><span className="status-dot" /> MERCHANDISE CUSTOM / KAYORY.ID</p>
        <h1>Ide kamu.<br /><span>Banyak bentuknya.</span></h1>
      </div>

      <div className={product.id === 'coaster' ? 'highlight-stage highlight-stage--coaster' : 'highlight-stage'}>
        <span className="highlight-index mono" aria-hidden="true">
          {String(active + 1).padStart(2, '0')} <span>/ {String(matching.length).padStart(2, '0')}</span>
        </span>
        <div className="hero-world">
          <CoasterViewer key={product.id} product={product} />
        </div>
        {matching.length > 1 && <>
          <button type="button" className="highlight-arrow highlight-prev" onClick={() => change(-1)} aria-label="Produk sebelumnya"><ArrowLeft size={20} /></button>
          <button type="button" className="highlight-arrow highlight-next" onClick={() => change(1)} aria-label="Produk berikutnya"><ArrowRight size={20} /></button>
        </>}
      </div>

      <div className="highlight-details">
        <div aria-live="polite" aria-atomic="true">
          <p className="eyebrow">{product.material}</p>
          <h2>{product.name}</h2>
          <p className="highlight-subtitle">{product.subtitle}</p>
        </div>
        <button type="button" className="highlight-view" onClick={() => onSelect(product)}>Lihat produk <ArrowUpRight size={17} /></button>
      </div>

      <nav className="highlight-categories" aria-label="Kategori produk">
        {categories.map((item) => <button type="button" key={item.id} aria-pressed={category === item.id} onClick={() => { setCategory(item.id); setActive(0); }}>{item.label}</button>)}
      </nav>
    </section>
  );
}
