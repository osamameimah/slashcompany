// components/AIBackground/AIBackground.jsx
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import styles from './AIBackground.module.css';

const ParticleSystem = () => {
  const points = useRef();
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 2000; i++) {
      const x = (Math.random() - 0.5) * 30;
      const y = (Math.random() - 0.5) * 30;
      const z = (Math.random() - 0.5) * 30;
      temp.push(x, y, z);
    }
    return new Float32Array(temp);
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (points.current) {
      points.current.rotation.x = Math.sin(time / 4) * 0.2;
      points.current.rotation.y = Math.sin(time / 2) * 0.2;
    }
  });

  return (
    <Points ref={points} positions={particles} stride={3}>
      <PointMaterial
        transparent
        color="#0984e3"
        size={0.1}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
};

const AIBackground = () => {
  return (
    <div className={styles.container}>
      <Canvas camera={{ position: [0, 0, 15] }}>
        <ParticleSystem />
      </Canvas>
    </div>
  );
};

export default AIBackground;