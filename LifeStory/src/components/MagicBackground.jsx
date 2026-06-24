import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PointMaterial, Points } from '@react-three/drei';
import * as THREE from 'three';

function ParticleSwarm() {
  const ref = useRef();
  
  // Create random points for fluid-like particles
  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(3000 * 3);
    const colors = new Float32Array(3000 * 3);
    const color = new THREE.Color();
    
    // Light theme magical colors
    const palette = ['#C5A059', '#9CAF88', '#6B7A8F', '#E1C588']; // Antique Gold, Sage, Indigo, Lighter Gold

    for (let i = 0; i < 3000; i++) {
      const x = (Math.random() - 0.5) * 40;
      const y = (Math.random() - 0.5) * 40;
      const z = (Math.random() - 0.5) * 40;
      positions.set([x, y, z], i * 3);
      
      color.set(palette[Math.floor(Math.random() * palette.length)]);
      colors.set([color.r, color.g, color.b], i * 3);
    }
    return [positions, colors];
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.y = Math.sin(time / 4) * 0.1;
      ref.current.rotation.z = Math.cos(time / 6) * 0.05;
      
      // Fluid-like slow drift
      ref.current.position.y = Math.sin(time / 5) * 1.5;
    }
  });

  return (
    <Points ref={ref} positions={positions} colors={colors} stride={3}>
      <PointMaterial 
        transparent 
        vertexColors 
        size={0.06} 
        sizeAttenuation={true} 
        depthWrite={false}
        opacity={0.6}
        blending={THREE.NormalBlending}
      />
    </Points>
  );
}

function FaintBooks() {
  const books = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 15 - 15 // Deep background
      ],
      rotation: [
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      ],
      // Book-like proportions: width, height, depth
      scale: [
        Math.random() * 0.5 + 0.8,  
        Math.random() * 1.0 + 1.5,
        Math.random() * 0.2 + 0.2
      ],
      color: ['#C5A059', '#F4EFEB', '#E6E0D4', '#2A4B7C'][Math.floor(Math.random() * 4)],
      speed: Math.random() * 0.2 + 0.05
    }));
  }, []);

  const groupRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        child.rotation.y += books[i].speed * 0.01;
        child.rotation.x += books[i].speed * 0.005;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {books.map((book, i) => (
        <mesh key={i} position={book.position} rotation={book.rotation} scale={book.scale}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial 
            color={book.color} 
            transparent 
            opacity={0.05} 
            blending={THREE.AdditiveBlending}
            wireframe={Math.random() > 0.8}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function MagicBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none w-full h-full" style={{ background: 'transparent' }}>
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }} dpr={[1, 1.5]}>
        <ambientLight intensity={1} />
        {/* Floating dust/particles */}
        <ParticleSwarm />
        {/* Faint 3D book models rotating slowly in the deep background */}
        <FaintBooks />
      </Canvas>
    </div>
  );
}
