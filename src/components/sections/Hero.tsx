'use client';

import { useCallback, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import CoasterViewer, { prefetchModel } from '@/components/product/CoasterViewer';
import { categories, products, type Category, type Product } from '@/data/products';

type Selection = { category: Category; index: number };
const inCategory = (category: Category) =>
  products.filter((item) => category === 'all' || item.category === category);
const selectedProduct = ({ category, index }: Selection) => inCategory(category)[index];

function requestSelection(category: Category, index: number, displayed: Selection) {
  const requested = { category, index };
  return {
    requested,
    failed: false,
    displayed: selectedProduct(requested) === selectedProduct(displayed) ? requested : displayed,
  };
}

export default function Hero({ onSelect }: { onSelect: (product: Product) => void }) {
  const [selection, setSelection] = useState({
    displayed: { category: 'all' as Category, index: 0 },
    requested: { category: 'all' as Category, index: 0 },
    failed: false,
  });
  const { displayed, requested } = selection;
  const matching = inCategory(displayed.category);
  const product = matching[displayed.index];
  const requestedProducts = inCategory(requested.category);
  const pending = requestedProducts[requested.index];
  const adjacent = (direction: number) =>
    requestedProducts[(requested.index + direction + requestedProducts.length) % requestedProducts.length];

  const change = (direction: number) => setSelection(({ requested, displayed }) => {
    const length = inCategory(requested.category).length;
    return requestSelection(requested.category, (requested.index + direction + length) % length, displayed);
  });

  const settle = useCallback((candidate: Product, ready: boolean) => {
    setSelection((current) => {
      if (selectedProduct(current.requested) !== candidate ||
          selectedProduct(current.displayed) === candidate) return current;
      return ready
        ? { ...current, displayed: current.requested }
        : { ...current, requested: current.displayed, failed: true };
    });
  }, []);

  return (
    <section className="hero hero-highlight" id="home" aria-label="Sorotan produk Kayory">
      <div className="hero-intro">
        <p className="eyebrow"><span className="status-dot" /> MERCHANDISE CUSTOM / KAYORY.ID</p>
        <h1>Ide kamu.<br /><span>Banyak bentuknya.</span></h1>
      </div>

      <div className={product.id === 'coaster' ? 'highlight-stage highlight-stage--coaster' : 'highlight-stage'}>
        <span className="highlight-index mono" aria-hidden="true">
          {String(displayed.index + 1).padStart(2, '0')} <span>/ {String(matching.length).padStart(2, '0')}</span>
        </span>
        <div className="hero-world">
          {(product === pending ? [product] : [product, pending]).map((item) => (
            <CoasterViewer
              key={item.id}
              product={item}
              staged={item !== product}
              critical={displayed.category === 'all' && displayed.index === 0 && item === product}
              nextModel={product === pending && matching.length > 1 ? matching[(displayed.index + 1) % matching.length].model : null}
              onSettled={settle}
            />
          ))}
          {selection.failed && (
            <span className="viewer-error mono" role="status">Model 3D gagal dimuat. Pilih produk lagi untuk mencoba ulang.</span>
          )}
        </div>
        {matching.length > 1 && <>
          <button type="button" className="highlight-arrow highlight-prev" onPointerEnter={(event) => { if (event.pointerType === 'mouse') prefetchModel(adjacent(-1).model); }} onClick={() => change(-1)} aria-label="Produk sebelumnya"><ArrowLeft size={20} /></button>
          <button type="button" className="highlight-arrow highlight-next" onPointerEnter={(event) => { if (event.pointerType === 'mouse') prefetchModel(adjacent(1).model); }} onClick={() => change(1)} aria-label="Produk berikutnya"><ArrowRight size={20} /></button>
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
        {categories.map((item) => <button type="button" key={item.id} aria-pressed={displayed.category === item.id} onClick={() => setSelection(({ displayed }) => requestSelection(item.id, 0, displayed))}>{item.label}</button>)}
      </nav>
    </section>
  );
}
