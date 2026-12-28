import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import AuroraBackdrop from '@/components/three/AuroraBackdrop';
import ParticleOrb from '@/components/three/ParticleOrb';

const damp = (cur, target, lambda, dt) => cur + (target - cur) * (1 - Math.exp(-lambda * dt));

function Particles({ count = 300 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.4 + Math.random() * 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.03;
      ref.current.rotation.x += delta * 0.008;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.026}
        color="#ffb26b"
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* Dollies the camera through the scene as you scroll + parallax to the cursor. */
function Rig({ pointer, progress, compact }) {
  const { camera } = useThree();
  useFrame((_, delta) => {
    const p = progress.current;
    // Pull back a touch on phones so the (centered) crystal stays fully framed.
    const targetZ = (compact ? 6.6 : 6) - Math.sin(p * Math.PI) * (compact ? 1 : 2.2);
    const px = pointer.current.x * 0.5;
    const py = pointer.current.y * 0.35;
    camera.position.z = damp(camera.position.z, targetZ, 3, delta);
    camera.position.x = damp(camera.position.x, px, 4, delta);
    camera.position.y = damp(camera.position.y, py, 4, delta);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function getQuality() {
  if (typeof window === 'undefined') return 'high';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const small = window.innerWidth < 768;
  const lowCores = (navigator.hardwareConcurrency || 8) <= 4;
  if (reduced || coarse || small || lowCores) return 'low';
  return 'high';
}

const QUALITY = {
  high: { particles: 280, orb: 12000, dpr: [1, 1.6], bloom: true, shader: true },
  low: { particles: 100, orb: 4200, dpr: [1, 1.2], bloom: true, shader: false },
};

const prefersReduced =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useIsCompact() {
  const [compact, setCompact] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 768
  );

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)');
    const update = () => setCompact(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return compact;
}

/* Desenha a cena `fps` vezes por segundo, em vez de a cada quadro da tela. */
function Ticker({ fps }) {
  const invalidate = useThree(state => state.invalidate);
  useEffect(() => {
    let raf = 0;
    let last = 0;
    const tick = now => {
      raf = requestAnimationFrame(tick);
      // A folga evita pular um quadro por arredondamento.
      if (now - last < 1000 / fps - 4) return;
      last = now;
      invalidate();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [fps, invalidate]);
  return null;
}

/*
 * The persistent canvas. `progress` is a ref (0..1) driven by the page scroll.
 * `light`: só a esfera, sem brilho nem névoa e a 30 quadros, para não pesar
 * enquanto o carrossel de demonstrações anda por cima.
 */
const CinematicScene = ({ progress, paused = false, light = false, glow }) => {
  const pointer = useRef({ x: 0, y: 0 });
  const wrapRef = useRef(null);
  const [visible, setVisible] = useState(true);
  const [tier] = useState(getQuality);
  const isCompact = useIsCompact();
  const q = QUALITY[tier];

  // <Canvas> releases the GPU context itself, after unmounting the scene. Doing
  // it here too would run first and break the cleanup of the scene's objects.

  useEffect(() => {
    const handlePointer = e => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', handlePointer);
    return () => window.removeEventListener('mousemove', handlePointer);
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.01,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="cine-canvas" aria-hidden="true" ref={wrapRef}>
      <Canvas
        dpr={q.dpr}
        frameloop={!visible || paused ? 'never' : light ? 'demand' : 'always'}
        camera={{ position: [0, 0, 6], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          // Preventing the default on context-loss lets the browser restore the
          // context instead of leaving a dead canvas behind.
          gl.domElement.addEventListener(
            'webglcontextlost',
            e => e.preventDefault(),
            false
          );
        }}
        fallback={null}
      >
        <Suspense fallback={null}>
          {light && <Ticker fps={30} />}
          <ambientLight intensity={0.4} />
          <pointLight position={[5, 5, 5]} intensity={45} color="#ff8a3d" />
          <pointLight position={[-5, -3, 2]} intensity={35} color="#ffb26b" />
          <pointLight position={[0, -4, -4]} intensity={28} color="#ffb26b" />

          {q.shader && !light && <AuroraBackdrop pointer={pointer} reduced={prefersReduced} glow={glow} />}
          <ParticleOrb progress={progress} compact={isCompact} count={q.orb} light={light} />
          <Particles count={q.particles} />
          <Rig pointer={pointer} progress={progress} compact={isCompact} />

          <Environment resolution={256}>
            <group>
              <Lightformer form="rect" intensity={3} position={[3, 3, 2]} scale={[4, 4, 1]} color="#ff8a3d" />
              <Lightformer form="rect" intensity={2.5} position={[-4, -2, 1]} scale={[4, 4, 1]} color="#ffb26b" />
              <Lightformer form="circle" intensity={2} position={[0, 4, -3]} scale={[3, 3, 1]} color="#ffd7b0" />
            </group>
          </Environment>

          {q.bloom && (
            <EffectComposer enabled={!light} disableNormalPass>
              <Bloom intensity={1.15} luminanceThreshold={0.12} luminanceSmoothing={0.85} mipmapBlur />
            </EffectComposer>
          )}
        </Suspense>
      </Canvas>

      <style>{`
        .cine-canvas {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
        }
        .cine-canvas canvas { touch-action: none; }
      `}</style>
    </div>
  );
};

export default CinematicScene;
