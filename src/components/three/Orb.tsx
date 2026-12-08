import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import {
  MathUtils,
  type Group,
  type Mesh,
  type Points as ThreePoints,
} from "three";

function ParticleField() {
  const pointsRef = useRef<ThreePoints>(null);

  const positions = useMemo(() => {
    const count = 1800;
    const values = new Float32Array(count * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const horizontalRadius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const radius = 2.4 + (((i * 37) % 101) / 100) * 2.2;

      values[i * 3] = radius * horizontalRadius * Math.cos(theta);
      values[i * 3 + 1] = radius * y;
      values[i * 3 + 2] = radius * horizontalRadius * Math.sin(theta);
    }

    return values;
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;

    pointsRef.current.rotation.y += delta * 0.025;
    pointsRef.current.rotation.x = MathUtils.lerp(
      pointsRef.current.rotation.x,
      state.pointer.y * 0.08,
      delta,
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#60A5FA"
        size={0.018}
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function OrbMesh() {
  const groupRef = useRef<Group>(null);
  const meshRef = useRef<Mesh>(null);
  const ringOneRef = useRef<Mesh>(null);
  const ringTwoRef = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = MathUtils.lerp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.2,
        delta * 2,
      );

      groupRef.current.rotation.y = MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.3,
        delta * 2,
      );
    }

    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.2;
      meshRef.current.rotation.z += delta * 0.1;
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.x += delta * 0.12;
      ringOneRef.current.rotation.z += delta * 0.08;
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.y -= delta * 0.1;
      ringTwoRef.current.rotation.x += delta * 0.06;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.3} rotationIntensity={0.2} floatIntensity={0.35}>
        <mesh ref={meshRef} scale={1.25}>
          <icosahedronGeometry args={[1, 5]} />
          <MeshDistortMaterial
            color="#2563EB"
            roughness={0.16}
            metalness={0.65}
            distort={0.3}
            speed={1.4}
          />
        </mesh>

        <mesh scale={1.4}>
          <sphereGeometry args={[1, 48, 48]} />
          <meshBasicMaterial
            color="#3B82F6"
            transparent
            opacity={0.08}
            depthWrite={false}
          />
        </mesh>

        <mesh ref={ringOneRef} rotation={[1.1, 0.3, 0]}>
          <torusGeometry args={[1.75, 0.012, 12, 160]} />
          <meshStandardMaterial
            color="#93C5FD"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        <mesh ref={ringTwoRef} rotation={[0.4, 1.2, 0.7]}>
          <torusGeometry args={[2.05, 0.009, 12, 160]} />
          <meshStandardMaterial
            color="#2563EB"
            metalness={0.7}
            roughness={0.25}
          />
        </mesh>

        <Sparkles
          count={90}
          scale={4.8}
          size={2}
          speed={0.35}
          opacity={0.7}
          color="#60A5FA"
        />
      </Float>
    </group>
  );
}

function Orb() {
  return (
    <div className="h-full min-h-[450px] w-full">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 5, 3]} intensity={2.5} />
        <pointLight position={[-3, -2, 2]} intensity={2.5} color="#93C5FD" />

        <ParticleField />
        <OrbMesh />
      </Canvas>
    </div>
  );
}

export default Orb;
