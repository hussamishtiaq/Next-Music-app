'use client'
import React from 'react';
import courcedatas from '@/app/data/data2.json'
import CardComponent from '../components/CardComponent';
interface CardsProps{
    id: number,
    title: string,
    genre: string,
    artist: string,
    year: number,
    image: string,
    description: string
}
function page() {


  return (
    <div className='min-h-screen bg-black py-12 pt-36'>
      <h1 className='text-lg md:text-7xl text-center font-sans font-bold  mb-8 text-white' > All Cources {courcedatas.length} </h1>
      <div className='flex flex-wrap justify-center'>
        {
            courcedatas.map((courcedata:CardsProps)=>(
<CardComponent key={courcedata.id} courcedata={courcedata}/>
            ))
        }

      </div>
    </div>
  );
}

export default page;
