'use client';

import React, { useEffect, useRef, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollColorTextProps {
  children: ReactNode;
  className?: string;
  startColor?: string;
  endColor?: string;
}

 export const ScrollColorText: React.FC<ScrollColorTextProps> = ({ 
  children, 
  className = "",
  startColor = "#ffffff", // White
  endColor = "#92400e"    // Brown
}) => {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    // Color change animation on scroll
    gsap.to(textRef.current, {
      scrollTrigger: {
        trigger: textRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        scrub: 1, // Smooth scroll effect - automatically reverses
        markers: false, // Set true to see scroll points
      },
      color: endColor,
      ease: 'none',
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [endColor]);

  return (
    <div 
      ref={textRef} 
      className={className}
      style={{ color: startColor }}
    >
      {children}
    </div>
  );
};

