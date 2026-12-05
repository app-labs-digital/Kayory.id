'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Plus, X } from 'lucide-react';
import Brand from '@/components/ui/Brand';
import WhatsAppLink from '@/components/ui/WhatsAppLink';
import { navigation } from '@/data/site';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');

  const navbar = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const headings = navigation.map(([, id]) => {
      const section = document.getElementById(id);
      return [id, section?.querySelector('.section-top') ?? section] as const;
    });
    let frame = 0;
    const scroll = () => {
      frame = 0;
      setScrolled(window.scrollY > 30);
      const threshold = (navbar.current?.getBoundingClientRect().bottom ?? 0) + 44;
      let current = 'home';
      headings.forEach(([id, content]) => {
        if (content && content.getBoundingClientRect().top <= threshold) current = id;
      });
      setActive(current);
    };
    scroll();
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(scroll);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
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
      <header ref={navbar} className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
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
          <WhatsAppLink className="button-small button-outline">
            <span className="nav-wa-full">Order via WhatsApp</span>
            <span className="nav-wa-short">WhatsApp</span>
          </WhatsAppLink>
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