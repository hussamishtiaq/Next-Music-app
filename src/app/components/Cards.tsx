"use client";
import React from "react";
import { BackgroundGradient } from "./ui/background-gradient";
// import { IconAppWindow } from "@tabler/icons-react";

type CardsProps={
    d:{
          id: number;
    title: string;
    description: string;
    image: string;
    price: number;
    }
}
export default function Cards({d}:CardsProps) {
  return (
    
      <BackgroundGradient className="rounded-[22px] h-[30rem]  object-t max-w-sm p-4 sm:p-10 bg-white dark:bg-zinc-900">
        <img
          src={`${d.image}`}
          alt="jordans"
          height="400"
          width="400"
          className="object-contain"
        />
        <p className="text-base sm:text-xl text-black mt-4 mb-2 dark:text-neutral-200">
          {d.title}
        </p>

        <p className="text-sm text-neutral-600 dark:text-neutral-400">
       {d.description}
        </p>
        <button className="rounded-full pl-4 pr-1 py-1 text-white  items-center space-x-1 bg-black mt-4 text-xs font-bold dark:bg-zinc-800">
          <span>Buy now </span>
          <span className="bg-zinc-700 rounded-full text-[0.6rem] px-2 py-0 text-white">
            {d.price}
          </span>
        </button>
      </BackgroundGradient>
  
  );
}
