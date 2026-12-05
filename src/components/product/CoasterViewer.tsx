'use client';

import type { ModelViewerElement } from '@google/model-viewer';
import ProductPhoto from './ProductPhoto';
import { assetPath } from '@/data/asset-path';
import { canPrefetch } from '@/data/photo-sources';
import type { Product } from '@/data/products';
import { createElement, useCallback, useEffect, useRef, useState } from 'react';

const initialDistance = 110;
const minimumDistance = 85;
const farthestDistance = 145;
const prefetched = new Set<string>();
const retryAttempts = new Map<string, number>();
let prefetchInFlight = false;

export function prefetchModel(src?: string | null) {
  if (!src || prefetched.has(src) || prefetchInFlight || !canPrefetch() || document.hidden) return;
  prefetched.add(src);
  prefetchInFlight = true;
  void fetch(src, { cache: 'force-cache', priority: 'low' }).then((response) => {
    if (!response.ok) throw new Error('Model prefetch failed');
    return response.arrayBuffer();
  }).catch(() => prefetched.delete(src)).finally(() => { prefetchInFlight = false; });
}

export default function CoasterViewer({ product, critical, staged, nextModel, onSettled }: {
  product: Product;
  critical?: boolean;
  staged: boolean;
  nextModel?: string | null;
  onSettled: (product: Product, ready: boolean) => void;
}) {
  const frontAngle = ({
    'keychain-acrylic': 87, 'keychain-rubber': 86, 'keychain-enamel': 87,
    patch: 84, 'patch-velcro': 84, 'label-rubber': 82,
    coaster: 36, magnet: 82, pin: 82,
  } as Record<string, number>)[product.id] ?? 84;
  const distance = useRef(initialDistance);
  const fittedRadius = useRef<number | null>(null);
  const zoom = useRef(1);
  const viewerRef = useRef<ModelViewerElement>(null);
  const [showPoster] = useState(!staged);
  const [retry, setRetry] = useState(0);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    if (staged || status !== 'ready') return;
    // Warm the next model after the first render. The previous button warms
    // its neighbor on pointer intent, without adding to initial transfer.
    const idlePrefetch = setTimeout(() => {
      if (viewerRef.current?.modelIsVisible) prefetchModel(nextModel);
    }, 6500);
    return () => clearTimeout(idlePrefetch);
  }, [staged, status, nextModel]);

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
  }, []);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointers = new Set<number>();
    let visible = false;
    let readyFrame = 0;
    let mounted = true;
    let loadComplete = false;
    let revealed = false;
    const updateRotation = () => viewer.toggleAttribute('auto-rotate', !motion.matches &&
      visible && !document.hidden && pointers.size === 0 && revealed);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateRotation();
    });
    const onVisibility = () => {
      if (document.hidden) pointers.clear();
      updateRotation();
    };
    const onPointerDown = (event: PointerEvent) => {
      viewer.autoRotateDelay = 500;
      pointers.add(event.pointerId);
      updateRotation();
    };
    const onPointerUp = (event: PointerEvent) => {
      if (!pointers.delete(event.pointerId)) return;
      updateRotation();
    };
    visibility.observe(viewer);
    document.addEventListener('visibilitychange', onVisibility);
    viewer.addEventListener('pointerdown', onPointerDown, true);
    window.addEventListener('pointerup', onPointerUp, true);
    window.addEventListener('pointercancel', onPointerUp, true);
    const fitModel = () => {
      const { clientWidth, clientHeight } = viewer;
      if (!viewer.loaded || clientWidth === 0 || clientHeight === 0) return false;
      const { x, y, z } = viewer.getDimensions();
      const { theta, phi } = viewer.getCameraOrbit();
      // A fixed yaw envelope fits every rotation without changing the camera during motion.
      const diameter = product.id === 'coaster' ? Math.max(x, z) : Math.hypot(x, z);
      const height = y * Math.abs(Math.sin(phi)) + diameter * Math.abs(Math.cos(phi));
      const depth = y * Math.abs(Math.cos(phi)) + diameter * Math.abs(Math.sin(phi));
      const tangent = Math.tan(viewer.getFieldOfView() * Math.PI / 360);
      const aspect = clientWidth / clientHeight;
      // Normalize dominant length against the smaller viewport dimension, not width alone.
      const fill = product.id === 'label-rubber' ? 0.72 :
        product.category === 'keychain' || product.id === 'coaster' ? 0.80 : 0.78;
      const radius = Math.max(height, diameter) / (2 * tangent * fill * Math.min(1, aspect)) + depth * 0.15;
      if (!Number.isFinite(radius) || radius <= 0) return false;
      fittedRadius.current = radius;
      zoom.current = 1;
      viewer.minCameraOrbit = `auto 10deg ${radius * 0.85}m`;
      viewer.maxCameraOrbit = `auto 87deg ${radius * 1.45}m`;
      viewer.cameraOrbit = `${theta}rad ${phi}rad ${radius}m`;
      viewer.jumpCameraToGoal();
      return true;
    };
    const fitAndReveal = () => {
      if (!loadComplete) return;
      cancelAnimationFrame(readyFrame);
      if (!fitModel() || revealed) return;
      // Camera properties are applied asynchronously by model-viewer.
      // Wait for the fitted orbit and a render opportunity before the swap.
      const confirmFit = () => {
        const radius = fittedRadius.current;
        if (!viewer.modelIsVisible || radius === null) return;
        if (Math.abs(viewer.getCameraOrbit().radius - radius) > radius * 0.001) {
          readyFrame = requestAnimationFrame(confirmFit);
          return;
        }
        readyFrame = requestAnimationFrame(() => {
          revealed = true;
          setStatus('ready');
          onSettled(product, true);
          updateRotation();
        });
      };
      readyFrame = requestAnimationFrame(confirmFit);
    };
    const onModelVisibility = () => {
      if (!revealed && viewer.modelIsVisible) fitAndReveal();
    };
    const onReady = () => {
      loadComplete = true;
      fitAndReveal();
    };
    const resize = new ResizeObserver(fitAndReveal);
    resize.observe(viewer);
    const onError = () => {
      loadComplete = false;
      revealed = false;
      updateRotation();
      cancelAnimationFrame(readyFrame);
      if (product.model) {
        retryAttempts.set(product.model, (retryAttempts.get(product.model) ?? 0) + 1);
      }
      setStatus('error');
      onSettled(product, false);
    };

    updateRotation();
    motion.addEventListener('change', updateRotation);
    viewer.addEventListener('load', onReady);
    viewer.addEventListener('error', onError);
    viewer.addEventListener('model-visibility', onModelVisibility);
    // Preserve page scrolling; zoom is intentional with Ctrl/Meta + wheel or a pinch.
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) return;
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
      if (event.touches.length !== 2 || !pinch) return;
      event.preventDefault();
      const next = gap(event);
      changeZoom((pinch - next) * 0.15);
      pinch = next;
    };
    viewer.addEventListener('wheel', onWheel, { passive: false });
    viewer.addEventListener('touchstart', onTouchStart, { passive: true });
    viewer.addEventListener('touchmove', onTouchMove, { passive: false });

    let rendererFrame = requestAnimationFrame(() => {
      rendererFrame = requestAnimationFrame(() => {
        void import('@google/model-viewer').then(({ ModelViewerElement }) => {
          if (!mounted) return;
          ModelViewerElement.modelCacheSize = 3;
          ModelViewerElement.minimumRenderScale = window.matchMedia('(pointer: coarse)').matches ? 0.4 : 0.5;
          if (product.model?.includes('-meshopt-')) {
            ModelViewerElement.meshoptDecoderLocation = assetPath('/showcase-optimized/meshopt-decoder-v0.22.js');
          }
          if (!product.model) {
            onError();
            return;
          }
          // A failed parse is cached by model-viewer. A retry fragment selects
          // a fresh loader entry while preserving the underlying HTTP URL.
          const attempt = retryAttempts.get(product.model);
          viewer.setAttribute('src', attempt ? `${product.model}#retry-${attempt}` : product.model);
        }).catch(() => {
          if (mounted) onError();
        });
      });
    });

    return () => {
      mounted = false;
      cancelAnimationFrame(rendererFrame);
      cancelAnimationFrame(readyFrame);
      resize.disconnect();
      visibility.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      viewer.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('pointerup', onPointerUp, true);
      window.removeEventListener('pointercancel', onPointerUp, true);
      motion.removeEventListener('change', updateRotation);
      viewer.removeEventListener('load', onReady);
      viewer.removeEventListener('error', onError);
      viewer.removeEventListener('model-visibility', onModelVisibility);
      viewer.removeEventListener('wheel', onWheel);
      viewer.removeEventListener('touchstart', onTouchStart);
      viewer.removeEventListener('touchmove', onTouchMove);
    };
  }, [changeZoom, onSettled, product, retry]);

  return (
    <div className="coaster-showcase" data-state={status} data-staged={staged} aria-hidden={staged || undefined} inert={staged}>
      <div className="coaster-stage">
        {(showPoster || retry > 0 || (!staged && status === 'error')) && <span aria-hidden="true" className="coaster-poster">
          <ProductPhoto src={product.heroFallback ?? product.cutout} name={product.name} className="hero-poster-photo" critical={critical} eager decorative />
        </span>}
        {!staged && status === 'error' && (
          <div className="viewer-error mono">
            <span role="status">Model 3D tidak dapat dimuat.</span>{' '}
            <button type="button" onClick={() => {
              setStatus('loading');
              setRetry((attempt) => attempt + 1);
            }}>
              Coba lagi
            </button>
          </div>
        )}

        {createElement('model-viewer', {
          key: retry,
          ref: viewerRef,
          alt: `Model 3D ${product.name}`,
          'aria-hidden': staged || status !== 'ready' ? 'true' : undefined,
          inert: staged || status !== 'ready',
          'camera-controls': '',
          'touch-action': 'pan-y',
          'disable-pan': '',
          'disable-zoom': '',
          'interaction-prompt': 'none',
          'auto-rotate-delay': '0',
          'rotation-per-second': '24deg',
          'camera-orbit': `0deg ${frontAngle}deg ${initialDistance}%`,
          'min-camera-orbit': `auto 10deg ${minimumDistance}%`,
          'max-camera-orbit': `auto 87deg ${farthestDistance}%`,
          'environment-image': 'neutral',
          exposure: '1.05',
          'shadow-intensity': '0.18',
          'shadow-softness': '1',
        })}
      </div>
    </div>
  );
}
