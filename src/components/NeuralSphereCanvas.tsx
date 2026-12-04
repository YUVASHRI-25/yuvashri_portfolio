import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface NeuralSphereCanvasProps {
  inView: boolean;
  isSoftwareGl: boolean;
  pointerOffset: React.MutableRefObject<{ x: number; y: number }>;
  onContextLost: () => void;
}

const NODE_COUNT = 108;
const SPHERE_RADIUS = 2.02;
const CONNECTION_THRESHOLD = 1.04;
const PARTICLE_COUNT = 220;

const PALETTE = [
  new THREE.Color('#2563EB'),
  new THREE.Color('#8B5CF6'),
  new THREE.Color('#22D3EE'),
  new THREE.Color('#E0F2FE'),
];

const _dummy = new THREE.Object3D();
const _tempVec = new THREE.Vector3();

function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;

    return () => {
      scene.environment = null;
      envTarget.dispose();
      roomEnv.dispose();
      pmremGenerator.dispose();
    };
  }, [gl, scene]);

  return null;
}

function NeuralNetworkAssembly({
  pointerOffset,
}: {
  pointerOffset: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const innerShellRef = useRef<THREE.Mesh>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const { nodePositions, nodeScales, lineGeometry, lineMaterial, coreMaterial, particleGeometry, particleMaterial } =
    useMemo(() => {
      const positions: THREE.Vector3[] = [];
      const scales: number[] = [];
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));

      for (let i = 0; i < NODE_COUNT; i++) {
        const y = 1 - (i / (NODE_COUNT - 1)) * 2;
        const radiusAtY = Math.sqrt(1 - y * y);
        const theta = goldenAngle * i;
        const jitter = 0.94 + ((i * 37) % 13) * 0.01;
        const r = SPHERE_RADIUS * jitter;

        positions.push(
          new THREE.Vector3(
            Math.cos(theta) * radiusAtY * r,
            y * r,
            Math.sin(theta) * radiusAtY * r,
          ),
        );
        scales.push(0.75 + ((i * 19) % 10) * 0.06);
      }

      // Synaptic edge connections between nearby nodes
      const lineVerts: number[] = [];
      const lineProgress: number[] = [];
      const lineSeeds: number[] = [];

      for (let i = 0; i < NODE_COUNT; i++) {
        for (let j = i + 1; j < NODE_COUNT; j++) {
          const dist = positions[i].distanceTo(positions[j]);
          if (dist < CONNECTION_THRESHOLD) {
            lineVerts.push(
              positions[i].x,
              positions[i].y,
              positions[i].z,
              positions[j].x,
              positions[j].y,
              positions[j].z,
            );
            const seed = ((i * 7 + j * 13) % 100) / 100;
            lineProgress.push(0, 1);
            lineSeeds.push(seed, seed);
          }
        }
      }

      const lGeom = new THREE.BufferGeometry();
      lGeom.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(lineVerts, 3),
      );
      lGeom.setAttribute(
        'aProgress',
        new THREE.Float32BufferAttribute(lineProgress, 1),
      );
      lGeom.setAttribute(
        'aSeed',
        new THREE.Float32BufferAttribute(lineSeeds, 1),
      );

      const lMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uColorA: { value: new THREE.Color('#2563EB') },
          uColorB: { value: new THREE.Color('#8B5CF6') },
          uColorC: { value: new THREE.Color('#22D3EE') },
        },
        vertexShader: `
          attribute float aProgress;
          attribute float aSeed;
          varying float vProgress;
          varying float vSeed;

          void main() {
            vProgress = aProgress;
            vSeed = aSeed;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform vec3 uColorA;
          uniform vec3 uColorB;
          uniform vec3 uColorC;
          varying float vProgress;
          varying float vSeed;

          void main() {
            float wave = sin((vProgress * 8.0) - (uTime * 2.4) + (vSeed * 6.2831));
            float pulse = smoothstep(0.35, 1.0, wave);
            vec3 baseColor = mix(uColorA, uColorB, vSeed);
            vec3 finalColor = mix(baseColor, uColorC, pulse * 0.85);
            float alpha = 0.20 + pulse * 0.65;
            gl_FragColor = vec4(finalColor, alpha);
          }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      const cMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uPrimary: { value: new THREE.Color('#2563EB') },
          uSecondary: { value: new THREE.Color('#8B5CF6') },
          uRim: { value: new THREE.Color('#22D3EE') },
        },
        vertexShader: `
          uniform float uTime;
          varying vec3 vNormal;
          varying vec3 vViewPos;
          varying float vWave;

          void main() {
            vec3 pos = position;
            float disp = sin(pos.x * 3.0 + uTime * 1.4) * cos(pos.y * 3.0 - uTime * 1.1) * 0.045;
            pos += normal * disp;
            vWave = disp;
            vNormal = normalize(normalMatrix * normal);
            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            vViewPos = -mvPosition.xyz;
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          uniform vec3 uPrimary;
          uniform vec3 uSecondary;
          uniform vec3 uRim;
          varying vec3 vNormal;
          varying vec3 vViewPos;
          varying float vWave;

          void main() {
            vec3 viewDir = normalize(vViewPos);
            float fresnel = pow(1.0 - max(0.0, dot(viewDir, vNormal)), 2.6);
            vec3 interior = mix(uPrimary, uSecondary, 0.5 + vWave * 7.0) * 0.45;
            vec3 col = mix(interior, uRim, fresnel);
            float alpha = 0.28 + fresnel * 0.62;
            gl_FragColor = vec4(col, alpha);
          }
        `,
        transparent: true,
        depthWrite: false,
      });

      // Ambient orbital particles
      const pPositions = new Float32Array(PARTICLE_COUNT * 3);
      const pScales = new Float32Array(PARTICLE_COUNT);
      const pColors = new Float32Array(PARTICLE_COUNT * 3);

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const radius = 2.45 + ((i * 29) % 100) * 0.017;
        const theta = (i * 2.399963) % (Math.PI * 2);
        const phi = Math.acos(1 - (2 * (i + 0.5)) / PARTICLE_COUNT);

        pPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        pPositions[i * 3 + 1] = radius * Math.cos(phi);
        pPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

        pScales[i] = 0.5 + ((i * 11) % 10) * 0.1;
        const c = PALETTE[i % 3];
        pColors[i * 3] = c.r;
        pColors[i * 3 + 1] = c.g;
        pColors[i * 3 + 2] = c.b;
      }

      const pGeom = new THREE.BufferGeometry();
      pGeom.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
      pGeom.setAttribute('aScale', new THREE.BufferAttribute(pScales, 1));
      pGeom.setAttribute('aColor', new THREE.BufferAttribute(pColors, 3));

      const pMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
        },
        vertexShader: `
          attribute float aScale;
          attribute vec3 aColor;
          uniform float uTime;
          uniform float uPixelRatio;
          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            vColor = aColor;
            vec3 pos = position;
            pos.y += sin(uTime * 0.7 + position.x * 1.5) * 0.06;
            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_PointSize = (28.0 * aScale * uPixelRatio) / max(1.0, -mvPosition.z);
            vAlpha = 0.45 + 0.35 * sin(uTime * 1.5 + position.z * 2.0);
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            float d = length(gl_PointCoord - vec2(0.5));
            if (d > 0.5) discard;
            float glow = smoothstep(0.5, 0.05, d);
            gl_FragColor = vec4(vColor, glow * vAlpha);
          }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      return {
        nodePositions: positions,
        nodeScales: scales,
        lineGeometry: lGeom,
        lineMaterial: lMat,
        coreMaterial: cMat,
        particleGeometry: pGeom,
        particleMaterial: pMat,
      };
    }, []);

  // Initialize InstancedMesh matrices and colors once
  useEffect(() => {
    const instanced = nodesRef.current;
    if (!instanced) return;

    for (let i = 0; i < NODE_COUNT; i++) {
      _dummy.position.copy(nodePositions[i]);
      _dummy.scale.setScalar(nodeScales[i]);
      _dummy.updateMatrix();
      instanced.setMatrixAt(i, _dummy.matrix);
      instanced.setColorAt(i, PALETTE[i % PALETTE.length]);
    }
    instanced.instanceMatrix.needsUpdate = true;
    if (instanced.instanceColor) instanced.instanceColor.needsUpdate = true;
    instanced.computeBoundingSphere();

    return () => {
      lineGeometry.dispose();
      lineMaterial.dispose();
      coreMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
    };
  }, [
    nodePositions,
    nodeScales,
    lineGeometry,
    lineMaterial,
    coreMaterial,
    particleGeometry,
    particleMaterial,
  ]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const clampedDelta = Math.min(delta, 0.05);

    lineMaterial.uniforms.uTime.value = t;
    coreMaterial.uniforms.uTime.value = t;
    particleMaterial.uniforms.uTime.value = t;

    if (rootGroupRef.current) {
      // Smooth continuous rotation plus mouse-responsive tilt
      const targetRotX = pointerOffset.current.y * 0.34;
      const targetRotZ = -pointerOffset.current.x * 0.22;

      rootGroupRef.current.rotation.y += clampedDelta * 0.16;
      rootGroupRef.current.rotation.x = THREE.MathUtils.damp(
        rootGroupRef.current.rotation.x,
        targetRotX,
        4.2,
        clampedDelta,
      );
      rootGroupRef.current.rotation.z = THREE.MathUtils.damp(
        rootGroupRef.current.rotation.z,
        targetRotZ,
        4.2,
        clampedDelta,
      );
    }

    if (innerShellRef.current) {
      innerShellRef.current.rotation.y -= clampedDelta * 0.22;
      innerShellRef.current.rotation.x += clampedDelta * 0.08;
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += clampedDelta * 0.24;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.y -= clampedDelta * 0.19;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y -= clampedDelta * 0.05;
    }

    // Subtle per-node breathing pulse on instances without allocation
    const instanced = nodesRef.current;
    if (instanced) {
      for (let i = 0; i < NODE_COUNT; i++) {
        const pulse = 1 + Math.sin(t * 2.1 + i * 0.45) * 0.14;
        _tempVec.copy(nodePositions[i]);
        _dummy.position.copy(_tempVec);
        _dummy.scale.setScalar(nodeScales[i] * pulse);
        _dummy.updateMatrix();
        instanced.setMatrixAt(i, _dummy.matrix);
      }
      instanced.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      <group ref={rootGroupRef}>
        {/* Inner glowing neural core */}
        <mesh material={coreMaterial}>
          <icosahedronGeometry args={[1.1, 3]} />
        </mesh>

        {/* Geodesic cortical lattice */}
        <mesh ref={innerShellRef}>
          <icosahedronGeometry args={[1.56, 2]} />
          <meshStandardMaterial
            color="#2563EB"
            emissive="#1D4ED8"
            emissiveIntensity={0.45}
            wireframe
            transparent
            opacity={0.28}
            roughness={0.3}
            metalness={0.6}
          />
        </mesh>

        {/* Synaptic connection lines */}
        <lineSegments geometry={lineGeometry} material={lineMaterial} />

        {/* Instanced neural nodes */}
        <instancedMesh
          ref={nodesRef}
          args={[undefined, undefined, NODE_COUNT]}
          frustumCulled={false}
        >
          <sphereGeometry args={[0.042, 12, 12]} />
          <meshStandardMaterial
            roughness={0.18}
            metalness={0.75}
            emissive="#60A5FA"
            emissiveIntensity={0.75}
          />
        </instancedMesh>

        {/* Orbital metallic precision rings */}
        <mesh ref={ringOneRef} rotation={[Math.PI / 3, 0.35, 0]}>
          <torusGeometry args={[2.32, 0.012, 12, 110]} />
          <meshPhysicalMaterial
            color="#22D3EE"
            emissive="#0891B2"
            emissiveIntensity={0.4}
            metalness={0.85}
            roughness={0.18}
            clearcoat={1}
          />
        </mesh>

        <mesh ref={ringTwoRef} rotation={[-Math.PI / 4, -0.5, 0.4]}>
          <torusGeometry args={[2.5, 0.009, 12, 110]} />
          <meshPhysicalMaterial
            color="#8B5CF6"
            emissive="#6D28D9"
            emissiveIntensity={0.4}
            metalness={0.85}
            roughness={0.2}
            clearcoat={1}
          />
        </mesh>
      </group>

      {/* Outer floating ambient particles */}
      <points
        ref={particlesRef}
        geometry={particleGeometry}
        material={particleMaterial}
      />
    </group>
  );
}

export default function NeuralSphereCanvas({
  inView,
  isSoftwareGl,
  pointerOffset,
  onContextLost,
}: NeuralSphereCanvasProps) {
  return (
    <Canvas
      frameloop={inView ? 'always' : 'demand'}
      dpr={isSoftwareGl ? 1 : [1, 2]}
      camera={{ position: [0, 0, 6.2], fov: 44 }}
      gl={{
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.1,
      }}
      onCreated={({ gl }) => {
        gl.outputColorSpace = THREE.SRGBColorSpace;
        const canvas = gl.domElement;
        canvas.addEventListener(
          'webglcontextlost',
          (e) => {
            e.preventDefault();
            onContextLost();
          },
          false,
        );
      }}
    >
      <StudioEnvironment />

      {/* Three-point cinematic lighting: warm/cool contrast + cyan/violet accents */}
      <hemisphereLight args={['#38BDF8', '#090D16', 0.55]} />
      <directionalLight position={[5, 4, 5]} intensity={1.8} color="#EFF6FF" />
      <pointLight position={[-4, -3, 3]} intensity={2.2} color="#8B5CF6" distance={14} />
      <pointLight position={[3, 2, -4]} intensity={2.0} color="#22D3EE" distance={14} />
      <pointLight position={[0, -4, 2]} intensity={1.4} color="#2563EB" distance={12} />

      <NeuralNetworkAssembly pointerOffset={pointerOffset} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping={!isSoftwareGl}
        dampingFactor={0.05}
        rotateSpeed={0.55}
      />
    </Canvas>
  );
}
