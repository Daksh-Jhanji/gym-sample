"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { film, lastPose, openPose, type Pose } from "./film";

/** Rounded puck, turned on a lathe. */
function puck(radius: number, width: number, bevel: number) {
  const h = width / 2;
  const pts: THREE.Vector2[] = [new THREE.Vector2(0, -h)];
  const arc = (cx: number, cy: number, a0: number, a1: number) => {
    for (let i = 0; i <= 10; i++) {
      const a = a0 + ((a1 - a0) * i) / 10;
      pts.push(new THREE.Vector2(cx + Math.cos(a) * bevel, cy + Math.sin(a) * bevel));
    }
  };
  arc(radius - bevel, -h + bevel, -Math.PI / 2, 0);
  arc(radius - bevel, h - bevel, 0, Math.PI / 2);
  pts.push(new THREE.Vector2(0, h));
  const g = new THREE.LatheGeometry(pts, 96);
  g.rotateZ(-Math.PI / 2);
  return g;
}

/** Slightly swollen grip with plain necks. */
function grip() {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= 48; i++) {
    const t = i / 48;
    const y = -1.05 + t * 2.1;
    const swell = Math.abs(y) < 0.72 ? 0.032 * Math.cos((y / 0.72) * (Math.PI / 2)) : 0;
    pts.push(new THREE.Vector2(0.155 + swell, y));
  }
  const g = new THREE.LatheGeometry(pts, 72);
  g.rotateZ(-Math.PI / 2);
  return g;
}

function knurlTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const x = c.getContext("2d");
  if (!x) return null;
  x.fillStyle = "#fff";
  x.fillRect(0, 0, 128, 128);
  x.strokeStyle = "#000";
  x.lineWidth = 5;
  for (let i = -128; i <= 256; i += 32) {
    x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 128, 128); x.stroke();
    x.beginPath(); x.moveTo(i + 128, 0); x.lineTo(i, 128); x.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(9, 14);
  t.anisotropy = 8;
  return t;
}

function beamTexture() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 4;
  const x = c.getContext("2d");
  if (!x) return null;
  const g = x.createLinearGradient(0, 0, 128, 0);
  g.addColorStop(0, "rgba(169,216,255,0)");
  g.addColorStop(0.44, "rgba(200,230,255,.16)");
  g.addColorStop(0.5, "rgba(255,255,255,1)");
  g.addColorStop(0.56, "rgba(200,230,255,.16)");
  g.addColorStop(1, "rgba(169,216,255,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 4);
  const t = new THREE.CanvasTexture(c);
  t.rotation = Math.PI / 2;
  t.center.set(0.5, 0.5);
  return t;
}

const SIDES = [-1, 1] as const;
const keys = ["z", "x", "y", "rx", "ry", "rz", "gap", "env", "beam", "beamOn"] as const;

function Dumbbell() {
  const group = useRef<THREE.Group>(null);
  const collars = useRef<(THREE.Group | null)[]>([]);
  const heads = useRef<(THREE.Group | null)[]>([]);
  const caps = useRef<(THREE.Group | null)[]>([]);
  const bar = useRef<THREE.Mesh>(null);
  const beam = useRef<THREE.Mesh>(null);
  const lamp = useRef<THREE.PointLight>(null);
  const now = useRef<Pose>({ ...openPose });
  const was = useRef(film.scene);

  const geo = useMemo(() => {
    const strip = new THREE.CylinderGeometry(0.1895, 0.1895, 0.42, 72, 1, true);
    strip.rotateZ(-Math.PI / 2);
    return { grip: grip(), collar: puck(0.27, 0.13, 0.035), ring: puck(0.215, 0.1, 0.03), head: puck(0.86, 0.72, 0.17), outer: puck(0.7, 0.34, 0.12), cap: puck(0.42, 0.06, 0.02), strip };
  }, []);
  const mat = useMemo(() => {
    const knurl = knurlTexture();
    return {
      chrome: new THREE.MeshStandardMaterial({ color: "#eef1f4", metalness: 1, roughness: 0.09 }),
      grip: new THREE.MeshStandardMaterial({ color: "#dfe4e9", metalness: 1, roughness: 0.17, bumpMap: knurl, bumpScale: 1.6 }),
      rubber: new THREE.MeshPhysicalMaterial({ color: "#2b2e34", roughness: 0.42, metalness: 0.05, clearcoat: 0.45, clearcoatRoughness: 0.32 }),
      ice: new THREE.MeshPhysicalMaterial({ color: "#a9d8ff", roughness: 0.38, metalness: 0, clearcoat: 0.6 }),
      beam: new THREE.MeshBasicMaterial({ map: beamTexture(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }),
    };
  }, []);
  useEffect(() => () => {
    Object.values(geo).forEach((g) => g.dispose());
    Object.values(mat).forEach((m) => m.dispose());
  }, [geo, mat]);

  const v = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, dt) => {
    const { scene, camera, size } = state;
    const goal = film.scene === "open" ? openPose : lastPose;
    const p = now.current;
    const k = was.current === film.scene ? 1 - Math.exp(-dt * 11) : 1;
    was.current = film.scene;
    for (const key of keys) p[key] += (goal[key] - p[key]) * k;
    const g = group.current;
    if (!g || !lamp.current || !beam.current) return;
    const idle = Math.sin(state.clock.elapsedTime * 0.7) * 0.025 * Math.min(1, p.z / 8);
    g.position.set(p.x, p.y + idle * 2, 0);
    g.rotation.set(p.rx, p.ry + idle, p.rz);
    camera.position.set(0, 0, p.z);
    // Knurling is crisp up close and smooths to plain chrome far away, so it never shimmers.
    if (bar.current?.material instanceof THREE.MeshStandardMaterial) bar.current.material.bumpScale = 1.6 * THREE.MathUtils.clamp((7.5 - p.z) / 5, 0.07, 1);
    scene.environmentIntensity = p.env;
    const d = p.gap;
    SIDES.forEach((s, i) => {
      collars.current[i]?.position.setX(s * (1.0 + d * 0.62));
      heads.current[i]?.position.setX(s * (1.42 + d * 1.3));
      caps.current[i]?.position.setX(s * (1.93 + d * 1.95));
    });
    beam.current.position.x = p.beam * 1.05;
    if (beam.current.material instanceof THREE.Material) beam.current.material.opacity = p.beamOn;
    lamp.current.position.set(p.beam * 1.05, 0.55, 0.75);
    lamp.current.intensity = p.beamOn * 2.6;

    // Pin the HTML labels to the parts they describe.
    if (film.scene === "open" && d > 0.01) {
      g.updateMatrixWorld();
      const spots: [number, number][] = [[film.vertical ? 0.75 : 0, 0], [-(1.0 + d * 0.62), 0], [(film.vertical ? 1.8 : 1.42) + d * 1.3, 0]];
      spots.forEach(([x, y], i) => {
        const el = film.labels[i];
        if (!el) return;
        v.set(x, y, 0).applyMatrix4(g.matrixWorld).project(camera);
        el.style.transform = film.vertical ? `translate(0px, ${((1 - v.y) / 2) * size.height}px)` : `translate(${((v.x + 1) / 2) * size.width}px, ${((1 - v.y) / 2) * size.height}px)`;
      });
    }
  });

  return (
    <group ref={group}>
      <mesh ref={bar} geometry={geo.grip} material={mat.grip} />
      <mesh ref={beam} geometry={geo.strip} material={mat.beam} />
      <pointLight ref={lamp} color="#cfe8ff" distance={4} decay={1.6} />
      {SIDES.map((s, i) => (
        <group key={s}>
          <group ref={(e) => { collars.current[i] = e; }}>
            <mesh geometry={geo.collar} material={mat.chrome} />
            <mesh geometry={geo.ring} material={mat.chrome} position-x={-s * 0.1} />
          </group>
          <group ref={(e) => { heads.current[i] = e; }}>
            <mesh geometry={geo.head} material={mat.rubber} />
          </group>
          <group ref={(e) => { caps.current[i] = e; }}>
            <mesh geometry={geo.outer} material={mat.rubber} position-x={-s * 0.1} />
            <mesh geometry={geo.cap} material={mat.ice} position-x={s * 0.075} />
            <mesh geometry={geo.ring} material={mat.chrome} position-x={s * 0.08} />
          </group>
        </group>
      ))}
    </group>
  );
}

function Studio() {
  return (
    <Environment resolution={256} frames={1}>
      <color attach="background" args={["#1d2127"]} />
      <Lightformer form="rect" intensity={7} position={[0, 5, 1]} rotation-x={Math.PI / 2} scale={[10, 2.6, 1]} />
      <Lightformer form="rect" intensity={5} position={[-6, 1.5, 3]} rotation-y={Math.PI / 2.4} scale={[1.8, 7, 1]} />
      <Lightformer form="rect" intensity={5} position={[6, 1, 2.5]} rotation-y={-Math.PI / 2.4} scale={[1.4, 7, 1]} />
      <Lightformer form="rect" intensity={1.5} color="#a9d8ff" position={[0, -4, 2]} rotation-x={-Math.PI / 2} scale={[10, 0.7, 1]} />
      <Lightformer form="rect" intensity={2.4} position={[0, 2.4, 7]} rotation-y={Math.PI} scale={[9, 1, 1]} />
      <Lightformer form="ring" intensity={1.2} position={[3, 3, -5]} scale={2.4} />
    </Environment>
  );
}

function Ready({ onReady }: { onReady: () => void }) {
  const n = useRef(0);
  useFrame(() => {
    if (++n.current === 3) onReady();
  });
  return null;
}

export default function Scene({ active, onReady, onFail }: { active: boolean; onReady: () => void; onFail: () => void }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 30, near: 0.1, far: 60, position: [0, 0, 1.55] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping }}
      onCreated={({ gl }) => {
        gl.setClearColor(0, 0);
        gl.domElement.addEventListener("webglcontextlost", (e) => { e.preventDefault(); onFail(); });
      }}
    >
      <Dumbbell />
      <Studio />
      <directionalLight position={[2, 5, 4]} intensity={1.5} />
      <Ready onReady={onReady} />
    </Canvas>
  );
}
