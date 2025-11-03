'use client';

import { useEffect, useRef, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollMoveProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export default function ScrollMove({
  children,
  speed = 0.5,
  className = '',
}: ScrollMoveProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const element = elementRef.current;
    
    if (!container || !element) return;

    const containerHeight = container.offsetHeight;
    const elementHeight = element.offsetHeight;
    
    const maxMove = containerHeight - elementHeight;

    gsap.fromTo(
      element,
      { y: 0 },
      {
        y: maxMove * speed,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top bottom', 
          scrub: 1,           
          invalidateOnRefresh: true,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [speed]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <div ref={elementRef}>
        {children}
      </div>
    </div>
  );
}

