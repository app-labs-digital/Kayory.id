'use client';

import type { ModelViewerElement } from '@google/model-viewer';
import ProductPhoto from './ProductPhoto';
import { products, type Product } from '@/data/products';
import Image from 'next/image';
import { assetPath } from '@/data/asset-path';
import { Minus, Plus } from 'lucide-react';
import { createElement, useCallback, useEffect, useRef, useState } from 'react';

const initialDistance = 110;
const nearestDistance = 100;
const farthestDistance = 145;

export default function CoasterViewer({ product: selected }: { product?: Product }) {
  const product = selected ?? products.find((item) => item.id === 'coaster')!;
  const showControls = !selected;
  const frontAngle = selected ? {
    'keychain-acrylic': 87, 'keychain-rubber': 86, 'keychain-enamel': 87,
    patch: 84, 'patch-velcro': 84, 'label-rubber': 82,
    coaster: 36, magnet: 82, pin: 82,
  }[product.id] ?? 84 : 36;
  const minimumDistance = selected ? 85 : nearestDistance;
  const distance = useRef(initialDistance);
  const fittedRadius = useRef<number | null>(null);
  const zoom = useRef(1);
  const viewerRef = useRef<ModelViewerElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  const changeZoom = useCallback((step: number) => {
    const viewer = viewerRef.current;
    if (!viewer?.loaded) return;
    const { theta, phi } = viewer.getCameraOrbit();
    if (fittedRadius.current !== null) {
      zoom.current = Math.min(1.45, Math.max(0.85, zoom.current + step / 100));
      viewer.cameraOrbit = `${theta}rad ${phi}rad ${fittedRadius.current * zoom.current}m`;
      return;
    }
    distance.current = Math.min(farthestDistance, Math.max(minimumDistance, distance.current + step));
    viewer.cameraOrbit = `${theta}rad ${phi}rad ${distance.current}%`;
  }, [minimumDistance]);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointers = new Set<number>();
    let visible = false;
    const updateRotation = () => viewer.toggleAttribute('auto-rotate', !motion.matches &&
      (!selected || (visible && !document.hidden && pointers.size === 0 && viewer.loaded)));
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateRotation();
    });
    const onVisibility = () => {
      if (document.hidden) pointers.clear();
      updateRotation();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (selected) viewer.autoRotateDelay = 500;
      pointers.add(event.pointerId);
      updateRotation();
    };
    const onPointerUp = (event: PointerEvent) => {
      if (!pointers.delete(event.pointerId)) return;
      updateRotation();
    };
    if (selected) {
      visibility.observe(viewer);
      document.addEventListener('visibilitychange', onVisibility);
      viewer.addEventListener('pointerdown', onPointerDown, true);
      window.addEventListener('pointerup', onPointerUp, true);
      window.addEventListener('pointercancel', onPointerUp, true);
    }
    const fitModel = () => {
      if (!selected || !viewer.loaded) return;
      const { x, y, z } = viewer.getDimensions();
      const { theta, phi } = viewer.getCameraOrbit();
      // A fixed yaw envelope fits every rotation without changing the camera during motion.
      const diameter = selected.id === 'coaster' ? Math.max(x, z) : Math.hypot(x, z);
      const height = y * Math.abs(Math.sin(phi)) + diameter * Math.abs(Math.cos(phi));
      const depth = y * Math.abs(Math.cos(phi)) + diameter * Math.abs(Math.sin(phi));
      const tangent = Math.tan(viewer.getFieldOfView() * Math.PI / 360);
      const aspect = viewer.clientWidth / Math.max(1, viewer.clientHeight);
      // Normalize dominant length against the smaller viewport dimension, not width alone.
      const fill = selected.id === 'label-rubber' ? 0.72 :
        selected.category === 'keychain' || selected.id === 'coaster' ? 0.80 : 0.78;
      const radius = Math.max(height, diameter) / (2 * tangent * fill * Math.min(1, aspect)) + depth * 0.15;
      fittedRadius.current = radius;
      zoom.current = 1;
      viewer.minCameraOrbit = `auto 10deg ${radius * 0.85}m`;
      viewer.maxCameraOrbit = `auto 87deg ${radius * 1.45}m`;
      viewer.cameraOrbit = `${theta}rad ${phi}rad ${radius}m`;
      viewer.jumpCameraToGoal();
    };
    const onReady = () => {
      fitModel();
      setStatus('ready');
      updateRotation();
    };
    const resize = new ResizeObserver(() => fitModel());
    if (selected) resize.observe(viewer);
    const onError = () => setStatus('error');
    let mounted = true;

    updateRotation();
    motion.addEventListener('change', updateRotation);
    viewer.addEventListener('load', onReady);
    viewer.addEventListener('poster-dismissed', onReady);
    viewer.addEventListener('error', onError);
    // Preserve page scrolling; zoom is intentional with Ctrl/Meta + wheel or a pinch.
    const onWheel = (event: WheelEvent) => {
      if (!selected || (!event.ctrlKey && !event.metaKey)) return;
      event.preventDefault();
      changeZoom(Math.sign(event.deltaY) * 7);
      viewer.dispatchEvent(new CustomEvent('camera-change', { detail: { source: 'user-interaction' } }));
    };
    let pinch = 0;
    const gap = (event: TouchEvent) => Math.hypot(
      event.touches[0].clientX - event.touches[1].clientX,
      event.touches[0].clientY - event.touches[1].clientY,
    );
    const onTouchStart = (event: TouchEvent) => {
      pinch = event.touches.length === 2 ? gap(event) : 0;
    };
    const onTouchMove = (event: TouchEvent) => {
      if (!selected || event.touches.length !== 2 || !pinch) return;
      event.preventDefault();
      const next = gap(event);
      changeZoom((pinch - next) * 0.15);
      pinch = next;
    };
    viewer.addEventListener('wheel', onWheel, { passive: false });
    viewer.addEventListener('touchstart', onTouchStart, { passive: true });
    viewer.addEventListener('touchmove', onTouchMove, { passive: false });

    void import('@google/model-viewer').then(() => {
      if (mounted && viewer.loaded) onReady();
    }).catch(() => {
      if (mounted) onError();
    });

    return () => {
      mounted = false;
      resize.disconnect();
      visibility.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      viewer.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('pointerup', onPointerUp, true);
      window.removeEventListener('pointercancel', onPointerUp, true);
      motion.removeEventListener('change', updateRotation);
      viewer.removeEventListener('load', onReady);
      viewer.removeEventListener('poster-dismissed', onReady);
      viewer.removeEventListener('error', onError);
      viewer.removeEventListener('wheel', onWheel);
      viewer.removeEventListener('touchstart', onTouchStart);
      viewer.removeEventListener('touchmove', onTouchMove);
    };
  }, [changeZoom, selected]);



  return (
    <div className={`coaster-showcase ${showControls ? 'coaster-showcase--controls' : ''}`} data-state={status}>
      <div className="coaster-stage">
        {showControls ? <Image src={assetPath('/models/kayory-coaster-boduo.webp')} alt="Coaster biru dengan logo BODUO" fill sizes="(max-width: 768px) 100vw, 48vw" className="coaster-poster" aria-hidden={status === 'ready'} /> : status === 'error' ? <ProductPhoto cutout product={product} className="coaster-poster" /> : status === 'loading' ? <span className="viewer-loading mono" role="status">Menyiapkan produk…</span> : null}

        {createElement('model-viewer', {
          ref: viewerRef,
          src: product.model,
          alt: `Model 3D ${product.name}`,
          'aria-hidden': status !== 'ready',
          'camera-controls': '',
          'touch-action': 'pan-y',
          'disable-pan': '',
          'disable-zoom': '',
          'interaction-prompt': 'none',
          'auto-rotate-delay': selected ? '0' : '1400',
          'rotation-per-second': selected ? '24deg' : '12deg',
          'camera-orbit': `0deg ${frontAngle}deg ${initialDistance}%`,
          'min-camera-orbit': `auto 10deg ${minimumDistance}%`,
          'max-camera-orbit': `auto 87deg ${farthestDistance}%`,
          'environment-image': 'neutral',
          exposure: '1.05',
          'shadow-intensity': '0.18',
          'shadow-softness': '1',
        })}
      </div>

      {showControls && <div className="coaster-controls">
        {status === 'ready' ? <>
          <button type="button" className="icon-button" aria-label="Perkecil model" onClick={() => changeZoom(7)}><Minus size={17} /></button>
          <span>Geser untuk memutar</span>
          <button type="button" className="icon-button" aria-label="Perbesar model" onClick={() => changeZoom(-7)}><Plus size={17} /></button>
        </> : <span role="status">{status === 'loading' ? 'Memuat model 3D…' : 'Model 3D tidak dapat dimuat.'}</span>}
      </div>}
    </div>
  );
}
