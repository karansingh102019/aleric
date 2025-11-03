import { marqueeContent } from "@/data/data";
import Image from "next/image";
import React from "react";
import Marquee from "react-fast-marquee";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const MarqueeProducts = () => {
  return (
    <>
      <section className=" h-[86px] bg-[#EB5939] py-[25px] flex justify-center items-center">
        <Marquee>
          {marqueeContent.map((text, index) => (
            <div
              key={index}
              className={` ${playfair.className} flex items-center mr-[30px] text-[40px] font-medium text-white`}
            >
              <span>{text}</span>
              <Image
                src="/images/shape2.png"
                alt="Separator"
                width={28}
                height={28}
                style={{ filter: 'brightness(0) invert(1)' }}
                className="object-contain w-[28px] h-[28px] mx-[30px]"
                priority
              />
            </div>
          ))}
        </Marquee>
      </section>
    </>
  );
};
