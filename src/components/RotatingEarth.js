// src/components/RotatingEarth.js

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';

const RotatingEarth = ({ position, scale }) => {
  const group = useRef();
  // Model textures are WebP-compressed (no Draco geometry compression, so no decoder needed)
  const { scene } = useGLTF('/assets/little_planet_earth.glb');

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = clock.getElapsedTime() * 0.1; // Slow rotation
    }
  });

  return <primitive ref={group} object={scene} position={position} scale={scale} />;
};

useGLTF.preload('/assets/little_planet_earth.glb');

export default RotatingEarth;
