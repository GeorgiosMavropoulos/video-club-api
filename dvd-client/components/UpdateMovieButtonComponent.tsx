//update button component page
'use client';

//import React module
import React  from "react";

import {useState, useEffect} from 'react';

import Link from 'next/link';
//create a DeleteMovie Props to get movie's id
interface UpdateButtonProps {
  movieId: number;
}

//create update button 
export default function UpdateButtonComponent({movieId}:UpdateButtonProps)
{
    
    
    //jsx code for btn
   return ( 
   <Link href={`/movies/update/${movieId}`} 
   className="rounded-lg bg-amber-600 px-4 py-2 font-bold text-white hover:bg-amber-700" >
     Update Movie 
     </Link> 
     );
}