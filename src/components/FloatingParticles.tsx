'use client';

import React, { useEffect, useRef } from 'react';

export default function FloatingParticles() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const symbols = ["❤️", "🌸", "💖", "✈️", "🌹", "✨", "💌"];

    const spawnParticle = () => {
      if (document.hidden) return;

      const particle = document.createElement("div");
      particle.className = "floating-particle";
      
      // Random symbol
      particle.innerText = symbols[Math.floor(Math.random() * symbols.length)];
      
      // Random position & size
      const size = Math.floor(Math.random() * 20) + 12; // 12px to 32px
      particle.style.fontSize = `${size}px`;
      particle.style.left = `${Math.random() * 100}vw`;
      
      // Random velocity & delay
      const duration = Math.random() * 6 + 6; // 6s to 12s
      particle.style.animationDuration = `${duration}s`;
      
      // Add to container
      container.appendChild(particle);
      
      // Remove after completion
      const timer = setTimeout(() => {
        particle.remove();
      }, duration * 1000);

      // Store timer reference in the element to clean up if unmounted early
      (particle as any)._cleanupTimer = timer;
    };

    const intervalId = setInterval(spawnParticle, 800);

    return () => {
      clearInterval(intervalId);
      // Clean up any remaining particles
      if (container) {
        const children = Array.from(container.children);
        children.forEach((child: any) => {
          if (child._cleanupTimer) {
            clearTimeout(child._cleanupTimer);
          }
          child.remove();
        });
      }
    };
  }, []);

  return <div ref={containerRef} id="particles-container" />;
}
