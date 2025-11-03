"use client";
import { images } from "@/data/data";
import React, { useState } from "react";

const AccordionGallery = () => {
  const [activePanel, setActivePanel] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hoveredImage !== null) {
      const rect = e.currentTarget.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  return (
    <section className="bg-[#040404] flex flex-col items-center justify-center pt-20 pb-[200px]">
      <div className="container mx-auto px-10">
        <div className="w-full flex justify-between pr-8 py-20">
          <span className="uppercase text-[#57534b] text-[15px] font-[500]">
            scroll to explore
          </span>
          <span className="uppercase text-white text-[15px] font-[500]">
            Selected Case Studies (04)
          </span>
        </div>

        <div className="flex w-full overflow-hidden gap-8">
          {images.map((image) => (
            <div
              key={image.id}
              className={`relative  h-[615px] flex-grow bg-cover bg-center cursor-pointer transition-all duration-500 ease-in-out rounded-lg ${
                activePanel === image.id ? "flex-grow-[4]" : "flex-grow"
              }`}
              onMouseEnter={() => {
                setActivePanel(image.id);
                setHoveredImage(image.id);
              }}
              onMouseLeave={() => {
                setActivePanel(null);
                setHoveredImage(null);
              }}
              onMouseMove={handleMouseMove}
              style={{ backgroundImage: `url(${image.url})` }}
            >
              {/* Follow button */}
              {hoveredImage === image.id && (
                <button
                  className="absolute w-32 h-32 bg-black text-white text-sm font-semibold rounded-full shadow-lg pointer-events-none transition-transform duration-75 flex items-center justify-center"
                  style={{
                    left: `${mousePos.x}px`,
                    top: `${mousePos.y}px`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  View Demo
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AccordionGallery;