import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

export type WarningKey = 'energy' | 'temperature' | 'vibration' | 'rpm';

interface ProblemScene3DProps {
  activeWarning: WarningKey;
  reducedMotion?: boolean;
}

export function ProblemScene3D({ activeWarning, reducedMotion = false }: ProblemScene3DProps) {
  const motorShaftRef = useRef<THREE.Mesh>(null);
  const pumpImpellerRef = useRef<THREE.Group>(null);
  const fanGroupRef = useRef<THREE.Group>(null);
  const fanHousingRef = useRef<THREE.Group>(null);
  const beaconEnergyRef = useRef<THREE.Mesh>(null);
  const beaconTempRef = useRef<THREE.Mesh>(null);
  const beaconVibRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (reducedMotion) return;

    if (motorShaftRef.current) {
      const speed = activeWarning === 'rpm' ? 1.1 + Math.sin(t * 7) * 0.9 : 3.4;
      motorShaftRef.current.rotation.x += dt * speed;
    }

    if (pumpImpellerRef.current) {
      pumpImpellerRef.current.rotation.z += dt * 2.5;
    }

    if (fanGroupRef.current) {
      fanGroupRef.current.rotation.z += dt * 4.0;
    }
    if (fanHousingRef.current) {
      if (activeWarning === 'vibration') {
        fanHousingRef.current.position.x = 2.55 + Math.sin(t * 48) * 0.045;
        fanHousingRef.current.position.y = Math.cos(t * 53) * 0.035;
      } else {
        fanHousingRef.current.position.x = 2.55;
        fanHousingRef.current.position.y = 0;
      }
    }

    const pulse = 1 + Math.sin(t * 5) * 0.14;
    if (beaconEnergyRef.current) beaconEnergyRef.current.scale.setScalar(pulse);
    if (beaconTempRef.current) beaconTempRef.current.scale.setScalar(pulse);
    if (beaconVibRef.current) beaconVibRef.current.scale.setScalar(pulse);
  });

  const isM1Alert = activeWarning === 'energy' || activeWarning === 'rpm';
  const isM2Alert = activeWarning === 'temperature';
  const isM3Alert = activeWarning === 'vibration';

  return (
    <>
      <ambientLight intensity={1.05} color="#ffffff" />
      <directionalLight position={[5, 8, 5]} intensity={2.2} color="#ffffff" />
      <pointLight
        position={[-2.6, 1.8, 1.8]}
        intensity={isM1Alert ? 3.2 : 1.4}
        color={isM1Alert ? '#FF8A00' : '#1677FF'}
      />
      <pointLight
        position={[0, 1.8, 1.8]}
        intensity={isM2Alert ? 3.2 : 1.4}
        color={isM2Alert ? '#E53935' : '#1677FF'}
      />
      <pointLight
        position={[2.6, 1.8, 1.8]}
        intensity={isM3Alert ? 3.2 : 1.4}
        color={isM3Alert ? '#FF8A00' : '#1677FF'}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI * 0.22}
        maxPolarAngle={Math.PI * 0.48}
        minAzimuthAngle={-0.55}
        maxAzimuthAngle={0.55}
      />

      {/* Light Studio Floor Grid & Bus Conduit */}
      <gridHelper args={[14, 28, '#94A3B8', '#E2E8F0']} position={[0, -0.82, 0]} />
      <mesh position={[0, -0.78, 1.05]}>
        <boxGeometry args={[6.4, 0.04, 0.14]} />
        <meshStandardMaterial color="#CBD5E1" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, -0.755, 1.05]}>
        <boxGeometry args={[6.2, 0.015, 0.03]} />
        <meshStandardMaterial color="#1677FF" emissive="#1677FF" emissiveIntensity={0.8} />
      </mesh>

      {/* UNIT 1: Dark Charcoal DC Drive Motor (Left) */}
      <group position={[-2.55, 0, 0]}>
        <mesh position={[0, -0.68, 0]}>
          <boxGeometry args={[1.6, 0.24, 1.2]} />
          <meshStandardMaterial color="#20252B" metalness={0.7} roughness={0.35} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.48, 0.48, 1.15, 28]} />
          <meshStandardMaterial
            color={isM1Alert ? '#4A2B0A' : '#1B2027'}
            emissive={isM1Alert ? '#FF8A00' : '#000000'}
            emissiveIntensity={isM1Alert ? 0.25 : 0}
            metalness={0.78}
            roughness={0.3}
          />
        </mesh>
        <mesh ref={motorShaftRef} position={[0.78, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.09, 0.09, 0.55, 16]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.92} roughness={0.18} />
        </mesh>
        <mesh ref={beaconEnergyRef} position={[0, 0.88, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.32, 0.03, 10, 32]} />
          <meshStandardMaterial
            color={isM1Alert ? '#FF8A00' : '#1677FF'}
            emissive={isM1Alert ? '#FF8A00' : '#1677FF'}
            emissiveIntensity={isM1Alert ? 1.8 : 0.7}
          />
        </mesh>
      </group>

      {/* UNIT 2: Dark Charcoal Centrifugal Pump (Center) */}
      <group position={[0, 0, 0]}>
        <mesh position={[0, -0.68, 0]}>
          <boxGeometry args={[1.7, 0.24, 1.2]} />
          <meshStandardMaterial color="#20252B" metalness={0.7} roughness={0.35} />
        </mesh>
        <mesh position={[-0.35, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.36, 0.36, 0.78, 24]} />
          <meshStandardMaterial
            color={isM2Alert ? '#5E1919' : '#1A2028'}
            emissive={isM2Alert ? '#E53935' : '#000000'}
            emissiveIntensity={isM2Alert ? 0.35 : 0}
            metalness={0.75}
            roughness={0.32}
          />
        </mesh>
        <mesh position={[0.3, -0.02, 0]} rotation={[0, Math.PI / 2, 0]}>
          <cylinderGeometry args={[0.52, 0.52, 0.32, 28]} />
          <meshStandardMaterial
            color={isM2Alert ? '#7F1D1D' : '#262E38'}
            metalness={0.82}
            roughness={0.28}
          />
        </mesh>
        <mesh position={[0.3, 0.62, 0]}>
          <cylinderGeometry args={[0.14, 0.14, 0.65, 20]} />
          <meshStandardMaterial color="#64748B" metalness={0.88} roughness={0.25} />
        </mesh>
        <group ref={pumpImpellerRef} position={[0.47, -0.02, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.16, 0.16, 0.08, 16]} />
            <meshStandardMaterial color={isM2Alert ? '#E53935' : '#1677FF'} metalness={0.7} roughness={0.25} />
          </mesh>
        </group>
        <mesh ref={beaconTempRef} position={[0, 1.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.32, 0.03, 10, 32]} />
          <meshStandardMaterial
            color={isM2Alert ? '#E53935' : '#1677FF'}
            emissive={isM2Alert ? '#E53935' : '#1677FF'}
            emissiveIntensity={isM2Alert ? 1.8 : 0.7}
          />
        </mesh>
      </group>

      {/* UNIT 3: Dark Charcoal Ventilation Blower (Right) */}
      <group ref={fanHousingRef} position={[2.55, 0, 0]}>
        <mesh position={[0, -0.68, 0]}>
          <boxGeometry args={[1.6, 0.24, 1.2]} />
          <meshStandardMaterial color="#20252B" metalness={0.7} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.08, 0]}>
          <torusGeometry args={[0.56, 0.09, 16, 36]} />
          <meshStandardMaterial
            color={isM3Alert ? '#6B3410' : '#20262F'}
            metalness={0.82}
            roughness={0.28}
          />
        </mesh>
        <group ref={fanGroupRef} position={[0, 0.08, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 0.16, 16]} />
            <meshStandardMaterial color="#64748B" metalness={0.9} roughness={0.2} />
          </mesh>
          {[0, 1, 2, 3, 4].map((b) => {
            const ang = (b / 5) * Math.PI * 2;
            return (
              <mesh
                key={b}
                position={[Math.cos(ang) * 0.28, Math.sin(ang) * 0.28, 0]}
                rotation={[0.28, 0, ang]}
              >
                <boxGeometry args={[0.36, 0.1, 0.025]} />
                <meshStandardMaterial
                  color={isM3Alert ? '#FF8A00' : '#1677FF'}
                  metalness={0.65}
                  roughness={0.25}
                />
              </mesh>
            );
          })}
        </group>
        <mesh ref={beaconVibRef} position={[0, 0.92, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.32, 0.03, 10, 32]} />
          <meshStandardMaterial
            color={isM3Alert ? '#FF8A00' : '#1677FF'}
            emissive={isM3Alert ? '#FF8A00' : '#1677FF'}
            emissiveIntensity={isM3Alert ? 1.8 : 0.7}
          />
        </mesh>
      </group>
    </>
  );
}
