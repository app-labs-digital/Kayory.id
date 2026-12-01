'use client';

import {
  Canvas,
  ThreeEvent,
  useFrame,
  useLoader,
  useThree,
} from '@react-three/fiber';

import {
  Component,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import * as THREE from 'three';
import ProductPrototype from './ProductPrototype';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

import { GLTFLoader } from
  'three/examples/jsm/loaders/GLTFLoader.js';

import {
  type Product,
} from '@/data/products';

const CHARM_SCALE = 0.88;
const CHARM_SPACING = 2.13;
const RAIL_HEIGHT = 1.39;
const FOLLOW_RATE = 5;

function frameDistance(
  width: number,
  height: number,
  count: number,
) {
  const aspect =
    Math.max(width, 1) / Math.max(height, 1);

  const coverage = width < 768 ? 0.86 : 0.9;

  const collectionWidth =
    Math.max(count - 1, 0) * CHARM_SPACING +
    2.3 * CHARM_SCALE +
    0.35;

  const halfFov = Math.tan(
    (32 * Math.PI) / 360,
  );

  return Math.max(
    6.4,
    collectionWidth /
      (2 * halfFov * aspect * coverage),
    3.25 / (2 * halfFov),
  );
}

function charmShape(shape: Product['shape']) {
  const result = new THREE.Shape();

  if (shape === 'flower') {
    for (let index = 0; index <= 120; index++) {
      const angle =
        (index / 120) * Math.PI * 2;

      const radius =
        0.72 + 0.19 * Math.cos(6 * angle);

      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;

      if (index === 0) {
        result.moveTo(x, y);
      } else {
        result.lineTo(x, y);
      }
    }
  } else if (shape === 'star') {
    for (let index = 0; index < 10; index++) {
      const angle =
        (index * Math.PI) / 5 +
        Math.PI / 2;

      const radius =
        index % 2 ? 0.48 : 0.94;

      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;

      if (index === 0) {
        result.moveTo(x, y);
      } else {
        result.lineTo(x, y);
      }
    }
  } else if (shape === 'heart') {
    result.moveTo(0, -0.8);

    result.bezierCurveTo(
      -0.3, -0.53,
      -0.92, -0.12,
      -0.92, 0.35,
    );

    result.bezierCurveTo(
      -0.92, 0.95,
      -0.24, 1.02,
      0, 0.53,
    );

    result.bezierCurveTo(
      0.24, 1.02,
      0.92, 0.95,
      0.92, 0.35,
    );

    result.bezierCurveTo(
      0.92, -0.12,
      0.3, -0.53,
      0, -0.8,
    );
  } else {
    const width =
      shape === 'pill' ? 0.9 : 0.72;

    const height =
      shape === 'pill' ? 0.55 : 0.9;

    const radius =
      shape === 'pill' ? 0.45 : 0.16;

    result.moveTo(-width + radius, -height);
    result.lineTo(width - radius, -height);

    result.quadraticCurveTo(
      width,
      -height,
      width,
      -height + radius,
    );

    result.lineTo(width, height - radius);

    result.quadraticCurveTo(
      width,
      height,
      width - radius,
      height,
    );

    result.lineTo(-width + radius, height);

    result.quadraticCurveTo(
      -width,
      height,
      -width,
      height - radius,
    );

    result.lineTo(-width, -height + radius);

    result.quadraticCurveTo(
      -width,
      -height,
      -width + radius,
      -height,
    );
  }

  result.closePath();
  return result;
}

function Artwork({
  product,
}: {
  product: Product;
}) {
  const texture = useLoader(
    THREE.TextureLoader,
    product.artwork,
  );

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
  }, [texture]);

  return (
    <mesh position={[0, 0, 0.145]}>
      <planeGeometry args={[1.7, 1.7]} />

      <meshBasicMaterial
        map={texture}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        toneMapped={false}
      />
    </mesh>
  );
}

function ImportedModel({
  url,
}: {
  url: string;
}) {
  const gltf = useLoader(GLTFLoader, url);

  const scene = useMemo(() => {
    const clone = gltf.scene.clone(true);

    const bounds =
      new THREE.Box3().setFromObject(clone);

    const dimensions =
      bounds.getSize(new THREE.Vector3());

    const center =
      bounds.getCenter(new THREE.Vector3());

    clone.position.sub(center);

    const wrapper = new THREE.Group();
    wrapper.add(clone);

    wrapper.scale.setScalar(
      Math.min(2.65 /
        Math.max(
          dimensions.x,
          dimensions.y,
          dimensions.z,
          0.001,
        ), 1.85 / Math.max(dimensions.x, 0.001)),
    );

    return wrapper;
  }, [gltf.scene]);

  return <primitive object={scene} />;
}

function StudioEnvironment() {
  const { gl, scene, invalidate } = useThree();
  useEffect(() => {
    const generator = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = generator.fromScene(room, 0.04);
    const previous = scene.environment;
    // Three.js owns this external scene; install its environment for this effect.
    // eslint-disable-next-line react-hooks/immutability
    scene.environment = target.texture;
    room.dispose();
    generator.dispose();
    invalidate();
    return () => {
      scene.environment = previous;
      target.dispose();
    };
  }, [gl, scene, invalidate]);
  return null;
}

type CharmProps = {
  product: Product;
  index: number;
  visibleIndex: number;
  count: number;
  onSelect: (product: Product) => void;
  onHover: (product: Product | null) => void;
  reduced: boolean;
};

function Charm({
  product,
  index,
  visibleIndex,
  count,
  onSelect,
  onHover,
  reduced,
}: CharmProps) {
  const group = useRef<THREE.Group>(null);
  const hovered = useRef(false);
  const elapsed = useRef(0);

  const { invalidate } = useThree();

  const holeHeight =
    product.shape === 'pill'
      ? 0.43
      : product.shape === 'flower'
        ? 0.42
        : product.shape === 'heart'
          ? 0.38
          : 0.71;

  const links =
    product.shape === 'pill' ||
    product.shape === 'flower' ||
    product.shape === 'heart'
      ? 6
      : 4;

  const geometry = useMemo(
    () =>
      new THREE.ExtrudeGeometry(
        charmShape(product.shape),
        {
          depth: 0.1,
          bevelEnabled: true,
          bevelSegments: 3,
          steps: 1,
          bevelSize: 0.045,
          bevelThickness: 0.035,
          curveSegments: 32,
        },
      ),
    [product.shape],
  );

  const targetScale = useMemo(
    () => new THREE.Vector3(),
    [],
  );

  const [initialTransform] = useState(() => ({
    scale:
      visibleIndex >= 0
        ? CHARM_SCALE
        : 0.001,

    position: [
      visibleIndex >= 0
        ? (
            visibleIndex -
            (count - 1) / 2
          ) * CHARM_SPACING
        : 0,

      RAIL_HEIGHT * (1 - CHARM_SCALE),
      0,
    ] as [number, number, number],

    rotation: [
      0,
      index % 2 ? -0.14 : 0.14,
      0,
    ] as [number, number, number],
  }));

  useEffect(
    () => () => geometry.dispose(),
    [geometry],
  );

  useEffect(() => {
    invalidate();
  }, [visibleIndex, count, invalidate]);

  useEffect(() => {
    if (
      visibleIndex < 0 &&
      hovered.current
    ) {
      hovered.current = false;
      onHover(null);
      document.body.style.cursor = '';
    }
  }, [visibleIndex, onHover]);

  useFrame((_, dt) => {
    if (!group.current) return;

    const object = group.current;
    const shown = visibleIndex >= 0;
    const delta = Math.min(dt, 0.05);

    elapsed.current += delta;

    const speed = reduced
      ? 1
      : 1 - Math.exp(-delta * FOLLOW_RATE);

    const x = shown
      ? (
          visibleIndex -
          (count - 1) / 2
        ) * CHARM_SPACING
      : 0;

    const active =
      shown && hovered.current;

    const scale =
      shown ? CHARM_SCALE : 0.001;

    object.position.x =
      THREE.MathUtils.lerp(
        object.position.x,
        x,
        speed,
      );

    object.position.z =
      THREE.MathUtils.lerp(
        object.position.z,
        active
          ? 0.28
          : -0.08 *
            Math.abs(
              visibleIndex -
              (count - 1) / 2,
            ),
        speed,
      );

    object.position.y =
      THREE.MathUtils.lerp(
        object.position.y,
        RAIL_HEIGHT * (1 - CHARM_SCALE) +
          (active ? 0.06 : 0),
        speed,
      );

    object.scale.lerp(
      targetScale.set(
        scale,
        scale,
        scale,
      ),
      speed,
    );

    object.rotation.y =
      THREE.MathUtils.lerp(
        object.rotation.y,
        active
          ? -0.08
          : index % 2
            ? -0.14
            : 0.14,
        speed,
      );

    object.rotation.z =
      THREE.MathUtils.lerp(
        object.rotation.z,
        reduced
          ? 0
          : Math.sin(
              elapsed.current * 0.55 +
              index * 1.3,
            ) * 0.018,
        speed,
      );
  });

  const hover = (
    event: ThreeEvent<PointerEvent>,
  ) => {
    if (visibleIndex < 0) return;

    event.stopPropagation();
    hovered.current = true;
    onHover(product);
    document.body.style.cursor = 'pointer';
    invalidate();
  };

  const leave = () => {
    hovered.current = false;
    onHover(null);
    document.body.style.cursor = '';
    invalidate();
  };

  return (
    <group
      ref={group}
      scale={initialTransform.scale}
      position={initialTransform.position}
      rotation={initialTransform.rotation}
      onPointerOver={hover}
      onPointerOut={leave}
      onClick={(event) => {
        event.stopPropagation();

        if (visibleIndex >= 0) {
          leave();
          onSelect(product);
        }
      }}
    >
      {product.model ? (
        <SceneBoundary key={product.model} fallback={<ProductPrototype product={product} />}>
          <Suspense fallback={<ProductPrototype product={product} />}>
            <group scale={product.modelScale ?? 1} rotation={product.modelRotation ?? [0, 0, 0]}>
              <ImportedModel url={product.model} />
            </group>
          </Suspense>
        </SceneBoundary>
      ) : product.category !== 'keychain' ? (
        <ProductPrototype product={product} />
      ) : (
        <>
          <mesh
            position={[0, 1.12, 0]}
            rotation={[0, 0.18, 0]}
          >
            <torusGeometry
              args={[0.25, 0.027, 12, 48]}
            />

            <meshStandardMaterial
              color="#dfe6e9"
              metalness={0.95}
              roughness={0.18}
            />
          </mesh>

          {Array.from(
            { length: links },
            (_, linkIndex) => (
              <mesh
                key={linkIndex}
                position={[
                  0,
                  0.84 - linkIndex * 0.14,
                  0,
                ]}
                rotation={[
                  0,
                  linkIndex % 2
                    ? Math.PI / 2
                    : 0,
                  0,
                ]}
                scale={[0.72, 1, 1]}
              >
                <torusGeometry
                  args={[0.09, 0.023, 8, 20]}
                />

                <meshStandardMaterial
                  color="#dadfe2"
                  metalness={1}
                  roughness={0.22}
                />
              </mesh>
            ),
          )}

          <group position={[0, -0.32, 0]}>
            <mesh
              geometry={geometry}
              castShadow
              receiveShadow
            >
              <meshPhysicalMaterial
                color={product.accent}
                metalness={0.12}
                roughness={0.16}
                clearcoat={1}
                clearcoatRoughness={0.08}
              />
            </mesh>

            <Artwork product={product} />

            <mesh
              position={[0, holeHeight, 0.17]}
            >
              <torusGeometry
                args={[0.055, 0.018, 8, 24]}
              />

              <meshStandardMaterial
                color="#e5f2f4"
                metalness={1}
                roughness={0.2}
              />
            </mesh>
          </group>
        </>
      )}
    </group>
  );
}

function FirstCompleteFrame({
  onReady,
  onError,
}: {
  onReady: () => void;
  onError: () => void;
}) {
  const {
    gl,
    scene,
    camera,
    invalidate,
  } = useThree();

  const compiled = useRef(false);
  const readyFrame = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    gl.compileAsync(scene, camera)
      .then(() => {
        if (!cancelled) {
          compiled.current = true;
          invalidate();
        }
      })
      .catch(() => {
        if (!cancelled) onError();
      });

    return () => {
      cancelled = true;

      if (readyFrame.current !== null) {
        cancelAnimationFrame(
          readyFrame.current,
        );
      }
    };
  }, [
    gl,
    scene,
    camera,
    invalidate,
    onError,
  ]);

  useFrame(() => {
    if (
      !compiled.current ||
      readyFrame.current !== null
    ) {
      return;
    }

    readyFrame.current =
      requestAnimationFrame(onReady);
  });

  return null;
}

type RoomProps = {
  product: Product;
  onSelect: (product: Product) => void;
  onHover: (product: Product | null) => void;
  reduced: boolean;
};

function Room({
  product,
  onSelect,
  onHover,
  reduced,
}: RoomProps) {
  const {
    camera,
    size,
    invalidate,
  } = useThree();

  const filtered = [product];

  const distance = frameDistance(
    size.width,
    size.height,
    filtered.length,
  );

  const initialFrame = useRef(true);

  useLayoutEffect(() => {
    if (!initialFrame.current) {
      invalidate();
      return;
    }
    initialFrame.current = false;
    camera.position.set(
      0,
      0.6,
      frameDistance(
        size.width,
        size.height,
        filtered.length,
      ),
    );

    camera.lookAt(0, 0.15, 0);
    invalidate();

  }, [
    camera,
    size.width,
    size.height,
    filtered.length,
    invalidate,
  ]);

  useEffect(() => {
    invalidate();
  }, [product.id, invalidate]);

  useFrame(
    ({ camera: currentCamera, pointer }, dt) => {
      const speed = reduced
        ? 1
        : 1 -
          Math.exp(
            -Math.min(dt, 0.05) * FOLLOW_RATE,
          );

      const mobile = size.width < 768;

      currentCamera.position.x =
        THREE.MathUtils.lerp(
          currentCamera.position.x,
          reduced || mobile
            ? 0
            : pointer.x * 0.12,
          speed,
        );

      currentCamera.position.y =
        THREE.MathUtils.lerp(
          currentCamera.position.y,
          0.6 +
            (
              reduced || mobile
                ? 0
                : pointer.y * 0.045
            ),
          speed,
        );

      currentCamera.position.z =
        THREE.MathUtils.lerp(
          currentCamera.position.z,
          distance,
          speed,
        );

      currentCamera.lookAt(0, 0.15, 0);
    },
  );

  return (
    <>
      <ambientLight intensity={1.15} />

      <hemisphereLight
        color="#e7f5ff"
        groundColor="#172329"
        intensity={2.3}
      />

      <directionalLight
        position={[1, 6, 6]}
        intensity={4}
        color="#ffffff"
      />

      <pointLight
        position={[-6, 1, 3]}
        intensity={42}
        color="#39c4d4"
        decay={2}
      />

      <pointLight
        position={[5, 3, 4]}
        intensity={35}
        color="#fff0db"
        decay={2}
      />

      {filtered.map((product, index) => (
        <Charm
          key={product.id}
          product={product}
          index={index}
          visibleIndex={filtered.indexOf(product)}
          count={filtered.length}
          onSelect={onSelect}
          onHover={onHover}
          reduced={reduced}
        />
      ))}

      <mesh
        position={[0, -1.62, -0.1]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[60, 60]} />

        <meshStandardMaterial
          color="#202425"
          roughness={0.68}
          metalness={0.18}
          transparent
          opacity={0.7}
        />
      </mesh>

      <mesh position={[0, 0, -2.3]}>
        <planeGeometry args={[60, 30]} />

        <meshStandardMaterial
          color="#202425"
          roughness={0.95}
        />
      </mesh>
    </>
  );
}

class SceneBoundary extends Component<
  {
    children: React.ReactNode;
    onError?: () => void;
    fallback?: React.ReactNode;
  },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    return this.state.failed
      ? this.props.fallback ?? null
      : this.props.children;
  }
}

type ProductSceneProps = {
  product: Product;
  onSelect: (product: Product) => void;
  onHover: (product: Product | null) => void;
  onReady: () => void;
  onError: () => void;
};

export default function ProductScene({
  product,
  onSelect,
  onHover,
  onReady,
  onError,
}: ProductSceneProps) {
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [failed, setFailed] = useState(false);

  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const query = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );

    const update = () =>
      setReduced(query.matches);

    update();
    query.addEventListener('change', update);

    const observer =
      new IntersectionObserver(
        ([entry]) =>
          setVisible(entry.isIntersecting),
      );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
      query.removeEventListener(
        'change',
        update,
      );

      document.body.style.cursor = '';
    };
  }, []);

  const error = useCallback(() => {
    setFailed(true);
    onError();
  }, [onError]);

  if (failed) return null;

  return (
    <div
      ref={ref}
      className="world-canvas"
      aria-hidden="true"
    >
      <SceneBoundary onError={error}>
        <Canvas
          camera={{
            position: [0, 0.6, 8.4],
            fov: 32,
          }}
          dpr={[1, 1.5]}
          frameloop={
            visible
              ? reduced
                ? 'demand'
                : 'always'
              : 'never'
          }
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'low-power',
          }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x050505, 0);

            gl.domElement.addEventListener(
              'webglcontextlost',
              error,
              { once: true },
            );
          }}
          fallback={null}
        >
          <Suspense fallback={null}>
            <StudioEnvironment />
            <Room
              product={product}
              onSelect={onSelect}
              onHover={onHover}
              reduced={reduced}
            />

            <FirstCompleteFrame
              onReady={onReady}
              onError={error}
            />
          </Suspense>
        </Canvas>
      </SceneBoundary>
    </div>
  );
}
