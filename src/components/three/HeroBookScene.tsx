"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import {
  AdditiveBlending,
  BufferAttribute,
  CanvasTexture,
  Points,
  Group,
  MeshStandardMaterial,
  PointLight,
  RepeatWrapping,
  SRGBColorSpace,
  TextureLoader,
  type Texture,
} from "three";
import { heroBook, pointer } from "@/lib/animations/heroBook";
import type { BookAssets } from "@/data/books";
import styles from "./HeroBookScene.module.css";

type Props = {
  assets: BookAssets;
  /** Called once the textures are on the GPU and the first frame is drawn. */
  onReady?: () => void;
};

/** Paper striations for the page block (generated, not artwork). */
function pageTexture(vertical: boolean) {
  const c = document.createElement("canvas");
  c.width = vertical ? 64 : 256;
  c.height = vertical ? 256 : 64;
  const g = c.getContext("2d")!;
  g.fillStyle = "#e9dfca";
  g.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < (vertical ? c.width : c.height); i += 2) {
    g.fillStyle = `rgba(110, 90, 60, ${0.05 + Math.random() * 0.08})`;
    if (vertical) g.fillRect(i, 0, 1, c.height);
    else g.fillRect(0, i, c.width, 1);
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  return t;
}

function Book({ assets, onReady }: Props) {
  const group = useRef<Group>(null);
  const spring = useRef({ x: 0, y: 0, t: 0 });
  const { gl, scene, camera } = useThree();
  const [front, back, spine] = useLoader(TextureLoader, [assets.frontJpg ?? assets.front, assets.back, assets.spine]) as Texture[];

  const H = 1;
  const W = assets.width / assets.height;
  const D = assets.spineWidth / assets.height;

  const materials = useMemo(() => {
    const aniso = Math.min(8, gl.capabilities.getMaxAnisotropy());
    [front, back, spine].forEach((t) => {
      t.colorSpace = SRGBColorSpace;
      t.anisotropy = aniso;
    });
    const edgeV = pageTexture(true);
    const edgeH = pageTexture(false);
    // Cover boards: lit by the scene, plus a little self-light so the artwork
    // never sinks into darkness; the moving key light adds the gold sheen.
    const board = (map: Texture) =>
      new MeshStandardMaterial({ map, emissiveMap: map, emissive: "#ffffff", emissiveIntensity: 0.32, roughness: 0.42, metalness: 0.18 });
    const paper = (map: Texture) => new MeshStandardMaterial({ map, roughness: 0.95, metalness: 0 });
    // BoxGeometry material order: +x, -x, +y, -y, +z, -z
    return [paper(edgeV), board(spine), paper(edgeH), paper(edgeH), board(front), board(back)];
  }, [front, back, spine, gl]);

  useEffect(
    () => () => {
      materials.forEach((m) => {
        if (m.map && !(m.map === front || m.map === back || m.map === spine)) m.map.dispose();
        m.dispose();
      });
    },
    [materials, front, back, spine]
  );

  // Upload textures, draw one frame, then reveal.
  useEffect(() => {
    gl.compile(scene, camera);
    const id = requestAnimationFrame(() => onReady?.());
    return () => cancelAnimationFrame(id);
  }, [gl, scene, camera, onReady]);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const s = spring.current;
    const k = 1 - Math.exp(-delta * 3.2);
    s.x += (pointer.x - s.x) * k;
    s.y += (pointer.y - s.y) * k;
    s.t += delta;

    const p = heroBook;
    // A slow breath — the only idle motion on the page.
    const breathe = Math.sin(s.t * 0.55) * 0.012;
    g.position.set(0, p.y + breathe, 0);
    g.rotation.set(p.rotX - s.y * 0.08, p.rotY + p.turn + s.x * 0.22, p.rotZ);
    g.scale.setScalar(Math.max(0.0001, p.scale * (0.88 + 0.12 * p.presence)));
  });

  return (
    <group ref={group}>
      <mesh material={materials}>
        <boxGeometry args={[W, H, D]} />
      </mesh>
    </group>
  );
}

/**
 * Dust in the light: a few hundred motes drifting upward through the beam
 * around the book, some in front of it, most behind — depth you can feel
 * when the pointer moves. Generated in code; not artwork.
 */
/** Seeded PRNG (mulberry32): the same sky on every render. */
function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Dust({ count = 420 }: { count?: number }) {
  const points = useRef<Points>(null);
  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const rand = seeded(1959);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * 4.2;
      positions[i * 3 + 1] = (rand() - 0.5) * 2.6;
      positions[i * 3 + 2] = -2.2 + rand() * 3.2;
      speeds[i] = 0.02 + rand() * 0.06;
    }
    return { positions, speeds };
  }, [count]);

  const sprite = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255,240,210,1)");
    grad.addColorStop(0.35, "rgba(255,225,170,0.35)");
    grad.addColorStop(1, "rgba(255,220,160,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    return t;
  }, []);

  useEffect(() => () => sprite.dispose(), [sprite]);

  useFrame((_, delta) => {
    const p = points.current;
    if (!p) return;
    const attr = p.geometry.getAttribute("position") as BufferAttribute;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speeds[i] * delta;
      arr[i * 3] += Math.sin((arr[i * 3 + 1] + i) * 0.8) * 0.0006;
      if (arr[i * 3 + 1] > 1.35) arr[i * 3 + 1] = -1.35;
    }
    attr.needsUpdate = true;
    // Parallax against the pointer: near motes travel further than far ones.
    p.rotation.y += (pointer.x * 0.06 - p.rotation.y) * 0.04;
    p.rotation.x += (-pointer.y * 0.03 - p.rotation.x) * 0.04;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial map={sprite} size={0.035} sizeAttenuation transparent depthWrite={false} blending={AdditiveBlending} opacity={0.75} color="#f3dcae" />
    </points>
  );
}

/** Key light that follows the pointer: the light visibly travels across the gilt title. */
function MovingLight() {
  const light = useRef<PointLight>(null);
  useFrame(() => {
    const l = light.current;
    if (!l) return;
    l.position.x += (pointer.x * 1.6 - 0.4 - l.position.x) * 0.06;
    l.position.y += (pointer.y * 1.2 + 0.6 - l.position.y) * 0.06;
  });
  return <pointLight ref={light} position={[-0.4, 0.6, 1.6]} intensity={5} distance={6} decay={2} color="#ffe9c2" />;
}

export default function HeroBookScene({ assets, onReady }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  // Stop rendering entirely when the hero is off screen.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className={styles.wrap}>
      <Canvas
        className={styles.canvas}
        frameloop={active ? "always" : "never"}
        dpr={[1, 1.75]}
        flat
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ fov: 28, position: [0, 0, 3.6], near: 0.1, far: 20 }}
      >
        <ambientLight intensity={0.55} color="#c8d2ec" />
        <directionalLight position={[-2.5, 3, 4]} intensity={1.6} color="#ffe2b0" />
        {/* Cool celestial rim from behind-right */}
        <directionalLight position={[3, 1.5, -3]} intensity={1.4} color="#9fb2e6" />
        <MovingLight />
        <Dust />
        <Suspense fallback={null}>
          <Book assets={assets} onReady={onReady} />
        </Suspense>
      </Canvas>
    </div>
  );
}
