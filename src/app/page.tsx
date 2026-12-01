'use client';

import { useState } from 'react';
import type { Product } from '@/data/products';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import Products from '@/components/sections/Products';
import About from '@/components/sections/About';
import Materials from '@/components/sections/Materials';
import Process from '@/components/sections/Process';
import Gallery from '@/components/sections/Gallery';
import Contact from '@/components/sections/Contact';
import ProductModal from '@/components/product/ProductModal';
import MotionSystem from '@/components/motion/MotionSystem';

export default function Home() {
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <>
      <Navbar />

      <main id="main">
        <Hero onSelect={setSelected} />

        <div className="brand-ticker" aria-hidden="true">
          <span>MADE TO TAG ALONG</span>
          <span className="ticker-separator">/</span>
          <span>A LITTLE PIECE OF YOU</span>
          <span className="ticker-separator">/</span>
          <span>SMALL THINGS. BIG PERSONALITY.</span>
          <span className="ticker-separator">/</span>
        </div>

        <Products onSelect={setSelected} />
        <About />
        <Materials />
        <Process />
        <Gallery onSelect={setSelected} />
        <Contact />
      </main>

      <Footer />

      <ProductModal
        key={selected?.id ?? 'none'}
        product={selected}
        onClose={() => setSelected(null)}
      />

      <MotionSystem />
    </>
  );
}