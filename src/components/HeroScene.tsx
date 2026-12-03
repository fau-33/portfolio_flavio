import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface PointerTarget {
  x: number;
  y: number;
}

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Gracefully fall back to architectural wireframe stage
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StageFallback() {
  return (
    <div className="my-auto flex flex-col items-center justify-center py-10">
      <div className="relative flex h-44 w-44 items-center justify-center sm:h-56 sm:w-56">
        <div className="absolute inset-0 rounded-full border border-white/[0.09]" />
        <div className="absolute inset-5 rounded-full border border-dashed border-white/[0.12]" />
        <div className="absolute h-px w-full bg-white/[0.08]" />
        <div className="absolute h-full w-px bg-white/[0.08]" />
        <div className="h-2.5 w-2.5 border border-[#E8A317] bg-[#0B0C0E]" />
      </div>
    </div>
  );
}

interface SculptureProps {
  isMobile: boolean;
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<PointerTarget>;
}

function ArchitecturalSculpture({ isMobile, reducedMotion, pointerRef }: SculptureProps) {
  const rootGroup = useRef<THREE.Group>(null);
  const coreMesh = useRef<THREE.Mesh>(null);
  const outerShell = useRef<THREE.Mesh>(null);
  const ringPrimary = useRef<THREE.Mesh>(null);
  const ringSecondary = useRef<THREE.Mesh>(null);
  const cageLines = useRef<THREE.LineSegments>(null);

  const cageGeometry = useMemo(() => {
    const base = new THREE.IcosahedronGeometry(1.48, isMobile ? 0 : 1);
    const edges = new THREE.EdgesGeometry(base);
    base.dispose();
    return edges;
  }, [isMobile]);

  useEffect(() => {
    return () => {
      cageGeometry.dispose();
    };
  }, [cageGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const lerpFactor = 1 - Math.exp(-3.6 * dt);

    if (rootGroup.current) {
      const targetRotY = reducedMotion ? 0.35 : pointerRef.current.x * 0.42 + t * 0.12;
      const targetRotX = reducedMotion ? 0.22 : -pointerRef.current.y * 0.32 + Math.sin(t * 0.45) * 0.08;
      rootGroup.current.rotation.y = THREE.MathUtils.lerp(
        rootGroup.current.rotation.y,
        targetRotY,
        lerpFactor
      );
      rootGroup.current.rotation.x = THREE.MathUtils.lerp(
        rootGroup.current.rotation.x,
        targetRotX,
        lerpFactor
      );
      rootGroup.current.position.y = reducedMotion ? 0 : Math.sin(t * 0.7) * 0.08;
    }

    if (!reducedMotion) {
      if (coreMesh.current) {
        coreMesh.current.rotation.y -= dt * 0.28;
        coreMesh.current.rotation.z += dt * 0.14;
      }
      if (outerShell.current) {
        outerShell.current.rotation.x += dt * 0.11;
      }
      if (ringPrimary.current) {
        ringPrimary.current.rotation.z += dt * 0.18;
      }
      if (ringSecondary.current) {
        ringSecondary.current.rotation.y -= dt * 0.22;
      }
      if (cageLines.current) {
        cageLines.current.rotation.y -= dt * 0.07;
      }
    }
  });

  const ringSegments = isMobile ? 64 : 112;

  return (
    <group ref={rootGroup} scale={isMobile ? 0.86 : 1}>
      {/* Inner dark anodized metal core */}
      <mesh ref={coreMesh}>
        <octahedronGeometry args={[0.68, 0]} />
        <meshStandardMaterial
          color="#171A21"
          metalness={0.95}
          roughness={0.22}
          envMapIntensity={1.4}
        />
      </mesh>

      {/* Precision machined amber equatorial collar */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.78, 0.018, 12, ringSegments]} />
        <meshStandardMaterial
          color="#E8A317"
          metalness={0.92}
          roughness={0.2}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Outer optical refractive prism (lightweight physical glass fallback on mobile) */}
      <mesh ref={outerShell} rotation={[0.4, 0.3, 0]}>
        <icosahedronGeometry args={[1.18, 0]} />
        {isMobile ? (
          <meshPhysicalMaterial
            color="#1C2029"
            metalness={0.25}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.1}
            transparent
            opacity={0.72}
            envMapIntensity={1.5}
          />
        ) : (
          <MeshTransmissionMaterial
            backside
            samples={4}
            resolution={256}
            thickness={1.15}
            ior={1.42}
            chromaticAberration={0.035}
            roughness={0.12}
            anisotropy={0.2}
            distortion={0.08}
            distortionScale={0.2}
            temporalDistortion={0.04}
            color="#DFE4EC"
            attenuationColor="#1C2028"
            attenuationDistance={1.8}
          />
        )}
      </mesh>

      {/* Wireframe geodesic calibration cage */}
      <lineSegments ref={cageLines} geometry={cageGeometry}>
        <lineBasicMaterial color="#F2F2F0" transparent opacity={0.14} />
      </lineSegments>

      {/* Fine orbital studio rings */}
      <mesh ref={ringPrimary} rotation={[Math.PI / 2.6, 0.35, 0]}>
        <torusGeometry args={[1.82, 0.008, 8, ringSegments]} />
        <meshStandardMaterial
          color="#C9CFD8"
          metalness={0.9}
          roughness={0.26}
          transparent
          opacity={0.65}
        />
      </mesh>

      <mesh ref={ringSecondary} rotation={[-Math.PI / 3.1, -0.5, 0.4]}>
        <torusGeometry args={[2.08, 0.006, 8, ringSegments]} />
        <meshStandardMaterial
          color="#E8A317"
          metalness={0.85}
          roughness={0.28}
          transparent
          opacity={0.5}
        />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<PointerTarget>({ x: 0, y: 0 });

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(() =>
    typeof document !== 'undefined' ? document.visibilityState === 'visible' : true
  );

  useEffect(() => {
    const mqMobile = window.matchMedia('(max-width: 767px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncMobile = () => setIsMobile(mqMobile.matches);
    const syncReduced = () => setReducedMotion(mqReduced.matches);
    const syncVisibility = () => setTabVisible(document.visibilityState === 'visible');

    syncMobile();
    syncReduced();

    mqMobile.addEventListener('change', syncMobile);
    mqReduced.addEventListener('change', syncReduced);
    document.addEventListener('visibilitychange', syncVisibility);

    return () => {
      mqMobile.removeEventListener('change', syncMobile);
      mqReduced.removeEventListener('change', syncReduced);
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isMobile || reducedMotion) {
      pointerRef.current = { x: 0, y: 0 };
      return;
    }

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [isMobile, reducedMotion]);

  const shouldAnimate = inView && tabVisible && !reducedMotion;

  return (
    <div
      ref={containerRef}
      className="relative flex min-h-[340px] w-full flex-col justify-between overflow-hidden border border-white/[0.09] bg-[#101216] p-5 sm:min-h-[420px] lg:min-h-[540px]"
      aria-label="Escultura 3D interativa de estúdio"
    >
      <div className="studio-grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      {/* Architectural registration marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 z-20 h-3 w-3 border-t border-l border-[#E8A317]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 z-20 h-3 w-3 border-t border-r border-white/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 z-20 h-3 w-3 border-b border-l border-white/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-3 z-20 h-3 w-3 border-r border-b border-[#E8A317]/60"
      />

      {/* Top telemetry bar */}
      <div className="pointer-events-none relative z-20 flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#8A8F98]">
        <span className="flex items-center gap-2">
          <span
            className={`h-1.5 w-1.5 ${shouldAnimate ? 'bg-[#E8A317]' : 'bg-white/30'}`}
            aria-hidden="true"
          />
          <span>OBJ.01 // OPTICAL CORE</span>
        </span>
        <span>{isMobile ? 'LITE' : 'PBR / IOR 1.42'}</span>
      </div>

      {/* 3D Canvas Layer — pointer-events-none so text/clicks/scroll are never blocked */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <SceneErrorBoundary fallback={<StageFallback />}>
          <Suspense fallback={<StageFallback />}>
            <Canvas
              dpr={isMobile ? [1, 1.25] : [1, 1.5]}
              frameloop={shouldAnimate ? 'always' : 'demand'}
              camera={{ position: [0, 0, 5.4], fov: 36 }}
              gl={{
                antialias: !isMobile,
                alpha: true,
                powerPreference: 'high-performance',
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.08,
              }}
              style={{ pointerEvents: 'none' }}
            >
              <ambientLight intensity={0.22} />
              <directionalLight position={[4, 5, 4]} intensity={1.1} color="#F2F2F0" />
              <directionalLight position={[-4, -2, -3]} intensity={0.45} color="#E8A317" />

              {/* Procedural studio lighting environment — zero external HDRI fetches */}
              <Environment resolution={256} frames={1}>
                <Lightformer
                  form="rect"
                  intensity={2.4}
                  position={[0, 5, 2]}
                  rotation={[Math.PI / 2, 0, 0]}
                  scale={[8, 3, 1]}
                  color="#F5F7FA"
                />
                <Lightformer
                  form="rect"
                  intensity={1.6}
                  position={[-5, 1, 2]}
                  rotation={[0, Math.PI / 2, 0]}
                  scale={[6, 2, 1]}
                  color="#B8C4D8"
                />
                <Lightformer
                  form="ring"
                  intensity={1.9}
                  position={[4, -2, -2]}
                  rotation={[0, -Math.PI / 2, 0]}
                  scale={3.5}
                  color="#E8A317"
                />
                <Lightformer
                  form="rect"
                  intensity={0.9}
                  position={[0, -5, 0]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={[8, 8, 1]}
                  color="#1E222A"
                />
              </Environment>

              <ArchitecturalSculpture
                isMobile={isMobile}
                reducedMotion={reducedMotion}
                pointerRef={pointerRef}
              />
            </Canvas>
          </Suspense>
        </SceneErrorBoundary>
      </div>

      {/* Bottom telemetry bar */}
      <div className="pointer-events-none relative z-20 flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-[#8A8F98]">
        <span>DPR {isMobile ? '[1–1.25]' : '[1–1.5]'}</span>
        <span>{shouldAnimate ? 'ACTIVE' : 'PAUSED'}</span>
      </div>
    </div>
  );
}
