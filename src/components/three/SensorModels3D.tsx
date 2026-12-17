import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

export type SensorModelId = 'ina219' | 'mpu6050' | 'ds18b20' | 'rpm';

interface SensorModels3DProps {
  sensorId: SensorModelId;
  reducedMotion?: boolean;
}

export function SensorModels3D({ sensorId, reducedMotion = false }: SensorModels3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const discRef = useRef<THREE.Group>(null);
  const axisGroupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (reducedMotion) return;

    if (rootRef.current) {
      rootRef.current.rotation.y = Math.sin(t * 0.45) * 0.35 + 0.25;
      rootRef.current.position.y = Math.sin(t * 1.1) * 0.05;
    }
    if (pulseRef.current) {
      const s = 1 + (Math.sin(t * 3.2) + 1) * 0.12;
      pulseRef.current.scale.setScalar(s);
    }
    if (discRef.current) {
      discRef.current.rotation.z += dt * 3.2;
    }
    if (axisGroupRef.current && sensorId === 'mpu6050') {
      axisGroupRef.current.rotation.x = Math.sin(t * 4) * 0.06;
      axisGroupRef.current.rotation.z = Math.cos(t * 3.5) * 0.06;
    }
  });

  return (
    <>
      <ambientLight intensity={1.1} color="#ffffff" />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-3, 2, 3]} intensity={2.2} color="#1677FF" />
      <pointLight position={[3, -2, -2]} intensity={1.8} color="#FF8A00" />

      <OrbitControls enableZoom={false} enablePan={false} />

      <group ref={rootRef}>
        {sensorId === 'ina219' && (
          <group>
            {/* Dark Cobalt / Charcoal PCB */}
            <mesh>
              <boxGeometry args={[1.9, 0.1, 1.5]} />
              <meshStandardMaterial color="#163E7A" metalness={0.35} roughness={0.45} />
            </mesh>
            {/* Screw Terminal Block */}
            <mesh position={[0.45, 0.24, 0]}>
              <boxGeometry args={[0.55, 0.4, 0.95]} />
              <meshStandardMaterial color="#20252B" metalness={0.25} roughness={0.5} />
            </mesh>
            {[-0.24, 0.24].map((z, idx) => (
              <mesh key={idx} position={[0.45, 0.45, z]}>
                <cylinderGeometry args={[0.1, 0.1, 0.04, 16]} />
                <meshStandardMaterial color="#CBD5E1" metalness={0.9} roughness={0.2} />
              </mesh>
            ))}
            {/* R100 Shunt Resistor */}
            <mesh position={[-0.15, 0.12, 0.25]}>
              <boxGeometry args={[0.46, 0.12, 0.24]} />
              <meshStandardMaterial color="#11151B" metalness={0.6} roughness={0.3} />
            </mesh>
            {/* INA219 IC */}
            <mesh position={[-0.2, 0.09, -0.25]}>
              <boxGeometry args={[0.32, 0.08, 0.32]} />
              <meshStandardMaterial color="#111827" metalness={0.5} roughness={0.4} />
            </mesh>
            {/* 6 Gold Header Pins */}
            {[-0.5, -0.3, -0.1, 0.1, 0.3, 0.5].map((z, i) => (
              <mesh key={i} position={[-0.78, -0.12, z]}>
                <cylinderGeometry args={[0.025, 0.025, 0.32, 8]} />
                <meshStandardMaterial color="#FF8A00" metalness={0.85} roughness={0.2} />
              </mesh>
            ))}
            {/* Electric Orange Current Ring */}
            <mesh ref={pulseRef} position={[0.45, 0.25, 0]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.78, 0.022, 10, 48]} />
              <meshStandardMaterial color="#FF8A00" emissive="#FF8A00" emissiveIntensity={1.0} />
            </mesh>
          </group>
        )}

        {sensorId === 'mpu6050' && (
          <group ref={axisGroupRef}>
            {/* Blue GY-521 PCB */}
            <mesh>
              <boxGeometry args={[1.65, 0.09, 1.25]} />
              <meshStandardMaterial color="#1677FF" metalness={0.35} roughness={0.45} />
            </mesh>
            {/* MPU6050 QFN Chip */}
            <mesh position={[0, 0.09, 0]}>
              <boxGeometry args={[0.42, 0.09, 0.42]} />
              <meshStandardMaterial color="#20252B" metalness={0.6} roughness={0.35} />
            </mesh>
            {/* 8 Gold Pins */}
            {Array.from({ length: 8 }, (_, i) => (
              <mesh key={i} position={[-0.68 + i * 0.19, -0.1, 0.48]}>
                <cylinderGeometry args={[0.022, 0.022, 0.28, 8]} />
                <meshStandardMaterial color="#FF8A00" metalness={0.85} roughness={0.2} />
              </mesh>
            ))}
            {/* Tri-axial X/Y/Z Acceleration Vectors */}
            <mesh position={[0.65, 0.18, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.022, 0.022, 1.1, 10]} />
              <meshStandardMaterial color="#FF8A00" emissive="#FF8A00" emissiveIntensity={0.8} />
            </mesh>
            <mesh position={[0, 0.65, 0]}>
              <cylinderGeometry args={[0.022, 0.022, 1.0, 10]} />
              <meshStandardMaterial color="#1677FF" emissive="#1677FF" emissiveIntensity={0.8} />
            </mesh>
            <mesh position={[0, 0.18, 0.6]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.022, 0.022, 1.0, 10]} />
              <meshStandardMaterial color="#E53935" emissive="#E53935" emissiveIntensity={0.8} />
            </mesh>
            {/* RMS Oscillation Ring */}
            <mesh ref={pulseRef} position={[0, 0.15, 0]}>
              <torusGeometry args={[0.92, 0.018, 10, 48]} />
              <meshStandardMaterial color="#FF8A00" emissive="#FF8A00" emissiveIntensity={0.8} />
            </mesh>
          </group>
        )}

        {sensorId === 'ds18b20' && (
          <group rotation={[0, 0, -0.25]}>
            {/* Stainless Steel Probe Tip */}
            <mesh position={[0.65, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.16, 0.16, 1.4, 24]} />
              <meshStandardMaterial color="#94A3B8" metalness={0.92} roughness={0.2} />
            </mesh>
            <mesh position={[1.35, 0, 0]}>
              <sphereGeometry args={[0.16, 20, 20]} />
              <meshStandardMaterial color="#94A3B8" metalness={0.92} roughness={0.2} />
            </mesh>
            {/* Dark Charcoal Collar */}
            <mesh position={[-0.25, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.19, 0.17, 0.45, 20]} />
              <meshStandardMaterial color="#20252B" metalness={0.35} roughness={0.55} />
            </mesh>
            {/* Cable */}
            <mesh position={[-1.05, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.11, 0.11, 1.25, 16]} />
              <meshStandardMaterial color="#181C22" metalness={0.2} roughness={0.7} />
            </mesh>
            {/* Thermal Wave Rings (Orange to Red) */}
            {[0.45, 0.85, 1.15].map((x, idx) => (
              <mesh
                key={idx}
                ref={idx === 1 ? pulseRef : undefined}
                position={[x, 0, 0]}
                rotation={[0, Math.PI / 2, 0]}
              >
                <torusGeometry args={[0.38 + idx * 0.1, 0.018, 10, 36]} />
                <meshStandardMaterial
                  color={idx === 2 ? '#E53935' : '#FF8A00'}
                  emissive={idx === 2 ? '#E53935' : '#FF8A00'}
                  emissiveIntensity={0.85}
                />
              </mesh>
            ))}
          </group>
        )}

        {sensorId === 'rpm' && (
          <group>
            {/* Rotating Dark Slotted Encoder Disc */}
            <group ref={discRef} position={[-0.25, 0, 0]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.92, 0.92, 0.06, 36]} />
                <meshStandardMaterial color="#20252B" metalness={0.75} roughness={0.3} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.2, 0.2, 0.14, 20]} />
                <meshStandardMaterial color="#94A3B8" metalness={0.9} roughness={0.2} />
              </mesh>
              {Array.from({ length: 12 }, (_, i) => {
                const ang = (i / 12) * Math.PI * 2;
                return (
                  <mesh
                    key={i}
                    position={[Math.cos(ang) * 0.72, Math.sin(ang) * 0.72, 0]}
                    rotation={[0, 0, ang]}
                  >
                    <boxGeometry args={[0.22, 0.06, 0.08]} />
                    <meshStandardMaterial
                      color="#1677FF"
                      emissive="#1677FF"
                      emissiveIntensity={0.75}
                    />
                  </mesh>
                );
              })}
            </group>

            {/* Optical U-Slot Sensor Module */}
            <group position={[0.68, 0, 0]}>
              <mesh>
                <boxGeometry args={[0.5, 0.45, 0.42]} />
                <meshStandardMaterial color="#181D24" metalness={0.5} roughness={0.4} />
              </mesh>
              <mesh position={[0.42, 0, 0]}>
                <boxGeometry args={[0.55, 0.08, 0.48]} />
                <meshStandardMaterial color="#1677FF" metalness={0.35} roughness={0.45} />
              </mesh>
              {/* Optical Beam */}
              <mesh ref={pulseRef} position={[-0.12, 0, 0]}>
                <cylinderGeometry args={[0.025, 0.025, 0.36, 10]} />
                <meshStandardMaterial color="#E53935" emissive="#E53935" emissiveIntensity={1.6} />
              </mesh>
            </group>
          </group>
        )}
      </group>
    </>
  );
}
