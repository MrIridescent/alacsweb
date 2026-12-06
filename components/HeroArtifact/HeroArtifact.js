
'use client';

import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';
import { TextureLoader } from 'three';

function Artifact() {
  const ref = useRef();
  const texture = useLoader(TextureLoader, '/art/hero.jpg');

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group ref={ref}>
      <mesh>
        <boxGeometry args={[1.1, 1.1, 0.1]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[0, 0, 0.06]}>
        <planeGeometry args={[1, 1]} />
        <meshStandardMaterial map={texture} />
      </mesh>
    </group>
  );
}

export default function HeroArtifact() {
  const reduce = useReducedMotion();

  if (reduce) {
    return <Image src="/art/hero.jpg" alt="Hero Artifact" width={500} height={500} />;
  }

  return (
    <div className="artifact-scene">
      <Canvas>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} />
        <Artifact />
      </Canvas>
    </div>
  );
}