'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Plus, X } from 'lucide-react';
import Brand from '@/components/ui/Brand';
import WhatsAppLink from '@/components/ui/WhatsAppLink';
import { navigation } from '@/data/site';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');

  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const scroll = () => {
      setScrolled(window.scrollY > 30);
      const threshold = (document.querySelector('.navbar')?.getBoundingClientRect().bottom ?? 0) + 44;
      let current = 'home';
      navigation.forEach(([, id]) => {
        const section = document.getElementById(id);
        const content = section?.querySelector('.section-top') ?? section;
        if (content && content.getBoundingClientRect().top <= threshold) current = id;
      });
      setActive(current);
    };
    scroll();
    window.addEventListener('scroll', scroll, { passive: true });
    return () => window.removeEventListener('scroll', scroll);
  }, []);

  const open = () => {
    dialog.current?.showModal();
    document.documentElement.classList.add('overlay-open');
  };

  const close = () => {
    dialog.current?.close();
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <a
          className="nav-brand"
          href="#home"
          aria-label="Kayory.id home"
        >
          <Brand />
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? 'active' : ''}
              aria-current={active === id ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-order">
          <WhatsAppLink className="button-small button-outline" />
        </div>

        <button
          className="menu-trigger"
          ref={trigger}
          onClick={open}
          aria-haspopup="dialog"
          aria-controls="mobile-menu"
        >
          Menu
          <Plus size={18} />
        </button>
      </header>

      <dialog
        ref={dialog}
        id="mobile-menu"
        className="mobile-menu"
        aria-label="Main menu"
        onClose={() => {
          document.documentElement.classList.remove('overlay-open');
          trigger.current?.focus({ preventScroll: true });
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="menu-top">
          <Brand />
          <button
            className="icon-button"
            onClick={close}
            aria-label="Close menu"
          >
            <X />
          </button>
        </div>

        <p className="eyebrow">A little piece of you.</p>

        <nav aria-label="Mobile navigation">
          {navigation.map(([label, id], index) => (
            <a
              href={`#${id}`}
              key={id}
              onClick={close}
              aria-current={active === id ? 'location' : undefined}
              style={{ animationDelay: `${index * 35}ms` }}
            >
              <span className="mono">0{index + 1}</span>
              {label}
              <ArrowUpRight size={25} />
            </a>
          ))}
        </nav>

        <WhatsAppLink className="button-cyan" />

        <div className="menu-bottom">
          SMALL THINGS. BIG PERSONALITY.
        </div>
      </dialog>
    </>
  );
}