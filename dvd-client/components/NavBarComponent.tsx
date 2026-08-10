//this file contains the navbar component
'use client';

//import the react module
import React, { useState, useEffect }  from "react";

//import fetch all categories function from category service
import {FetchAllCategories} from "@/services/category_service"

//import category type
import CategoryType  from "@/types/category_type";

import Link from 'next/link';
import Categories from "@/models/categories.model";


//create the navbar component
export function NavBarComponent()
{

    //delegate a useState variable to set states for the errors and categories
    const [error, setError] = useState<string |null>(null);
    const [data, setData] = useState<CategoryType[]  | null>(null);


    //function to load categories
    async function LoadCategories(){
         //try-catch to handle unexpected errors
    try
    {
         //create a variable to delegate the retrieved categories using fetch categories method from category_service
    const categories:CategoryType[] = await FetchAllCategories();

    setData(categories);

    }catch(e) //catch and throw the errors from backend
    {
        if(e instanceof Error)
        {
           setError(e.message);
        }
    }

   

    }

    //using useEffect react's module to call the LoadCategories function when the navbar mounts
    useEffect(()=>{

        //call the LoadCategories function
        LoadCategories();

    }, [])


    //create the UI interfcace of the navbar
    return(
        <nav className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/95 shadow-2xl shadow-black/40 backdrop-blur-xl">

  <div className="mx-auto flex max-w-7xl items-center gap-6 px-6 py-4">

    {/* Logo */}
    <div className="shrink-0">
      <h1 className="text-2xl font-black tracking-tighter text-white sm:text-3xl">
        DvD<span className="text-amber-400">Escape</span>
      </h1>

      <p className="hidden text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500 sm:block">
        Your movie collection
      </p>
    </div>

    {/* Divider */}
    <div className="hidden h-10 w-px bg-white/10 lg:block" />

    {/* Categories */}
    <div className="flex flex-1 items-center gap-2 overflow-x-auto scrollbar-hide">

      {/* All Movies */}
      <Link
      href='/'
        className="shrink-0 rounded-xl bg-amber-400 px-4 py-2 text-sm font-black uppercase tracking-wide text-zinc-950 transition-all duration-200 hover:bg-amber-300 hover:shadow-lg hover:shadow-amber-400/20"
      >
        All Movies
      </Link>

      {/*Load all categories */}

      {data?.map((categories)=>(

      <button
      className="shrink-0 rounded-xl border border-white/10 bg-slate-800/70 px-4 py-2 text-sm font-black uppercase tracking-wide text-zinc-300 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/40 hover:bg-slate-700 hover:text-amber-400 hover:shadow-lg hover:shadow-amber-400/10"
      key ={categories.id}>
        {categories.category_name}     
        

        </button>
      ))}

     
    </div>

    {/* Search */}
    <div className="hidden shrink-0 md:block">
      <div className="flex items-center rounded-xl border border-white/10 bg-slate-800/80 px-3 py-2 transition-all duration-200 focus-within:border-amber-400/50 focus-within:ring-2 focus-within:ring-amber-400/10">

        {/* Search icon */}
        <svg
          className="mr-2 h-5 w-5 text-zinc-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="m21 21-4.35-4.35m2.1-5.4a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z"
          />
        </svg>

        <input
          type="text"
          placeholder="Search movies..."
          className="w-36 bg-transparent text-sm font-medium text-white outline-none placeholder:text-zinc-500"
        />

      </div>
    </div>

  </div>

  {/* Mobile search */}
  <div className="px-6 pb-4 md:hidden">
    <div className="flex items-center rounded-xl border border-white/10 bg-slate-800/80 px-3 py-2 focus-within:border-amber-400/50">

      <svg
        className="mr-2 h-5 w-5 text-zinc-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="m21 21-4.35-4.35m2.1-5.4a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z"
        />
      </svg>

      <input
        type="text"
        placeholder="Search movies..."
        className="w-full bg-transparent text-sm font-medium text-white outline-none placeholder:text-zinc-500"
      />

    </div>
  </div>

  {/* Error */}
  {error && (
    <div className="border-t border-red-500/20 bg-red-950/40 px-6 py-2 text-center text-sm font-bold text-red-300">
      {error}
    </div>
  )}

</nav>
    )
   
   

}