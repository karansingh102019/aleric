import Image from "next/image";
import React from "react";
import ScrollMove from "../animations/ScrollMove";
import { ScrollColorText } from "@/animations/scrolltext";

export default function EmmaHero() {
  return (
    <section className="flex flex-col items-center justify-center pt-[150px] pb-[150px]">
      <div className="container mx-auto px-4">
        {/* First side */}
        <div className="mb-[100px] pb-[70px] border-b border-gray-300">
          <div className="max-w-[1320px] mx-auto flex justify-between items-end gap-8">
            {/* Left - About Me Button */}
            <div className="flex items-end">
              <button className="relative text-[14px] font-[500] h-[35px] w-[112px] tracking-wider group">
                <span className="relative z-10">ABOUT ME</span>
                {/* Top left corner */}
                <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-black"></span>
                {/* Bottom right corner */}
                <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-black"></span>
                {/* Top right corner */}
                <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-black"></span>
                {/* Bottom left corner */}
                <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-black"></span>
              </button>
            </div>

            {/* Center - Main Text */}
            <div className="flex flex-col justify-end max-w-[746px]">
              <ScrollColorText
                className="text-[120px] font-[500] tracking-tight leading-[108px] mb-4"
                startColor="#92400e"
                endColor="#000000"
              >
                <h1>
                  EMMA
                  <br />
                  MITCHELL
                </h1>
              </ScrollColorText>

              {/* Description - White to Brown on scroll down */}
              <ScrollColorText
                className="text-[26px] leading-[36px]"
                startColor="#c3855eff"
                endColor="#000000"
              >
                <p>
                  I have expanded in comparis on for faced here with an open
                  <br />
                  form in a state of phase transition.
                </p>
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

        {/* Second side */}
        <div className="py-20">
          <div className="max-w-[1320px] mx-auto flex items-start justify-between gap-20">
            {/* Left - Photographer Image 1 */}
            <div className="flex-shrink-0">
              <Image
                src="/images/thumb.jpg"
                alt="Photographer"
                width={415}
                height={487}
                className="w-[415px] h-[487px] object-cover"
              />
            </div>

            {/* Center - Text and Stats */}
            <div className="flex-1 max-w-[500px] pt-8">
              {/* Description Text */}
              <p className="text-black-700 text-[18px] leading-[28px] mb-16">
                Photography was always my passion and my hobby, so after working
                several different jobs I decided to pursue my profession as a
                hobby of my life. Now people, crossing their would having seen
                part of the photographs I create and hearing their reactions,
                life before direct those Richard Avedon s initials. Keep
                photographs.
              </p>

              {/* Stats */}
              <div className="flex items-start gap-10">
                {/* Years */}
                <div>
                  <div className="text-[20px] text-gray-900 font-medium tracking-wider">
                    Years
                  </div>
                  <div className="text-[70px] font-semibold leading-none mb-1">
                    17<span className="text-[36px]">+</span>
                  </div>
                </div>

                {/* Divider Line */}
                <div className="w-[1.5px] h-40  bg-red-300 -rotate-20 -translate-y-4"></div>

                {/* People */}
                <div>
                  <div className="text-[20px] text-gray-900 font-medium tracking-wider">
                    People
                  </div>
                  <div className="text-[70px] font-semibold leading-none mb-1">
                    100<span className="text-[36px]">+</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Photographer Image 2 with scroll movement */}
            <ScrollMove speed={1.5} className="h-[487px] flex-shrink-0">
              <Image
                src="/images/thumb-2.jpg"
                alt="Photographer"
                width={200}
                height={280}
                className="w-[200px] h-[280px] object-cover"
              />
            </ScrollMove>
          </div>
        </div>
      </div>
    </section>
  );
}
