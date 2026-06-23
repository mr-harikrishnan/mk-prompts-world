'use client';

import React, { useEffect, useRef, useState } from 'react';

interface LandingScreenProps {
  onEnter: () => void;
}

export default function LandingScreen({ onEnter }: LandingScreenProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const airplaneRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [fade, setFade] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const mapPath = pathRef.current;
    const airplaneNode = airplaneRef.current;
    const svg = svgRef.current;

    if (!mapPath || !airplaneNode || !svg) return;

    let pathLength = 0;
    try {
      pathLength = mapPath.getTotalLength();
    } catch (e) {
      console.warn("Could not retrieve path length", e);
      return;
    }

    let progress = 0;
    const speed = 0.0025; // Speed multiplier
    let animFrameId: number;

    const animateFlight = () => {
      progress += speed;
      if (progress > 1) {
        progress = 0;
      }

      const currentLength = progress * pathLength;
      const point = mapPath.getPointAtLength(currentLength);
      
      // Get direction/rotation
      const nextLength = Math.min(currentLength + 2, pathLength);
      const nextPoint = mapPath.getPointAtLength(nextLength);
      const angle = (Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x) * 180) / Math.PI;

      // Convert viewBox coordinate percentages to parent client width/height
      const rect = svg.getBoundingClientRect();
      
      // SVG viewbox is 1000 x 500
      const scaleX = rect.width / 1000;
      const scaleY = rect.height / 500;

      // Position airplane relative to SVG origin
      const xPos = point.x * scaleX;
      const yPos = point.y * scaleY;

      // Offset airplane-node to center it
      airplaneNode.style.opacity = progress < 0.05 || progress > 0.95 ? '0' : '1';
      airplaneNode.style.transform = `translate(${xPos - 22}px, ${yPos - 22}px) rotate(${angle}deg)`;

      animFrameId = requestAnimationFrame(animateFlight);
    };

    // Start loop after a tiny delay
    const startTimeout = setTimeout(() => {
      animFrameId = requestAnimationFrame(animateFlight);
    }, 500);

    return () => {
      clearTimeout(startTimeout);
      if (animFrameId) {
        cancelAnimationFrame(animFrameId);
      }
    };
  }, []);

  const handleEnterClick = () => {
    setFade(true);
    // Wait for the transition to finish, then call onEnter and hide intro screen to release resources
    setTimeout(() => {
      setVisible(false);
      onEnter();
    }, 800);
  };

  if (!visible) return null;

  return (
    <section 
      id="intro-screen" 
      className={fade ? 'fade-out' : ''}
    >
      {/* Starry & Grid Overlay */}
      <div className="stars-overlay"></div>
      <div className="grid-overlay"></div>
      
      <div className="intro-visual">
        {/* World Map SVG Outline */}
        <svg 
          ref={svgRef}
          className="world-map-svg" 
          viewBox="0 0 1000 500" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            ref={pathRef}
            className="map-path" 
            d="M 150,150 Q 300,100 450,220 T 850,200" 
            fill="none" 
            stroke="rgba(255, 107, 107, 0.15)" 
            strokeWidth="2" 
            strokeDasharray="8 4" 
          />
          {/* Floating dots/nodes representing cities */}
          <circle cx="150" cy="150" r="4" className="city-node origin" />
          <circle cx="850" cy="200" r="4" className="city-node destination" />
        </svg>

        {/* Airplane flying SVG */}
        <div ref={airplaneRef} className="airplane-container" id="airplane-node">
          <svg className="airplane-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 16V14L13 9V3.5C13 2.67 12.33 2 11.5 2C10.67 2 10 2.67 10 3.5V9L2 14V16L10 13.5V19L8 20.5V22L11.5 21L15 22V20.5L13 19V13.5L21 16Z" fill="url(#plane-grad)"/>
            <defs>
              <linearGradient id="plane-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ff758f" />
                <stop offset="100%" stopColor="#ff7eb3" />
              </linearGradient>
            </defs>
          </svg>
          <div className="airplane-glow"></div>
        </div>
      </div>

      <div className="intro-content">
        <div className="brand-badge">MK LOVE ART</div>
        <h1 className="intro-title">Welcome to <br/><span className="gradient-text">MK PROMPTS WORLD</span></h1>
        <p className="intro-subtitle">Explore a universe of romantic AI art, long-distance stories, aesthetic designs & 4K realistic prompts.</p>
        <button id="enter-btn" className="glowing-btn" onClick={handleEnterClick}>
          <span>Enter World</span>
          <svg className="arrow-icon" viewBox="0 0 24 24" width="20" height="20">
            <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </svg>
        </button>
      </div>
    </section>
  );
}
