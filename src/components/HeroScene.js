// src/components/HeroScene.js
// The 3D background for the home hero. Kept in its own file so three.js is
// loaded as a separate chunk and doesn't block the rest of the page.

import React, { Suspense, lazy } from 'react';
import styled from 'styled-components';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';

const RotatingEarth = lazy(() => import('./RotatingEarth'));

const CloudScene = styled(Canvas)`
  position: absolute !important;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
`;

const HeroScene = ({ showEarth, isLaptopWidth }) => {
  const earthScale = isLaptopWidth ? 0.017 : 0.025; // Slightly larger on mobile
  const earthPosition = isLaptopWidth ? [0, -1, -8] : [0, -1.5, -6];

  return (
    // Cap pixel ratio so high-DPI phones don't render 3x the pixels
    <CloudScene camera={{ position: [0, 0, 15], fov: 50 }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 10]} intensity={1} />

      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade />

      {showEarth && (
        <Suspense fallback={null}>
          <RotatingEarth position={earthPosition} scale={earthScale} />
        </Suspense>
      )}

      {/* Only allow dragging on wide screens */}
      {isLaptopWidth && showEarth && <OrbitControls enableZoom={false} autoRotate={false} />}
    </CloudScene>
  );
};

export default HeroScene;
