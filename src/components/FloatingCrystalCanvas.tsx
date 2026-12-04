import { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface FloatingCrystalCanvasProps {
  inView: boolean;
  isSoftwareGl: boolean;
  pointerOffset: React.MutableRefObject<{ x: number; y: number }>;
  onContextLost: () => void;
}

function StudioEnv() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = pmrem.fromScene(room, 0.04);
    scene.environment = target.texture;
    return () => {
      scene.environment = null;
      target.dispose();
      room.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

function ArticulatedPrism({
  pointerOffset,
}: {
  pointerOffset: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const outerFrameRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.28;
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        pointerOffset.current.y * 0.4,
        4,
        dt,
      );
      groupRef.current.rotation.z = THREE.MathUtils.damp(
        groupRef.current.rotation.z,
        -pointerOffset.current.x * 0.3,
        4,
        dt,
      );
      groupRef.current.position.y = Math.sin(t * 1.3) * 0.08;
    }

    if (outerFrameRef.current) {
      outerFrameRef.current.rotation.y -= dt * 0.35;
      outerFrameRef.current.rotation.z += dt * 0.14;
    }

    if (ringRef.current) {
      ringRef.current.rotation.x += dt * 0.22;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Inner crystalline core */}
      <mesh>
        <octahedronGeometry args={[0.92, 0]} />
        <meshPhysicalMaterial
          color="#2563EB"
          emissive="#1E3A8A"
          emissiveIntensity={0.45}
          metalness={0.85}
          roughness={0.14}
          clearcoat={1}
        />
      </mesh>

      {/* Mid lattice cage */}
      <mesh ref={outerFrameRef}>
        <icosahedronGeometry args={[1.45, 0]} />
        <meshStandardMaterial
          color="#22D3EE"
          emissive="#0891B2"
          emissiveIntensity={0.5}
          wireframe
          transparent
          opacity={0.45}
        />
      </mesh>

      {/* Orbital precision ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[1.75, 0.018, 12, 80]} />
        <meshPhysicalMaterial
          color="#8B5CF6"
          emissive="#6D28D9"
          emissiveIntensity={0.5}
          metalness={0.9}
          roughness={0.15}
        />
      </mesh>
    </group>
  );
}

export default function FloatingCrystalCanvas({
  inView,
  isSoftwareGl,
  pointerOffset,
  onContextLost,
}: FloatingCrystalCanvasProps) {
  return (
    <Canvas
      frameloop={inView ? 'always' : 'demand'}
      dpr={isSoftwareGl ? 1 : [1, 2]}
      camera={{ position: [0, 0, 4.6], fov: 42 }}
      gl={{
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.1,
      }}
      onCreated={({ gl }) => {
        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.domElement.addEventListener(
          'webglcontextlost',
          (e) => {
            e.preventDefault();
            onContextLost();
          },
          false,
        );
      }}
    >
      <StudioEnv />
      <hemisphereLight args={['#38BDF8', '#090D16', 0.6]} />
      <directionalLight position={[4, 4, 4]} intensity={1.7} color="#FFFFFF" />
      <pointLight position={[-3, -2, 3]} intensity={1.8} color="#8B5CF6" distance={10} />
      <pointLight position={[3, 2, -2]} intensity={1.8} color="#22D3EE" distance={10} />
      <ArticulatedPrism pointerOffset={pointerOffset} />
    </Canvas>
  );
}
