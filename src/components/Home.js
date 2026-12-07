// src/components/Home.js

import React, { useEffect, useState, Suspense, lazy } from 'react';
import styled, { keyframes } from 'styled-components';

// Animation Keyframes for Fade-In Effect
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// Styled Components

const FullWidthContainer = styled.div`
  width: 100%;
  height: calc(var(--vh, 1vh) * 100); /* Use the custom vh variable */
  min-height: 100vh; /* Ensure the container covers the viewport height */
  position: relative;
  background: radial-gradient(circle, #1a237e, #0d0d0d); /* Space gradient */
  overflow: hidden; /* Prevent content overflow */

  /* Apply specific styling for phones */
  @media (max-width: 768px) {
    height: auto; /* Let height be dictated by content */
    min-height: calc(100vh - env(safe-area-inset-bottom)); /* Account for navigation bar */
  }
`;

const CenteredContent = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  z-index: 1;
  padding: 0 20px;
  width: 100%;
  max-width: 1200px;
`;

const HomeTitle = styled.h1`
  font-family: var(--font-sans);
  font-size: 80px;
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.1;
  color: #fff; /* Bright white text */
  margin-bottom: 20px;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.8); /* Darker box shadow for contrast */
  transition: transform 0.3s ease;
  opacity: 0; /* Start hidden */
  animation: ${fadeIn} 1s ease-out 1s forwards; /* Animation starts after 1s */

  &:hover {
    transform: scale(1.05);
    color: #90caf9; /* Light blue on hover */
  }

  @media (max-width: 1200px) {
    font-size: 60px;
  }

  @media (max-width: 768px) {
    font-size: 48px;
  }

  @media (max-width: 480px) {
    font-size: 36px;
  }
`;

const HomeDescription = styled.p`
  font-family: var(--font-sans);
  font-size: 24px;
  line-height: 1.5;
  color: #fff; /* Bright white for readability */
  text-shadow: 2px 2px 6px rgba(0, 0, 0, 0.8); /* Darker box shadow for contrast */
  max-width: 850px;
  margin: 0 auto;
  opacity: 0; /* Start hidden */
  animation: ${fadeIn} 1s ease-out 1.5s forwards; /* Animation starts 1.5s after page load */

  @media (max-width: 1200px) {
    font-size: 20px;
  }

  @media (max-width: 768px) {
    font-size: 18px;
  }

  @media (max-width: 480px) {
    font-size: 16px;
  }
`;

// The 3D scene (three.js) is loaded as a separate chunk
const HeroScene = lazy(() => import('./HeroScene'));

// Debounce function to limit the rate at which a function can fire.
const debounce = (func, wait) => {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
};

const Home = () => {
  const [isLaptopWidth, setIsLaptopWidth] = useState(true);
  const [showEarth, setShowEarth] = useState(false);

  useEffect(() => {
    // Function to set the --vh CSS variable
    const setViewportHeight = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    };

    // Function to check and set isLaptopWidth
    const checkWidth = () => {
      setIsLaptopWidth(window.innerWidth > 1200);
    };

    // Initial setup
    setViewportHeight();
    checkWidth();

    // Debounced event listeners for resize
    const handleResize = debounce(() => {
      setViewportHeight();
      checkWidth();
    }, 200);

    window.addEventListener('resize', handleResize);

    // Cleanup event listeners on unmount
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    // Introduce a delay before showing the Earth to prioritize stars
    const timer = setTimeout(() => {
      setShowEarth(true);
    }, 1000); // 1-second delay

    return () => clearTimeout(timer);
  }, []);

  return (
    <FullWidthContainer>
      {/* 3D Scene */}
      <Suspense fallback={null}>
        <HeroScene showEarth={showEarth} isLaptopWidth={isLaptopWidth} />
      </Suspense>

      {/* Text Content */}
      <CenteredContent>
        <HomeTitle>Welcome to MSI!</HomeTitle>
        <HomeDescription>
          Malaysian Student Initiative aims to empower students by providing resources, information,
          and opportunities to achieve academic and career success.
        </HomeDescription>
      </CenteredContent>
    </FullWidthContainer>
  );
};

export default Home;
