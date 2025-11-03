"use client";

import Image from "next/image";
import React, { useState } from "react";
import { ScrollColorText } from "@/animations/scrolltext";
import { collections } from "@/data/data";

export default function Hoverimage() {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setMousePosition({
      x: e.clientX,
      y: e.clientY,
    });
  };

  return (
    <section className="flex flex-col items-center justify-center pt-[150px] pb-[150px]">
      <div className="container mx-auto px-4">
        {/* First side */}
        <div className="mb-[100px] pb-[70px] ">
          <div className="max-w-[1320px] mx-auto flex justify-between items-end gap-8">
            {/* Left - About Me Button */}
            <div className="flex items-end">
              <button className="relative text-[14px] font-[500] h-[35px] w-[112px] tracking-wider group">
                <span className="relative z-10">EXPERTISE</span>
                <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-black"></span>
                <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-black"></span>
                <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-black"></span>
                <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-black"></span>
              </button>
            </div>

            {/* Center - Main Text */}
            <div className="flex flex-col justify-end max-w-[746px]">
              <ScrollColorText
                className="text-[120px] font-[500] tracking-tight leading-[108px] mb-10"
                startColor="#92400e"
                endColor="#000000"
              >
                <h1>
                  EMMA
                  <br />
                  MITCHELL
                </h1>
              </ScrollColorText>

              <ScrollColorText
                className="text-[26px] leading-[36px]"
                startColor="#c3855eff"
                endColor="#000000"
              >
                <p>[ The Projects I've Been Primarily Focused On Lately. ]</p>
              </ScrollColorText>
            </div>

            {/* Right - 3D Sphere */}
            <div className="flex items-end flex-shrink-0">
              <Image
                src="/images/shape.png"
                alt="shape"
                width={150}
                height={150}
                className="w-[150px] h-[150px] object-contain brightness-10"
                priority
              />
            </div>
          </div>
        </div>

        {/* Second side - Collections with hover image */}
        <div className="pl-110 relative">
          {collections.map((collection, index) => (
            <div
              key={index}
              className="border-b w-[966px] border-gray-300 py-16 group cursor-pointer hover:border-orange-400 hover:border-b-2 transition-all duration-300"
              onMouseEnter={() => setHoveredItem(index)}
              onMouseLeave={() => setHoveredItem(null)}
              onMouseMove={handleMouseMove}
            >
              <div className="max-w-7xl mx-auto px-8 lg:px-16 flex items-center justify-between">
                <div className="flex items-start lg:items-center gap-8 lg:gap-24">
                  {/* Year */}
                  <span
                    className={`text-sm font-normal pt-2 lg:pt-0 min-w-[50px] transition-all duration-300 ${
                      hoveredItem !== null && hoveredItem !== index
                        ? "text-[#b7ab98] opacity-50"
                        : "text-gray-800"
                    }`}
                  >
                    {collection.year}
                  </span>

                  {/* Title and Categories */}
                  <div>
                    <h2
                      className={`text-4xl sm:text-5xl lg:text-6xl font-serif mb-1 transition-all duration-300 ${
                        hoveredItem !== null && hoveredItem !== index
                          ? "text-[#b7ab98] opacity-50"
                          : "text-gray-900"
                      }`}
                    >
                      {collection.title}
                    </h2>
                    <p
                      className={`text-xs tracking-[0.15em] uppercase font-light transition-all duration-300 ${
                        hoveredItem !== null && hoveredItem !== index
                          ? "text-[#b7ab98] opacity-50"
                          : "text-gray-700"
                      }`}
                    >
                      {collection.categories}
                    </p>
                  </div>
                </div>

                {/* Arrow */}
                <div
                  className={`group-hover:-rotate-30 transition-all duration-500 ${
                    hoveredItem !== null && hoveredItem !== index
                      ? "text-[#b7ab98] opacity-50"
                      : "text-gray-900"
                  }`}
                >
                  <svg
                    width="32"
                    height="24"
                    viewBox="0 0 32 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 12H30M30 12L20 2M30 12L20 22"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          ))}

          {/* Floating Image that follows cursor */}
          {hoveredItem !== null && (
            <div
              className="fixed pointer-events-none z-50 transition-opacity duration-300"
              style={{
                left: `${mousePosition.x + 20}px`,
                top: `${mousePosition.y + 20}px`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <Image
                src={collections[hoveredItem].url}
                alt={collections[hoveredItem].title}
                width={300}
                height={400}
                className="w-[300px] h-[400px] object-cover rounded-lg shadow-2xl"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
