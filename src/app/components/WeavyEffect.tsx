"use client";
import React from "react";
import { WavyBackground } from "./ui/wavy-background";
import { AnimatedTooltipPreview } from "./AnimatedTooltipPreview";
import { div } from "motion/react-client";
function WeavyEffect() {
  return (
    <div className="relative">

        <WavyBackground className="  mx-auto ">
          <h1 className="font-bold text-2xl text-center mb-8 text-white md:text-4xl lg:text-7xl ">Meet Our Instructor</h1>
          <p className="text-center">Discover the talented professionals </p>
<AnimatedTooltipPreview/>
        </WavyBackground>
    </div>
  
  );
}

export default WeavyEffect;
