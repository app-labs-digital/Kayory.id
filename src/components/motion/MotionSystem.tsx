'use client';

import { useEffect } from 'react';
import type Lenis from 'lenis';

export default function MotionSystem() {
  useEffect(() => {
    let lenis: Lenis | undefined;
    let disposed = false;
    let releaseMotion: (() => void) | undefined;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let pending = false;
    const initializeMotion = async () => {
      if (preference.matches || pending) return;
      pending = true;
      try {
        const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
          import('gsap'), import('gsap/ScrollTrigger'), import('lenis'),
        ]);
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const media = gsap.matchMedia();
        releaseMotion = () => media.revert();
        media.add('(prefers-reduced-motion: no-preference)', () => {
          lenis = new Lenis({
            duration: 1.05,
            smoothWheel: true,
            anchors: false,
            prevent: (node) => node.closest('dialog') !== null,
          });

          lenis.on('scroll', ScrollTrigger.update);
          if (document.documentElement.classList.contains('overlay-open')) lenis.stop();

          const tick = (time: number) => lenis?.raf(time * 1000);
          gsap.ticker.add(tick);

          gsap.utils
            .toArray<HTMLElement>('[data-reveal]')
            .filter((element) => element.getBoundingClientRect().top >= window.innerHeight)
            .forEach((element) => {
              gsap.from(element, {
                y: 32,
                opacity: 0,
                duration: 0.85,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: element,
                  start: 'top 91%',
                  once: true,
                },
              });
            });

          gsap.utils
            .toArray<HTMLElement>('[data-parallax]')
            .forEach((element) => {
              gsap.fromTo(
                element,
                { y: 35 },
                {
                  y: -35,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: element.parentElement,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1,
                  },
                },
              );
            });

          gsap.fromTo(
            '.about-copy .word',
            { color: '#424647' },
            {
              color: '#efefea',
              stagger: 0.12,
              ease: 'none',
              scrollTrigger: {
                trigger: '.about-copy',
                start: 'top 78%',
                end: 'bottom 55%',
                scrub: 0.7,
              },
            },
          );

          return () => {
            gsap.ticker.remove(tick);
            lenis?.destroy();
            lenis = undefined;
          };
        });
      } catch (error) {
        console.warn('Motion enhancements could not be loaded.', error);
      }
    };
    // The CSS hero is immediately visible. Load scroll effects shortly before their first section.
    let animationSectionIsNear = false;
    const approach = new IntersectionObserver(([entry]) => {
      animationSectionIsNear = entry.isIntersecting;
      if (animationSectionIsNear) void initializeMotion();
    }, { rootMargin: '48px' });
    const animationSection = document.getElementById('products');
    if (animationSection) approach.observe(animationSection);
    const onPreference = () => { if (animationSectionIsNear) void initializeMotion(); };
    preference.addEventListener('change', onPreference);
    const onFirstScroll = () => {
      if (window.scrollY > 0) void initializeMotion();
      if (pending) window.removeEventListener('scroll', onFirstScroll);
    };
    window.addEventListener('scroll', onFirstScroll, { passive: true });

    // One offset owner: the visible section content starts below the floating navbar.
    let correction: ReturnType<typeof setTimeout> | undefined;
    let destination: string | undefined;
    const position = (id: string) => {
      const section = document.getElementById(id);
      if (!section) return null;
      if (id === 'home') return 0;
      const content = section.querySelector<HTMLElement>('.section-top') ?? section;
      const navbar = document.querySelector('.navbar');
      const bottom = navbar?.getBoundingClientRect().bottom ?? 0;
      return Math.max(0, window.scrollY + content.getBoundingClientRect().top - bottom - 20);
    };
    const move = (id: string, immediate: boolean) => {
      const top = position(id);
      if (top === null) return;
      if (lenis) lenis.scrollTo(top, { immediate, force: true });
      else window.scrollTo({ top, behavior: immediate ? 'instant' : 'smooth' });
    };
    const navigate = (id: string, smooth: boolean) => {
      if (position(id) === null) return;
      destination = id;
      move(id, !smooth);
      clearTimeout(correction);
      // Navbar geometry changes during the first scroll; measure its final bounds.
      correction = setTimeout(() => {
        if (destination === id) {
          move(id, true);
          destination = undefined;
        }
      }, smooth ? 1300 : 450);
    };
    const onAnchor = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || !document.getElementById(link.hash.slice(1))) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      requestAnimationFrame(() => navigate(link.hash.slice(1), !window.matchMedia('(prefers-reduced-motion: reduce)').matches));
    };
    const onHash = () => {
      if (!location.hash) return;
      try { navigate(decodeURIComponent(location.hash.slice(1)), false); }
      catch { /* Ignore malformed fragments. */ }
    };
    const cancelCorrection = () => {
      destination = undefined;
      clearTimeout(correction);
    };
    const onResize = () => {
      if (destination) navigate(destination, false);
    };
    document.addEventListener('click', onAnchor);
    window.addEventListener('hashchange', onHash);
    window.addEventListener('load', onHash);
    window.addEventListener('resize', onResize);
    window.addEventListener('wheel', cancelCorrection, { passive: true });
    window.addEventListener('touchstart', cancelCorrection, { passive: true });
    window.addEventListener('keydown', cancelCorrection);
    const resize = new ResizeObserver(onResize);
    const main = document.querySelector('main');
    if (main) resize.observe(main);
    void document.fonts.ready.then(() => { if (!disposed) onHash(); });

    const lock = new MutationObserver(() => {
      if (
        document.documentElement.classList.contains('overlay-open')
      ) {
        lenis?.stop();
      } else {
        lenis?.start();
      }
    });

    lock.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => {
      lock.disconnect();
      clearTimeout(correction);
      resize.disconnect();
      document.removeEventListener('click', onAnchor);
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('load', onHash);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('wheel', cancelCorrection);
      window.removeEventListener('touchstart', cancelCorrection);
      window.removeEventListener('keydown', cancelCorrection);
      disposed = true;
      approach.disconnect();
      preference.removeEventListener('change', onPreference);
      window.removeEventListener('scroll', onFirstScroll);
      releaseMotion?.();
    };
  }, []);

  return null;
}
