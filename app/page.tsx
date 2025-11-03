import Herobanner from "@/components/heroBanner";
import { Navbar } from "@/components/navbar";
import AccordionGallery from "@/components/AccordionGallery";
import EmmaHero from "@/components/textAnimationBanner";
import { MarqueeProducts } from "@/animations/marqueeProducts";
import Hoverimage from "@/components/hoverimage";

export default function Home() {
  return (
    <>
    <Navbar/>
    <Herobanner/>
    <AccordionGallery/>
    <EmmaHero/> 
    <MarqueeProducts/>
    <Hoverimage/>
    
    </>
  );
}
