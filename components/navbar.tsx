"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import AboutPage from "./about";

export const Navbar = () => {
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  return (
    <header className="bg-[#121314] flex justify-center relative">
      <div className=" z-[1] w-[1600px] h-[80px]  flex items-center justify-between px-[18px] py-[12px]">
        <Image
          src="/images/logo-white.png"
          alt="Logo image"
          width={150}
          height={36}
          className="object-contain"
        />

        <div className="flex items-center gap-6 text-white">
          <Link
            href="#"
            className="text-[15px] font-semibold text-white email-link"
          >
            hello@aleric.com
          </Link>

          <button
            className="w-[122px] h-[43px] flex items-center justify-center gap-3 border border-gray-500 px-[16px] py-[10px] rounded-full hover:bg-white hover:text-black transition-all duration-300"
            aria-label="Menu"
            onClick={() => setIsAboutOpen(true)}
          >
            <svg
              width="24"
              height="8"
              viewBox="0 0 24 8"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="10" width="14" height="2" fill="currentColor" />
              <rect y="6" width="24" height="2" fill="currentColor" />
            </svg>

            <span className="text-[16px] font-medium">MENU</span>
          </button>
        </div>
      </div>
      <div className="absolute inset-0 bg-black/20"></div>
       <AboutPage
        isOpen={isAboutOpen} 
        onClose={() => setIsAboutOpen(false)} 
      />
    </header>
    
  );
};
