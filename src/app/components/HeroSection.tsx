"use client";
import { Spotlight } from "@/app/components/ui/spotlight-new";

// import { Spotlight } from "@/app/components/ui/Spotlight";


import React from 'react';
import { Button } from "@/app/components/ui/moving-border";
import Link from 'next/link';
import { SparklesPreview } from "./Sparkel";
function HeroSection() {
    return (
        <div className='h-full md:h-[60rem] w-full rounded-md flex flex-col items-center justify-center relative overflow-hidden mx-auto py-10 md:py-0'>
            {/* <SparklesPreview/> */}
              
            <div className='p-4 relative z-10 w-full text-center flex flex-col items-center'>
                   {/* <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-60"
        fill="white"
      /> */}
            <Spotlight />

                <h1 className='mt-20 md:mt-20 text-4xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400'>Master the art of Music</h1>
                <p className='mt-4  font-normal text-base md:text-lg text-neutral-500 max-w-lg max-auto'>Dive into our comprejemstiv music cource Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                    Obcaecati rerum nesciunt illum laboriosam nemo
                    sunt, rem alias eum aperiam itaque animi exercitationem doloremque
                    temporibus qui, enim doloribus in nam. Officia?
                </p>
                <div className='mt-4  text-neutral-500'>
                    <Link href={"/cources"}>
                    {/* <SparklesPreview/> */}
                          <Button
        borderRadius="1.75rem"
        className="bg-white dark:bg-slate-900 text-black dark:text-white border-neutral-200 dark:border-slate-800"
      >
        
                    Explore Cources
      </Button>

                    </Link>
                </div>
            </div>
                    <div className="w-[40rem] top-14 h-40 relative">
                     <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm" />
        <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4" />
        <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-1/4 blur-sm" />
        <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />
                    </div>
        </div>
    );
}

export default HeroSection;
