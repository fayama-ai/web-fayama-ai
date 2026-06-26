"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

const R = 1.6;

const BRAND = new THREE.Color("#4caf50");
const GOLD = new THREE.Color("#ffca28");

function latLngToVec3(lat: number, lng: number, radius = R): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

const HQ = { lat: 14.7, lng: -17.4 };
const CITIES: { lat: number; lng: number }[] = [
  { lat: 12.6, lng: -8.0 },   // Bamako
  { lat: 5.6, lng: -0.2 },    // Accra
  { lat: 6.5, lng: 3.4 },     // Lagos
  { lat: 9.0, lng: 38.7 },    // Addis Ababa
  { lat: -1.3, lng: 36.8 },   // Nairobi
  { lat: -1.9, lng: 30.1 },   // Kigali
  { lat: 12.4, lng: -1.5 },   // Ouagadougou
  { lat: 9.6, lng: -13.6 },   // Conakry
];

function lcg(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function DottedSphere({ count = 2800 }: { count?: number }) {
  const geometry = useMemo(() => {
    const random = lcg(12345);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = golden * i;
      const x = Math.cos(theta) * radius;
      const z = Math.sin(theta) * radius;
      positions[i * 3] = x * R;
      positions[i * 3 + 1] = y * R;
      positions[i * 3 + 2] = z * R;
      const tint = random() > 0.82 ? GOLD : BRAND;
      const shade = 0.6 + random() * 0.4;
      colors[i * 3] = tint.r * shade;
      colors[i * 3 + 1] = tint.g * shade;
      colors[i * 3 + 2] = tint.b * shade;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return g;
  }, [count]);

  return (
    <points geometry={geometry}>
      <pointsMaterial
        size={0.024}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.92}
        depthWrite={false}
      />
    </points>
  );
}

function Marker({
  lat,
  lng,
  hq = false,
}: {
  lat: number;
  lng: number;
  hq?: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  const pos = useMemo(() => latLngToVec3(lat, lng, R * 1.01), [lat, lng]);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const s = hq
      ? 1 + Math.sin(t * 2) * 0.28
      : 1 + Math.sin(t * 2 + lng) * 0.18;
    ref.current.scale.setScalar(s);
  });
  return (
    <group position={pos}>
      <mesh>
        <sphereGeometry args={[hq ? 0.055 : 0.032, 16, 16]} />
        <meshBasicMaterial color={hq ? GOLD : BRAND} />
      </mesh>
      <group ref={ref}>
        <mesh>
          <sphereGeometry args={[hq ? 0.1 : 0.065, 16, 16]} />
          <meshBasicMaterial
            color={hq ? GOLD : BRAND}
            transparent
            opacity={0.28}
          />
        </mesh>
      </group>
    </group>
  );
}

function Arc({
  from,
  to,
  delay,
}: {
  from: { lat: number; lng: number };
  to: { lat: number; lng: number };
  delay: number;
}) {
  const dotRef = useRef<THREE.Mesh>(null);
  const curve = useMemo(() => {
    const start = latLngToVec3(from.lat, from.lng, R * 1.01);
    const end = latLngToVec3(to.lat, to.lng, R * 1.01);
    const mid = start
      .clone()
      .add(end)
      .multiplyScalar(0.5)
      .normalize()
      .multiplyScalar(R * (1.2 + start.distanceTo(end) * 0.18));
    return new THREE.QuadraticBezierCurve3(start, mid, end);
  }, [from, to]);

  const geometry = useMemo(() => {
    const pts = curve.getPoints(64);
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [curve]);

  useFrame(({ clock }) => {
    if (!dotRef.current) return;
    const t = (clock.getElapsedTime() * 0.28 + delay) % 1;
    const p = curve.getPointAt(t);
    dotRef.current.position.copy(p);
  });

  return (
    <group>
      <primitive
        object={
          new THREE.Line(
            geometry,
            new THREE.LineBasicMaterial({
              color: GOLD,
              transparent: true,
              opacity: 0.5,
            }),
          )
        }
      />
      <mesh ref={dotRef}>
        <sphereGeometry args={[0.028, 12, 12]} />
        <meshBasicMaterial color={GOLD} />
      </mesh>
    </group>
  );
}

function GlobeScene() {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.06;
  });

  return (
    <group ref={group} rotation={[0.35, 2.1, 0]}>
      {/* inner occluder: dark but not pitch-black, lets globe feel transparent */}
      <mesh>
        <sphereGeometry args={[R * 0.982, 48, 48]} />
        <meshBasicMaterial color={"#0c1f0e"} transparent opacity={0.96} />
      </mesh>
      {/* outer atmosphere — back face, green glow */}
      <mesh>
        <sphereGeometry args={[R * 1.22, 48, 48]} />
        <meshBasicMaterial
          color={BRAND}
          transparent
          opacity={0.14}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      {/* inner atmosphere — front face, subtle rim */}
      <mesh>
        <sphereGeometry args={[R * 1.07, 48, 48]} />
        <meshBasicMaterial
          color={BRAND}
          transparent
          opacity={0.06}
          side={THREE.FrontSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <DottedSphere />
      <Marker lat={HQ.lat} lng={HQ.lng} hq />
      {CITIES.map((c, i) => (
        <Marker key={i} lat={c.lat} lng={c.lng} />
      ))}
      {CITIES.map((c, i) => (
        <Arc key={i} from={HQ} to={c} delay={i / CITIES.length} />
      ))}
    </group>
  );
}

export default function Globe() {
  return (
    <Canvas
      camera={{ position: [0, 0.3, 4.4], fov: 42 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={1.1} />
      <pointLight position={[5, 3, 5]} intensity={1.4} color={"#ffffff"} />
      <pointLight position={[-4, 2, -3]} intensity={0.5} color={"#4caf50"} />
      <GlobeScene />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        rotateSpeed={0.45}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.7}
      />
    </Canvas>
  );
}
