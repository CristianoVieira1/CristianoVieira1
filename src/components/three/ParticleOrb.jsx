import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { reelFlow } from '@/components/three/reelFlow';

const damp = (cur, target, lambda, dt) => cur + (target - cur) * (1 - Math.exp(-lambda * dt));

const ACCENT = new THREE.Color('#ff8a3d');
const WARM = new THREE.Color('#ffb26b');

// Same volume as Nowak's cloud: a dense core with a soft outer shell,
// scaled down so it sits where the glass sphere used to be.
function createCloud(count) {
  const positions = new Float32Array(count * 3);
  const randoms = new Float32Array(count);

  for (let index = 0; index < count; index += 1) {
    const radius = 0.08 + Math.pow(Math.random(), 0.42) * 1.72;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const offset = index * 3;
    positions[offset] = radius * Math.sin(phi) * Math.cos(theta);
    positions[offset + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[offset + 2] = radius * Math.cos(phi);
    randoms[index] = Math.random();
  }

  return { positions, randoms };
}

const vertexShader = /* glsl */ `
  attribute float aRandom;
  varying float vRandom;
  varying vec3 vLocalPosition;
  uniform float uTime;
  uniform float uLight; // 1 = atrás do carrossel, sem o brilho da cena
  uniform float uSpeed; // velocidade do carrossel, de 0 a 1

  void main() {
    vRandom = aRandom;
    float t = uTime;

    vec3 drift = vec3(
      sin(t * 0.25 + position.x * 0.9),
      sin(t * 0.22 + position.y * 0.8),
      sin(t * 0.18 + position.z * 1.0)
    ) * 0.055;

    drift += vec3(
      sin(t * 0.55 + position.y * 1.6),
      sin(t * 0.50 + position.z * 1.4),
      sin(t * 0.45 + position.x * 1.7)
    ) * 0.022;

    vec3 finalPos = position + drift * (0.35 + aRandom);
    // Quando os cartões correm, a esfera se abre e volta.
    finalPos *= 1.0 + uSpeed * (0.12 + 0.4 * aRandom);
    vLocalPosition = finalPos;

    vec4 mv = modelViewMatrix * vec4(finalPos, 1.0);
    float size = mix(1.8, 7.2, pow(aRandom, 1.5));
    gl_PointSize = clamp(size * (5.4 / max(-mv.z, 0.001)), 1.0, 14.0) * (1.0 + 0.35 * uLight);
    gl_Position = projectionMatrix * mv;
  }
`;

const fragmentShader = /* glsl */ `
  varying float vRandom;
  varying vec3 vLocalPosition;
  uniform float uTime;
  uniform vec3 uColor;
  uniform vec3 uWarm;
  uniform float uLight;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float soft = smoothstep(0.46, 0.0, d);
    float core = 1.0 - smoothstep(0.0, 0.15, d);

    float subset = fract(vRandom * 73.137);
    float flicker = 0.62 + 0.38 * sin(uTime * mix(3.4, 6.2, subset) + vRandom * 32.0);
    float twinkle = pow(max(sin(uTime * 16.0 + vRandom * 190.0) * 0.5 + 0.5, 0.0), 20.0);
    float sparkle = mix(1.0, 1.0 + twinkle * 2.4, step(0.9, vRandom));

    float phase = fract(
      0.35 + vLocalPosition.x * 0.42 + vLocalPosition.y * 0.55 + vLocalPosition.z * 0.3 - uTime * 0.02
    );
    vec3 tint = mix(uWarm, uColor, smoothstep(0.15, 0.85, phase));
    vec3 color = mix(tint, vec3(1.0, 0.95, 0.88), core * 0.82);
    color *= mix(0.72, 1.18, flicker) * sparkle;

    // Sem o brilho da cena a cor fica crua: aproxima do tom claro do resto do site.
    color = mix(color, vec3(1.0, 0.8, 0.58) * max(color.r, 0.6), 0.45 * uLight);

    float alpha = soft * mix(0.28, 0.9, vRandom) * min(sparkle, 1.6) * (1.0 - 0.15 * uLight);
    gl_FragColor = vec4(color, alpha);
  }
`;

const ParticleOrb = ({ progress, compact, count, light = false }) => {
  const ref = useRef();
  const material = useRef();
  const reel = useRef({ offset: 0, speed: 0 });
  const { positions, randoms } = useMemo(() => createCloud(count), [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    const p = progress.current;

    const { box, offset } = reelFlow;
    const moved = offset - reel.current.offset;
    reel.current.offset = offset;
    // Atrás do carrossel, a esfera gira com os cartões, no mesmo sentido.
    ref.current.rotation.y += box ? -moved * 4 : delta * 0.12;
    const speed =
      box && delta > 0 ? Math.min(1, Math.max(0, Math.abs(moved / delta) - 0.05) * 1.4) : 0;
    reel.current.speed = damp(
      reel.current.speed,
      speed,
      speed > reel.current.speed ? 9 : 2.5,
      delta
    );
    ref.current.rotation.x = Math.sin(p * Math.PI * 2) * 0.35 + state.clock.elapsedTime * 0.03;
    ref.current.rotation.z = p * Math.PI * 0.6;

    let targetX = Math.sin(p * Math.PI * 2) * (compact ? 0.55 : 2.2);
    let targetY = (compact ? 0.85 : 0) + Math.cos(p * Math.PI) * (compact ? 0.25 : 0.45);
    // Mobile framing needs a substantial reduction: the particle cloud extends
    // well beyond its nominal radius due to perspective and bloom.
    let targetScale = (compact ? 0.48 : 1) + Math.sin(p * Math.PI) * (compact ? 0.06 : 0.22);
    if (box) {
      const rect = box.getBoundingClientRect();
      const middle = 1 - ((rect.top + rect.height / 2) / window.innerHeight) * 2;
      const halfHeight = Math.tan(THREE.MathUtils.degToRad(19)) * state.camera.position.z;
      targetScale = compact ? 0.66 : 0.82;
      // À direita, com cerca de um quarto da esfera passando da borda da tela.
      targetX = halfHeight * state.viewport.aspect - targetScale * 1.8 * 0.5;
      targetY = middle * halfHeight;
    }
    ref.current.position.x = damp(ref.current.position.x, targetX, 4, delta);
    ref.current.position.y = damp(ref.current.position.y, targetY, 4, delta);
    const scale = damp(ref.current.scale.x, targetScale, 4, delta);
    ref.current.scale.setScalar(scale);

    if (!material.current) return;
    const { uniforms } = material.current;
    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uSpeed.value = reel.current.speed;
    uniforms.uLight.value = damp(uniforms.uLight.value, light ? 1 : 0, 5, delta);
  });

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aRandom" args={[randoms, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          uTime: { value: 0 },
          uLight: { value: 0 },
          uSpeed: { value: 0 },
          uColor: { value: ACCENT },
          uWarm: { value: WARM },
        }}
      />
    </points>
  );
};

export default ParticleOrb;
