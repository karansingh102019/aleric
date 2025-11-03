import { navItems } from "@/data/data";
import Image from "next/image";
import ParallaxScroll from "@/animations/SmoothScrollReveal";

const Herobanner = () => {
  return (
    <section className=" bg-[#121314] flex items-center justify-center relative px-8">
      <div className="relative z-[1] flex flex-col items-center -top-18">
        <div className=" relative w-0.5 h-40 bg-gradient-to-b from-transparent via-gray-700 to-gray-600">
          <div className="w-[5px] h-[5px] bg-white rounded-full absolute -bottom-[0.5px] -right-[1.5px]"></div>
        </div>

        <div className="flex flex-col gap-4 my-4">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className={`... ${item.hvColor} group relative w-[40px] h-[40px] rounded-full border border-gray-700 bg-[#0f0f0f] flex items-center justify-center text-white transition-all duration-300 hover:scale-110 `}
              aria-label={item.label}
            >
              <div className="transform group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
            </a>
          ))}
        </div>
        {/* Bottom line */}
        <div className="relative w-0.5 h-40 bg-gradient-to-b from-gray-600 via-gray-700 to-transparent">
          <div className="w-[5px] h-[5px] bg-white rounded-full absolute -top-[0.5px] -right-[1.5px]"></div>
        </div>
      </div>
      <div className=" m-auto pt-10 color relative items-center justify-center w-[1343] ">
        <div className="flex-1 flex justify-center items-center ">
          <ParallaxScroll speed={0.5}>
            {/* Image */}
            <Image
              src="/images/hero-4.png"
              alt="Hero Image"
              width={1000}
              height={1000}
              className="object-contain w-[1000px] h-971px"
              priority
            />
          </ParallaxScroll>
        </div>
        <div className=" w-[1319px] h-[451px] absolute flex flex-col justify-center items-center -bottom-18 z-[1]">
          <div className="relative">
            <ParallaxScroll speed={2} direction="up">
              <div className="uppercase text-center text-[160px] font-[700] tracking-[-6px] leading-[150px] bg-gradient-to-b from-black/5 via-black/60 to-black/90 bg-clip-text text-transparent">
                <div>
                  <span className="text-[#b7ab98]">THE BEST</span>
                </div>
                <div>
                  <span className="text-[#eb5939]">PHOTOSHOOT</span>
                </div>
                <div>
                  <span className="text-[#b7ab98]">STUDIO</span>
                </div>
              </div>
            </ParallaxScroll>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/60 to-black/90"></div>
    </section>
  );
};

export default Herobanner;
