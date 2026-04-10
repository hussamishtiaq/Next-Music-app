"use client";
 
import React from "react";
import { CardBody, CardContainer, CardItem } from "@/app/components/ui/3d-card";

type CardsProps={
    courcedata:{
         id: number,
    title: string,
    genre: string,
    artist: string,
    year: number,
    image: string,
    description: string
    }
}
function CardComponent( {courcedata}:CardsProps) {
  return (
  <CardContainer className="inter-var w-full h-[350px] m-4">
      <CardBody className="bg-gray-50   relative group/card   dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1]  sm:w-[30rem] w-full h-[350px] rounded-xl p-6 border  ">
        <CardItem
          translateZ="50"
          className="text-xl font-bold text-neutral-600 dark:text-white"
        >
         {courcedata.title}
        </CardItem>
        <CardItem
          as="p"
          translateZ="60"
          className="text-neutral-500 text-sm max-w-sm mt-2 line-clamp-3 dark:text-neutral-300"
        >
          {courcedata.description}
        </CardItem>
        <CardItem translateZ="100" className="w-full mt-4">
          <img
            src={courcedata.image}
            height="1000"
            width="1000"
            className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
            alt="thumbnail"
          />
        </CardItem>
        <div className="flex justify-between items-center mt-20">
          <CardItem
            translateZ={20}
            as="a"
            href="https://twitter.com/mannupaaji"
            target="__blank"
            className="px-4 py-2 rounded-xl text-xs font-normal dark:text-white"
          >
            Try now →
          </CardItem>
          <CardItem
            translateZ={20}
            as="button"
            className="px-4 py-2 rounded-xl bg-black dark:bg-white dark:text-black text-white text-xs font-bold"
          >
            Sign up
          </CardItem>
        </div>
      </CardBody>
    </CardContainer>
  );
}

export default CardComponent;
