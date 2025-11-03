'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Link from 'next/link';
import { menuItems } from '@/data/data';
import Image from 'next/image';

interface AboutPageProps {
  isOpen: boolean;
  onClose: () => void;
}

const AboutPage: React.FC<AboutPageProps> = ({ isOpen, onClose }) => {
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const contentLeftRef = useRef<HTMLDivElement>(null);
  const contentRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      // Disable body scroll
      document.body.style.overflow = 'hidden';
      
      const tl = gsap.timeline();
      
      // Set initial positions
      gsap.set(leftPanelRef.current, { yPercent: -100 });
      gsap.set(rightPanelRef.current, { yPercent: 100 });
      gsap.set(contentLeftRef.current, { opacity: 0, y: 50 });
      gsap.set(contentRightRef.current, { opacity: 0, y: 50 });

      // Animate in
      tl.to(leftPanelRef.current, {
        yPercent: 0,
        duration: 1,
        ease: 'power3.inOut',
      })
      .to(rightPanelRef.current, {
        yPercent: 0,
        duration: 1,
        ease: 'power3.inOut',
      }, '-=0.8')
      .to([contentLeftRef.current, contentRightRef.current], {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
      }, '-=0.4');
    } else {
      // Enable body scroll
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const handleClose = () => {
    const tl = gsap.timeline({
      onComplete: () => {
        onClose();
        document.body.style.overflow = 'auto';
      }
    });

    tl.to([contentLeftRef.current, contentRightRef.current], {
      opacity: 0,
      y: 50,
      duration: 0.5,
      ease: 'power2.in',
    })
    .to(leftPanelRef.current, {
      yPercent: -100,
      duration: 0.8,
      ease: 'power3.inOut',
    }, '-=0.3')
    .to(rightPanelRef.current, {
      yPercent: 100,
      duration: 0.8,
      ease: 'power3.inOut',
    }, '-=0.8');
  };

  if (!isOpen) return null;


  return (
    <div className="fixed inset-0 z-[9999] flex overflow-hidden">
      {/* Left Panel */}
      <div
        ref={leftPanelRef}
        className="w-1/2 h-full bg-[#f5f5f5] relative"
      >
        <div className="h-full flex flex-col overflow-y-auto">
          {/* Logo */}
         <Image
                   src="/images/logo-black.png"
                   alt="Logo image"
                   width={150}
                   height={36}
                   className="object-contain w-[150px] h-[36px] m-8"
                 />

          {/* Menu Items */}
          <div ref={contentLeftRef} className="flex-1 flex flex-col justify-center px-8 lg:px-12 pb-12">
            {menuItems.map((item) => (
              <Link
                key={item.number}
                href={item.href}
                className="group flex items-center justify-between py-4 lg:py-6 border-b border-gray-300 hover:border-black transition-all duration-300"
                onClick={handleClose}
              >
                <div className="flex items-center gap-4 lg:gap-8">
                  <span className="text-xs lg:text-sm text-gray-500 min-w-[30px]">
                    {item.number}
                  </span>
                  <span className="text-3xl lg:text-5xl xl:text-6xl font-bold group-hover:translate-x-2 lg:group-hover:translate-x-4 transition-transform duration-300">
                    {item.name}
                  </span>
                </div>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="group-hover:translate-x-2 transition-transform duration-300 flex-shrink-0"
                >
                  <path
                    d="M5 12H19M19 12L12 5M19 12L12 19"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div
        ref={rightPanelRef}
        className="w-1/2 h-full bg-white relative"
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-8 lg:top-12 right-8 lg:right-12 w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors duration-300 z-10"
          aria-label="Close"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18 6L6 18M6 6L18 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Contact Info */}
        <div ref={contentRightRef} className="h-full flex flex-col justify-center px-8 lg:px-12 xl:px-20 overflow-y-auto py-20">
          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-12 lg:mb-16">
            Get In Touch
          </h2>

          <div className="space-y-8 lg:space-y-12">
            {/* Phone */}
            <div>
              <p className="text-xs lg:text-sm text-gray-500 mb-2">Phone</p>
              <a
                href="tel:+12345678910"
                className="text-xl lg:text-2xl font-medium hover:text-gray-600 transition-colors"
              >
                +4 (234) 567 8910
              </a>
            </div>

            {/* Email */}
            <div>
              <p className="text-xs lg:text-sm text-gray-500 mb-2">Email</p>
              <a
                href="mailto:hello@gmail.com"
                className="text-xl lg:text-2xl font-medium hover:text-gray-600 transition-colors break-all"
              >
                hello@gmail.com
              </a>
            </div>

            {/* Address */}
            <div>
              <p className="text-xs lg:text-sm text-gray-500 mb-2">Address</p>
              <p className="text-xl lg:text-2xl font-medium leading-relaxed">
                602 Elgin St. Celina, Delaware 1009
              </p>
            </div>

            {/* Social Media */}
            <div>
              <p className="text-xs lg:text-sm text-gray-500 mb-4">Follow us</p>
              <div className="flex gap-3 lg:gap-4">
                {/* Dribbble/Globe */}
                <a
                  href="#"
                  className="w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center border border-gray-300 rounded-full hover:bg-black hover:text-white hover:border-black transition-all duration-300"
                  aria-label="Website"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </a>
                
                {/* Twitter/X */}
                <a
                  href="#"
                  className="w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center border border-gray-300 rounded-full hover:bg-black hover:text-white hover:border-black transition-all duration-300"
                  aria-label="Twitter"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                
                {/* Instagram */}
                <a
                  href="#"
                  className="w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center border border-gray-300 rounded-full hover:bg-black hover:text-white hover:border-black transition-all duration-300"
                  aria-label="Instagram"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;