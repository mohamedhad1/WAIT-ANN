import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const PARTICLE_COUNT = 160;

export function IndustrialMotor3D({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const motorGroupRef = useRef<THREE.Group>(null);
  const shaftGroupRef = useRef<THREE.Group>(null);
  const fanGroupRef = useRef<THREE.Group>(null);
  const pulseRing1Ref = useRef<THREE.Mesh>(null);
  const pulseRing2Ref = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.InstancedMesh>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particleSeeds = useMemo(() => {
    return Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      angleOffset: (i / PARTICLE_COUNT) * Math.PI * 2 * 3,
      xSpan: ((i % 40) / 40) * 4.4 - 2.2,
      radius: 1.45 + (i % 5) * 0.14,
      speed: 0.45 + (i % 7) * 0.08,
      size: 0.024 + (i % 3) * 0.009,
    }));
  }, []);

  const coolingFinAngles = useMemo(
    () => Array.from({ length: 18 }, (_, i) => (i / 18) * Math.PI * 2),
    []
  );

  const fanBladeAngles = useMemo(
    () => Array.from({ length: 10 }, (_, i) => (i / 10) * Math.PI * 2),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (!reducedMotion) {
      if (shaftGroupRef.current) {
        shaftGroupRef.current.rotation.x += dt * 2.4;
      }
      if (fanGroupRef.current) {
        fanGroupRef.current.rotation.x += dt * 2.4;
      }
      if (motorGroupRef.current) {
        motorGroupRef.current.position.y = Math.sin(t * 0.9) * 0.06;
        motorGroupRef.current.rotation.y = Math.sin(t * 0.35) * 0.18 - 0.35;
      }
      if (pulseRing1Ref.current) {
        pulseRing1Ref.current.rotation.z = t * 0.5;
        pulseRing1Ref.current.rotation.y = Math.sin(t * 0.4) * 0.25;
      }
      if (pulseRing2Ref.current) {
        pulseRing2Ref.current.rotation.z = -t * 0.38;
        pulseRing2Ref.current.rotation.x = Math.cos(t * 0.35) * 0.3;
      }
      if (particlesRef.current) {
        for (let i = 0; i < PARTICLE_COUNT; i++) {
          const p = particleSeeds[i];
          const phase = p.angleOffset + t * p.speed;
          const x = ((p.xSpan + t * 0.35) % 4.4) - 2.2;
          const r = p.radius + Math.sin(phase * 2) * 0.08;
          dummy.position.set(x, Math.cos(phase) * r, Math.sin(phase) * r);
          const s = p.size * (0.85 + 0.35 * Math.sin(t * 3 + i));
          dummy.scale.setScalar(s);
          dummy.updateMatrix();
          particlesRef.current.setMatrixAt(i, dummy.matrix);
        }
        particlesRef.current.instanceMatrix.needsUpdate = true;
      }
    }
  });

  return (
    <>
      {/* Bright Studio Industrial Lighting + Orange & Blue Rim Accents */}
      <ambientLight intensity={1.1} color="#ffffff" />
      <directionalLight position={[6, 8, 5]} intensity={2.4} color="#ffffff" />
      <directionalLight position={[-5, 4, -4]} intensity={1.3} color="#dbeafe" />
      <pointLight position={[2.6, 1.8, 2.6]} intensity={3.2} distance={9} color="#FF8A00" />
      <pointLight position={[-2.5, -1.0, 2.2]} intensity={2.8} distance={9} color="#1677FF" />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.35}
        minPolarAngle={Math.PI * 0.25}
        maxPolarAngle={Math.PI * 0.72}
      />

      {/* Clean light engineering reference grid */}
      <gridHelper args={[14, 28, '#94A3B8', '#E2E8F0']} position={[0, -1.65, 0]} />

      <group ref={motorGroupRef} rotation={[0.08, -0.35, 0]}>
        {/* Main dark-charcoal ribbed stator cylinder */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.92, 0.92, 2.1, 36]} />
          <meshStandardMaterial color="#1B2027" metalness={0.78} roughness={0.32} />
        </mesh>

        {/* Cooling fins along stator */}
        {coolingFinAngles.map((angle, i) => (
          <mesh
            key={i}
            position={[0, Math.cos(angle) * 0.95, Math.sin(angle) * 0.95]}
            rotation={[angle, 0, 0]}
          >
            <boxGeometry args={[1.95, 0.09, 0.035]} />
            <meshStandardMaterial color="#2A313C" metalness={0.82} roughness={0.28} />
          </mesh>
        ))}

        {/* Electric Orange & Electric Blue stator seam accents */}
        <mesh position={[-0.98, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.84, 0.024, 12, 48]} />
          <meshStandardMaterial
            color="#1677FF"
            emissive="#1677FF"
            emissiveIntensity={1.1}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0.98, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.84, 0.024, 12, 48]} />
          <meshStandardMaterial
            color="#FF8A00"
            emissive="#FF8A00"
            emissiveIntensity={1.1}
            roughness={0.2}
          />
        </mesh>

        {/* Front & Rear End Bells */}
        <mesh position={[1.15, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.74, 0.9, 0.34, 32]} />
          <meshStandardMaterial color="#252C36" metalness={0.84} roughness={0.26} />
        </mesh>
        <mesh position={[-1.18, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.88, 0.72, 0.38, 32]} />
          <meshStandardMaterial color="#181D24" metalness={0.82} roughness={0.3} />
        </mesh>

        {/* Bearing Collar */}
        <mesh position={[1.38, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.34, 0.16, 24]} />
          <meshStandardMaterial color="#64748B" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Top Electrical Terminal Box */}
        <group position={[0.1, 1.08, 0]}>
          <mesh>
            <boxGeometry args={[0.68, 0.34, 0.54]} />
            <meshStandardMaterial color="#14181E" metalness={0.72} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.18, 0]}>
            <boxGeometry args={[0.58, 0.04, 0.44]} />
            <meshStandardMaterial color="#374151" metalness={0.85} roughness={0.25} />
          </mesh>
          {/* Orange high-contrast status strip */}
          <mesh position={[0, 0.12, 0.275]}>
            <boxGeometry args={[0.36, 0.04, 0.015]} />
            <meshStandardMaterial
              color="#FF8A00"
              emissive="#FF8A00"
              emissiveIntensity={1.5}
            />
          </mesh>
          {/* Cable gland */}
          <mesh position={[0.38, -0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.07, 0.07, 0.14, 16]} />
            <meshStandardMaterial color="#94A3B8" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>

        {/* Mounting Feet */}
        {[-0.65, 0.65].map((zOff, idx) => (
          <mesh key={idx} position={[0, -0.98, zOff]}>
            <boxGeometry args={[1.5, 0.14, 0.28]} />
            <meshStandardMaterial color="#1A1F26" metalness={0.8} roughness={0.35} />
          </mesh>
        ))}

        {/* Rotating Drive Shaft & Coupler */}
        <group ref={shaftGroupRef}>
          <mesh position={[1.88, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.14, 0.14, 0.96, 24]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.92} roughness={0.16} />
          </mesh>
          {/* Keyway indicator stripe */}
          <mesh position={[1.95, 0.12, 0]}>
            <boxGeometry args={[0.55, 0.04, 0.05]} />
            <meshStandardMaterial
              color="#FF8A00"
              emissive="#FF8A00"
              emissiveIntensity={1.2}
            />
          </mesh>
          {/* Precision coupling flange */}
          <mesh position={[1.55, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.24, 0.24, 0.12, 24]} />
            <meshStandardMaterial color="#1677FF" metalness={0.65} roughness={0.25} />
          </mesh>
        </group>

        {/* Rear Cooling Impeller */}
        <group ref={fanGroupRef} position={[-1.4, 0, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.2, 0.2, 0.12, 16]} />
            <meshStandardMaterial color="#1677FF" metalness={0.7} roughness={0.25} />
          </mesh>
          {fanBladeAngles.map((ang, i) => (
            <mesh
              key={i}
              position={[0, Math.cos(ang) * 0.44, Math.sin(ang) * 0.44]}
              rotation={[ang, 0.3, 0]}
            >
              <boxGeometry args={[0.1, 0.42, 0.025]} />
              <meshStandardMaterial color="#475569" metalness={0.85} roughness={0.25} />
            </mesh>
          ))}
        </group>

        {/* Energy Fingerprint Orbital Rings (Electric Blue + Electric Orange) */}
        <mesh ref={pulseRing1Ref} rotation={[0.4, Math.PI / 2, 0]}>
          <torusGeometry args={[1.42, 0.016, 12, 96]} />
          <meshStandardMaterial
            color="#1677FF"
            emissive="#1677FF"
            emissiveIntensity={0.85}
            transparent
            opacity={0.82}
          />
        </mesh>
        <mesh ref={pulseRing2Ref} rotation={[-0.45, Math.PI / 2, 0]}>
          <torusGeometry args={[1.65, 0.014, 12, 96]} />
          <meshStandardMaterial
            color="#FF8A00"
            emissive="#FF8A00"
            emissiveIntensity={0.85}
            transparent
            opacity={0.76}
          />
        </mesh>

        {/* Instanced High-Contrast Energy Particles */}
        <instancedMesh ref={particlesRef} args={[undefined, undefined, PARTICLE_COUNT]}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshBasicMaterial color="#1677FF" transparent opacity={0.75} />
        </instancedMesh>
      </group>
    </>
  );
}
