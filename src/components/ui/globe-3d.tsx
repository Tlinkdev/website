import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

const GlobeContent = () => {
  const globeRef = useRef<THREE.Group>(null);
  
  // Create random connection points
  const connections = useMemo(() => {
    const points: THREE.Vector3[][] = [];
    for (let i = 0; i < 20; i++) {
      const start = new THREE.Vector3().setFromSphericalCoords(
        2,
        Math.random() * Math.PI,
        Math.random() * 2 * Math.PI
      );
      const end = new THREE.Vector3().setFromSphericalCoords(
        2,
        Math.random() * Math.PI,
        Math.random() * 2 * Math.PI
      );
      
      // Calculate mid point for curve
      const mid = start.clone().lerp(end, 0.5).multiplyScalar(1.5);
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      points.push(curve.getPoints(20));
    }
    return points;
  }, []);

  useFrame((state) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += 0.005;
    }
  });

  return (
    <group ref={globeRef}>
      {/* The Globe */}
      <Sphere args={[2, 64, 64]}>
        <meshStandardMaterial 
          color="#1e293b" 
          wireframe 
          transparent 
          opacity={0.3} 
        />
      </Sphere>
      
      {/* Inner Glow */}
      <Sphere args={[1.9, 32, 32]}>
        <meshBasicMaterial 
          color="#2563eb" 
          transparent 
          opacity={0.1} 
        />
      </Sphere>

      {/* Connections */}
      {connections.map((points, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={points.length}
              array={new Float32Array(points.flatMap(p => [p.x, p.y, p.z]))}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#2dd4bf" transparent opacity={0.4} linewidth={1} />
        </line>
      ))}

      {/* Points */}
      {Array.from({ length: 50 }).map((_, i) => (
        <mesh 
          key={i} 
          position={new THREE.Vector3().setFromSphericalCoords(
            2,
            Math.random() * Math.PI,
            Math.random() * 2 * Math.PI
          )}
        >
          <sphereGeometry args={[0.02, 16, 16]} />
          <meshBasicMaterial color="#2dd4bf" />
        </mesh>
      ))}
    </group>
  );
};

export const Globe3D = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`h-[400px] w-full ${className}`}>
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <GlobeContent />
        </Float>
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
};
