"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMotionValueEvent, useScroll } from "framer-motion";
import * as THREE from "three";

/* ── Dot-matrix globe ─────────────────────────────────── */
function Globe({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  const groupRef = useRef<THREE.Group>(null!);
  const pointsRef = useRef<THREE.Points>(null!);

  // Generate globe dots via fibonacci sphere
  const { positions, colors } = useMemo(() => {
    const count = 2000;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const radius = 1.6;

    const kgotla = new THREE.Color("#0B6E4F");
    const sunrise = new THREE.Color("#F4631E");
    const blue = new THREE.Color("#2196F3");
    const base = new THREE.Color("#88c8a8");

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2; // -1 to 1
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;

      const px = Math.cos(theta) * radiusAtY * radius;
      const py = y * radius;
      const pz = Math.sin(theta) * radiusAtY * radius;

      pos[i * 3] = px;
      pos[i * 3 + 1] = py;
      pos[i * 3 + 2] = pz;

      // Colour based on latitude — Africa-ish band gets brand colours
      const lat = Math.asin(y) * (180 / Math.PI);
      const lon = ((Math.atan2(pz, px) * 180) / Math.PI + 360) % 360;

      let c: THREE.Color;
      // Rough Africa region: lat -35 to 37, lon ~340-50 (wrapping)
      const inAfrica =
        lat > -35 && lat < 37 && (lon > 340 || lon < 50);

      if (inAfrica) {
        c = Math.random() > 0.5 ? kgotla.clone() : sunrise.clone();
      } else {
        const t = Math.random();
        c = t > 0.7 ? blue.clone() : base.clone();
      }

      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, []);

  useFrame((_, delta) => {
    const scroll = scrollRef.current;
    // Slow auto-rotate + scroll boost
    groupRef.current.rotation.y += delta * 0.08 + scroll * 0.002;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      scroll * 0.4,
      0.05
    );
  });

  return (
    <group ref={groupRef} rotation={[0.3, -0.5, 0.1]}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.025}
          vertexColors
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>

      {/* Wire rings */}
      <mesh>
        <torusGeometry args={[1.85, 0.005, 16, 100]} />
        <meshBasicMaterial color="#0B6E4F" transparent opacity={0.15} />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[2.0, 0.004, 16, 100]} />
        <meshBasicMaterial color="#F4631E" transparent opacity={0.1} />
      </mesh>
      <mesh rotation={[Math.PI / 6, -0.3, 0.8]}>
        <torusGeometry args={[2.15, 0.004, 16, 100]} />
        <meshBasicMaterial color="#7C4DFF" transparent opacity={0.08} />
      </mesh>
    </group>
  );
}

/* ── Floating particles (ambient atmosphere) ──────────── */
function Particles() {
  const ref = useRef<THREE.Points>(null!);

  const positions = useMemo(() => {
    const count = 300;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return pos;
  }, []);

  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.01;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.015}
        color="#ffffff"
        transparent
        opacity={0.25}
        sizeAttenuation
      />
    </points>
  );
}

/* ── Mouse-reactive camera rig ────────────────────────── */
function Rig() {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });

  useFrame(({ pointer }) => {
    mouse.current.x = THREE.MathUtils.lerp(
      mouse.current.x,
      pointer.x * 0.4,
      0.04
    );
    mouse.current.y = THREE.MathUtils.lerp(
      mouse.current.y,
      pointer.y * 0.2,
      0.04
    );
    camera.position.x = mouse.current.x;
    camera.position.y = mouse.current.y;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

/* ── Main scene ───────────────────────────────────────── */
function Scene({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[4, 3, 5]} intensity={0.4} color="#0B6E4F" />
      <pointLight position={[-4, -2, 3]} intensity={0.3} color="#F4631E" />

      <Globe scrollRef={scrollRef} />
      <Particles />
      <Rig />
    </>
  );
}

/* ── Exported canvas wrapper ──────────────────────────── */
export default function HeroScene() {
  const scrollRef = useRef(0);
  const { scrollYProgress } = useScroll();

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    scrollRef.current = v;
  });

  return (
    <Canvas
      camera={{ position: [0, 0, 4.5], fov: 45 }}
      className="!absolute inset-0"
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <Scene scrollRef={scrollRef} />
    </Canvas>
  );
}
