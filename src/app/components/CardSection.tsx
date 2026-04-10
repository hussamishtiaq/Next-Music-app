"use client";
import React from 'react';
import { BackgroundGradientAnimation } from "./ui/background-gradient-animation";
import Cards from "./Cards"
import data from "../data/data.json"
import { div } from 'motion/react-client';
import Sparklescomponent from './Sparklescomponent';
interface Cources{
    id: number,
    title: string,
    description: string,
    image:string,
    price: number,
}
function CardSection() {
  return (
    <div className='relative mb-[30rem]'>
       {/* <BackgroundGradientAnimation>
   
            </BackgroundGradientAnimation > */}
        <div className='grid  grid-cols-3 p-4 gap-5 justify-items-center justify-center items-center '>
            {/* <Sparklescomponent/> */}
     {
        data.map((d:Cources)=>{
            return(<div  className='' key={d.id}>
             <Cards d={d}/>
            </div>)
    
        })
     }

        </div>
    </div>
  );
}

export default CardSection;
