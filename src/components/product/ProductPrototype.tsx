'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import type { Product } from '@/data/products';

// Temporary physical samples, replaced by the owner's model when provided.
export default function ProductPrototype({ product }: { product: Product }) {
  const patch = product.category === 'patch';
  const label = product.category === 'label';
  const pin = product.category === 'pin';
  const round = pin || product.category === 'coaster' || product.category === 'magnet';
  const width = label ? 1.85 : 1.6;
  const height = label ? 0.65 : 1.65;
  const depth = patch ? 0.09 : pin ? 0.065 : 0.14;

  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    if (round) {
      shape.absarc(0, 0, 0.84, 0, Math.PI * 2, false);
    } else {
      const x = width / 2, y = height / 2, r = 0.14;
      shape.moveTo(-x + r, -y);
      shape.lineTo(x - r, -y);
      shape.quadraticCurveTo(x, -y, x, -y + r);
      shape.lineTo(x, y - r);
      shape.quadraticCurveTo(x, y, x - r, y);
      shape.lineTo(-x + r, y);
      shape.quadraticCurveTo(-x, y, -x, y - r);
      shape.lineTo(-x, -y + r);
      shape.quadraticCurveTo(-x, -y, -x + r, -y);
    }
    return new THREE.ExtrudeGeometry(shape, {
      depth, bevelEnabled: true, bevelSize: 0.025,
      bevelThickness: 0.025, bevelSegments: 3, steps: 1, curveSegments: 48,
    });
  }, [round, width, height, depth]);

  const grain = useMemo(() => {
    const data = new Uint8Array(64 * 64 * 4);
    for (let y = 0; y < 64; y++) {
      for (let x = 0; x < 64; x++) {
        const i = (y * 64 + x) * 4;
        const value = 145 + ((x * 17 + y * 31) % 50) + (y % 3 === 0 ? 40 : 0);
        data[i] = data[i + 1] = data[i + 2] = value;
        data[i + 3] = 255;
      }
    }
    const texture = new THREE.DataTexture(data, 64, 64);
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(5, 5);
    texture.needsUpdate = true;
    return texture;
  }, []);

  useEffect(() => () => { geometry.dispose(); }, [geometry]);
  useEffect(() => () => { grain.dispose(); }, [grain]);

  const front = depth + 0.035;
  return (
    <group rotation={[0.06, -0.22, -0.03]}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={product.accent}
          roughness={patch ? 0.92 : label ? 0.78 : pin ? 0.24 : 0.55}
          metalness={pin ? 0.65 : 0.02}
          clearcoat={pin ? 0.6 : 0.05}
          bumpMap={patch || label ? grain : undefined}
          bumpScale={patch ? 0.025 : 0.008}
        />
      </mesh>
      {/* Raised, three-dimensional emblem, rather than a picture of a product. */}
      <group position={[0, 0, front]} scale={label ? 0.65 : 1}>
        {[
          [-0.22, 0, 0, 0.1, 0.55],
          [-0.02, 0.12, -0.75, 0.1, 0.35],
          [0.02, -0.13, 0.7, 0.1, 0.38],
          [0.3, -0.22, 0, 0.1, 0.1],
        ].map(([x, y, angle, w, h], i) => (
          <mesh key={i} position={[x, y, 0]} rotation={[0, 0, angle]}>
            <boxGeometry args={[w, h, 0.035]} />
            <meshStandardMaterial color={pin ? '#e5dac1' : '#dbe6e2'} roughness={pin ? 0.25 : 0.65} metalness={pin ? 0.8 : 0} />
          </mesh>
        ))}
      </group>
      {patch && Array.from({ length: 48 }, (_, i) => {
        const side = Math.floor(i / 12), t = (i % 12) / 11;
        const x = side === 0 || side === 2 ? (t - 0.5) * 1.3 : (side === 1 ? 0.7 : -0.7);
        const y = side === 1 || side === 3 ? (t - 0.5) * 1.35 : (side === 0 ? 0.72 : -0.72);
        return <mesh key={i} position={[x, y, front]} rotation={[0, 0, side % 2 ? Math.PI / 2 : 0]}>
          <capsuleGeometry args={[0.008, 0.035, 2, 4]} />
          <meshStandardMaterial color="#9eafa4" roughness={1} />
        </mesh>;
      })}
      {pin && <mesh position={[0, 0, -0.12]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.24, 12]} />
        <meshStandardMaterial color="#adb3b5" metalness={0.85} roughness={0.25} />
      </mesh>}
      {product.category === 'magnet' && <mesh position={[0, 0, -0.06]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.58, 0.58, 0.08, 48]} />
        <meshStandardMaterial color="#303332" roughness={0.85} />
      </mesh>}
    </group>
  );
}
