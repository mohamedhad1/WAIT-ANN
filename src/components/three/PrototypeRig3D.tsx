import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

export type PrototypeExperiment = 'normal' | 'vibration' | 'temperature';

interface PrototypeRig3DProps {
  pwmDuty: number;
  experiment: PrototypeExperiment;
  reducedMotion?: boolean;
}

const DATA_PULSE_COUNT = 24;

export function PrototypeRig3D({
  pwmDuty,
  experiment,
  reducedMotion = false,
}: PrototypeRig3DProps) {
  const motorBodyRef = useRef<THREE.Group>(null);
  const shaftRef = useRef<THREE.Group>(null);
  const pulsesRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (reducedMotion) return;

    const rpmFactor = (pwmDuty / 100) * 12;
    if (shaftRef.current) {
      shaftRef.current.rotation.x += dt * rpmFactor;
    }

    if (motorBodyRef.current) {
      if (experiment === 'vibration') {
        motorBodyRef.current.position.y = 0.28 + Math.sin(t * 52) * 0.035;
        motorBodyRef.current.position.z = Math.cos(t * 47) * 0.035;
      } else {
        motorBodyRef.current.position.y = 0.28;
        motorBodyRef.current.position.z = 0;
      }
    }

    if (pulsesRef.current) {
      for (let i = 0; i < DATA_PULSE_COUNT; i++) {
        const progress = (t * 0.65 + i / DATA_PULSE_COUNT) % 1;
        const x = THREE.MathUtils.lerp(-1.6, 1.65, progress);
        const z = Math.sin(progress * Math.PI) * 0.55 - 0.1;
        const y = 0.12 + Math.sin(progress * Math.PI) * 0.22;
        dummy.position.set(x, y, z);
        dummy.scale.setScalar(0.038);
        dummy.updateMatrix();
        pulsesRef.current.setMatrixAt(i, dummy.matrix);
      }
      pulsesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  const casingColor =
    experiment === 'temperature' ? '#7F1D1D' : experiment === 'vibration' ? '#4A2B0A' : '#1B2027';
  const alertColor =
    experiment === 'temperature' ? '#E53935' : experiment === 'vibration' ? '#FF8A00' : '#1677FF';

  return (
    <>
      <ambientLight intensity={1.05} color="#ffffff" />
      <directionalLight position={[5, 8, 5]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-1.8, 1.8, 1.6]} intensity={2.4} color={alertColor} />
      <pointLight position={[1.8, 1.8, 1.6]} intensity={2.0} color="#1677FF" />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI * 0.18}
        maxPolarAngle={Math.PI * 0.46}
      />

      {/* Light Brushed Aluminum Lab Bench Baseplate */}
      <mesh position={[0, -0.35, 0]}>
        <boxGeometry args={[5.4, 0.14, 2.8]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.35} roughness={0.45} />
      </mesh>
      <gridHelper args={[5.4, 18, '#94A3B8', '#CBD5E1']} position={[0, -0.275, 0]} />

      {/* 1. LOW-VOLTAGE DARK DC MOTOR + MOUNTED SENSORS (Left) */}
      <group ref={motorBodyRef} position={[-1.65, 0.28, 0]}>
        <mesh position={[0, -0.4, 0]}>
          <boxGeometry args={[1.1, 0.24, 0.9]} />
          <meshStandardMaterial color="#20252B" metalness={0.75} roughness={0.3} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.38, 0.38, 1.05, 28]} />
          <meshStandardMaterial
            color={casingColor}
            emissive={experiment === 'temperature' ? '#E53935' : '#000000'}
            emissiveIntensity={experiment === 'temperature' ? 0.3 : 0}
            metalness={0.8}
            roughness={0.28}
          />
        </mesh>
        {/* MPU6050 */}
        <mesh position={[-0.15, 0.43, 0]}>
          <boxGeometry args={[0.36, 0.06, 0.28]} />
          <meshStandardMaterial color="#1677FF" metalness={0.4} roughness={0.4} />
        </mesh>
        {/* DS18B20 */}
        <mesh position={[0.15, 0.28, 0.34]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.045, 0.045, 0.42, 14]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.92} roughness={0.18} />
        </mesh>

        {/* Shaft + Slotted Encoder Disc + Optical RPM Sensor */}
        <group ref={shaftRef} position={[0.72, 0, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.06, 0.06, 0.65, 16]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.95} roughness={0.15} />
          </mesh>
          <mesh position={[0.12, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.28, 0.28, 0.03, 24]} />
            <meshStandardMaterial color="#181D24" metalness={0.7} roughness={0.3} />
          </mesh>
        </group>
        <mesh position={[0.84, -0.18, 0.24]}>
          <boxGeometry args={[0.2, 0.28, 0.14]} />
          <meshStandardMaterial color="#FF8A00" metalness={0.4} roughness={0.4} />
        </mesh>
      </group>

      {/* 2. PWM MOTOR DRIVER + INA219 MODULE (Center) */}
      <group position={[0.05, -0.18, 0.45]}>
        <mesh>
          <boxGeometry args={[0.92, 0.06, 0.85]} />
          <meshStandardMaterial color="#B91C1C" metalness={0.35} roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.16, -0.15]}>
          <boxGeometry args={[0.45, 0.26, 0.22]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.9} roughness={0.22} />
        </mesh>
      </group>

      <group position={[0.05, -0.18, -0.62]}>
        <mesh>
          <boxGeometry args={[0.62, 0.05, 0.52]} />
          <meshStandardMaterial color="#1677FF" metalness={0.35} roughness={0.45} />
        </mesh>
        <mesh position={[0.12, 0.09, 0]}>
          <boxGeometry args={[0.2, 0.14, 0.34]} />
          <meshStandardMaterial color="#20252B" metalness={0.25} roughness={0.5} />
        </mesh>
      </group>

      {/* 3. DARK ESP32 MICROCONTROLLER (Right) */}
      <group position={[1.65, -0.16, -0.05]}>
        <mesh>
          <boxGeometry args={[1.15, 0.06, 0.68]} />
          <meshStandardMaterial color="#181D24" metalness={0.35} roughness={0.5} />
        </mesh>
        <mesh position={[-0.22, 0.08, 0]}>
          <boxGeometry args={[0.4, 0.1, 0.38]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.92} roughness={0.22} />
        </mesh>
        <mesh position={[0.42, 0.07, 0]}>
          <boxGeometry args={[0.16, 0.08, 0.22]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0.1, 0.06, -0.22]}>
          <boxGeometry args={[0.08, 0.04, 0.05]} />
          <meshStandardMaterial color={alertColor} emissive={alertColor} emissiveIntensity={1.6} />
        </mesh>
      </group>

      {/* Animated Telemetry Particles Flowing to ESP32 */}
      <instancedMesh ref={pulsesRef} args={[undefined, undefined, DATA_PULSE_COUNT]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color={alertColor} />
      </instancedMesh>
    </>
  );
}
