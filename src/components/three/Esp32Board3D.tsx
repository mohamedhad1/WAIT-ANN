import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

export function Esp32Board3D({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const boardRef = useRef<THREE.Group>(null);
  const wave1Ref = useRef<THREE.Mesh>(null);
  const wave2Ref = useRef<THREE.Mesh>(null);
  const wave3Ref = useRef<THREE.Mesh>(null);
  const ledRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (reducedMotion) return;

    if (boardRef.current) {
      boardRef.current.rotation.y = Math.sin(t * 0.45) * 0.35 + 0.3;
      boardRef.current.rotation.x = 0.32 + Math.cos(t * 0.35) * 0.06;
    }

    const waves = [wave1Ref.current, wave2Ref.current, wave3Ref.current];
    waves.forEach((mesh, i) => {
      if (!mesh) return;
      const phase = (t * 0.9 + i * 0.33) % 1;
      mesh.scale.setScalar(0.55 + phase * 1.45);
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - phase) * 0.78;
    });

    if (ledRef.current) {
      const mat = ledRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 1.0 + Math.sin(t * 6) * 0.8;
    }
  });

  return (
    <>
      <ambientLight intensity={1.05} color="#ffffff" />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-2.5, 2, 2.5]} intensity={2.2} color="#1677FF" />
      <pointLight position={[2.5, -1.5, -2]} intensity={1.8} color="#FF8A00" />

      <OrbitControls enableZoom={false} enablePan={false} />

      <group ref={boardRef} rotation={[0.32, 0.3, 0]}>
        {/* Matte Charcoal PCB */}
        <mesh>
          <boxGeometry args={[2.9, 0.09, 1.55]} />
          <meshStandardMaterial color="#181D24" metalness={0.35} roughness={0.5} />
        </mesh>

        {/* Inner Silkscreen Plate */}
        <mesh position={[0, 0.048, 0]}>
          <boxGeometry args={[2.78, 0.005, 1.44]} />
          <meshStandardMaterial color="#252C36" metalness={0.55} roughness={0.35} />
        </mesh>

        {/* ESP-WROOM-32 Metallic RF Shield */}
        <mesh position={[-0.45, 0.14, 0]}>
          <boxGeometry args={[0.92, 0.18, 0.88]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.92} roughness={0.22} />
        </mesh>

        {/* PCB Antenna Meander Zone */}
        <mesh position={[-1.18, 0.055, 0]}>
          <boxGeometry args={[0.48, 0.015, 0.86]} />
          <meshStandardMaterial color="#20252B" metalness={0.5} roughness={0.4} />
        </mesh>
        {[-0.25, -0.08, 0.08, 0.25].map((z, idx) => (
          <mesh key={idx} position={[-1.18, 0.068, z]}>
            <boxGeometry args={[0.38, 0.01, 0.045]} />
            <meshStandardMaterial color="#FF8A00" metalness={0.85} roughness={0.2} />
          </mesh>
        ))}

        {/* USB Connector Port */}
        <mesh position={[1.38, 0.11, 0]}>
          <boxGeometry args={[0.3, 0.16, 0.42]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.92} roughness={0.18} />
        </mesh>

        {/* Voltage Regulator & CP2102 Bridge IC */}
        <mesh position={[0.45, 0.09, 0.12]}>
          <boxGeometry args={[0.28, 0.07, 0.28]} />
          <meshStandardMaterial color="#11151B" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0.85, 0.1, -0.18]}>
          <boxGeometry args={[0.24, 0.08, 0.18]} />
          <meshStandardMaterial color="#20252B" metalness={0.6} roughness={0.3} />
        </mesh>

        {/* EN & BOOT Tactile Buttons */}
        {[-0.36, 0.36].map((z, idx) => (
          <group key={idx} position={[1.05, 0.09, z]}>
            <mesh>
              <boxGeometry args={[0.18, 0.06, 0.14]} />
              <meshStandardMaterial color="#CBD5E1" metalness={0.85} roughness={0.25} />
            </mesh>
            <mesh position={[0, 0.04, 0]}>
              <cylinderGeometry args={[0.04, 0.04, 0.04, 12]} />
              <meshStandardMaterial color="#20252B" metalness={0.3} roughness={0.6} />
            </mesh>
          </group>
        ))}

        {/* Telemetry Status LED */}
        <mesh ref={ledRef} position={[0.28, 0.07, -0.35]}>
          <boxGeometry args={[0.1, 0.04, 0.06]} />
          <meshStandardMaterial color="#FF8A00" emissive="#FF8A00" emissiveIntensity={1.5} />
        </mesh>

        {/* Dual 15-Pin GPIO Headers */}
        {[-0.64, 0.64].map((zRow, rowIdx) =>
          Array.from({ length: 15 }, (_, i) => (
            <mesh key={`${rowIdx}-${i}`} position={[-1.02 + i * 0.155, -0.14, zRow]}>
              <cylinderGeometry args={[0.018, 0.018, 0.32, 8]} />
              <meshStandardMaterial color="#FF8A00" metalness={0.85} roughness={0.2} />
            </mesh>
          ))
        )}

        {/* Wi-Fi Concentric Telemetry Pulses from Antenna */}
        <group position={[-1.35, 0.2, 0]} rotation={[0, Math.PI / 2, 0]}>
          <mesh ref={wave1Ref}>
            <torusGeometry args={[0.45, 0.014, 8, 48]} />
            <meshBasicMaterial color="#1677FF" transparent opacity={0.75} />
          </mesh>
          <mesh ref={wave2Ref}>
            <torusGeometry args={[0.45, 0.014, 8, 48]} />
            <meshBasicMaterial color="#FF8A00" transparent opacity={0.6} />
          </mesh>
          <mesh ref={wave3Ref}>
            <torusGeometry args={[0.45, 0.014, 8, 48]} />
            <meshBasicMaterial color="#1677FF" transparent opacity={0.5} />
          </mesh>
        </group>
      </group>
    </>
  );
}
