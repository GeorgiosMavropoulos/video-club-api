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
import { useRouter } from "next/navigation"; //import useRouter to change the url without reloading the page

//import movie model
import MovieModel from "@/models/movie.model";


//create the navbar component
export function NavBarComponent()
{

    //method to get category name upon clicking on a category
function GetClickedCategory(category_name:string)
{
    //get the clicked category and set its name in the UR
    const category_in_url = router.push(`/?category=${encodeURIComponent(category_name)}`) 

    return category_in_url;
}





//function to push movie title in the url in order to find a movie by its title 
function GetMovieTitleFromSearchBar(title:string)
{
    const title_in_url = router.push(`/?title=${encodeURIComponent(title)}`);

    return title_in_url;//return the title
}


const router = useRouter();//create an object to delegate useRouter module


    //delegate a useState variable to set states for the errors and categories
    const [error, setError] = useState<string |null>(null);
    const [data, setData] = useState<CategoryType[]  | null>(null);

    //state for the menu
    const [isMenuOpen, setMenuOpen] = useState(false);

    //state for the title
    const [title, setTitle] = useState("")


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
    //create the UI interfcace of the navbar
     return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-900/95 shadow-2xl shadow-black/40 backdrop-blur-xl">

      {/* Main navbar */}
      <div className="flex w-full items-center gap-6 px-4 py-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <div className="shrink-0">
          <h1 className="text-2xl font-black tracking-tighter text-white sm:text-3xl">
            DvD<span className="text-amber-400">Escape</span>
          </h1>

          <p className="hidden text-[9px] font-bold uppercase tracking-[0.3em] text-zinc-400 sm:block">
            Your movie collection
          </p>
        </div>

        {/* Desktop categories */}
        <div className="hidden flex-1 items-center justify-center gap-3 overflow-x-auto md:flex">

          {/* All Movies */}
          <button
            className="shrink-0 rounded-xl bg-amber-400 px-5 py-2.5 text-base font-black uppercase tracking-wide text-zinc-950 shadow-lg shadow-amber-400/10 transition-all duration-200 hover:bg-amber-300"
          ><Link href="/">All Movies</Link>
            
          </button>

          {/* Categories */}
          {data?.map((category) => (
            <button
              key={category.id}
              className="shrink-0 rounded-xl border border-white/10 bg-slate-800/70 px-5 py-2.5 text-base font-black uppercase tracking-wide text-zinc-300 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/40 hover:bg-slate-700 hover:text-amber-400 hover:shadow-lg hover:shadow-amber-400/10"
              onClick={()=>GetClickedCategory(category.category_name)}
           
           >
              {category.category_name}
            </button>
          ))}

        </div>

        {/* Desktop search */}
        <div className="hidden shrink-0 lg:block">
          <div className="flex items-center rounded-xl border border-white/10 bg-slate-800/80 px-4 py-2.5 transition-all duration-200 focus-within:border-amber-400/50 focus-within:ring-2 focus-within:ring-amber-400/10">

            <svg
              className="mr-2 h-5 w-5 text-zinc-400"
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
               value={title} onChange={(e) => setTitle(e.target.value)}
              className="w-56 bg-transparent text-base font-medium text-white outline-none placeholder:text-zinc-500"
            />
                <button
                    type="button"
                     onClick={()=> {GetMovieTitleFromSearchBar(title); setMenuOpen(false); }}
                    className="ml-3 rounded-lg bg-amber-400 px-4 py-2 text-sm font-black uppercase tracking-wide text-zinc-950 transition-all duration-200 hover:bg-amber-300 active:scale-95"
                >
                    Search
                </button>
          </div>
        </div>  
        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!isMenuOpen)}
          className="ml-auto rounded-xl border border-white/10 bg-slate-800 p-2.5 text-zinc-200 shadow-md transition-all duration-200 hover:border-amber-400/40 hover:bg-slate-700 hover:text-amber-400 active:scale-95 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="border-t border-white/10 bg-slate-900 px-4 py-4 shadow-xl md:hidden">

          {/* Mobile search */}
          <div className="mb-4 flex items-center rounded-xl border border-white/10 bg-slate-800/80 px-3 py-3 focus-within:border-amber-400/50">

            <svg
              className="mr-2 h-5 w-5 text-zinc-400"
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
              value={title} onChange={(e) => setTitle(e.target.value)}
             
            />
            <button
    type="button"
    onClick={()=> {GetMovieTitleFromSearchBar(title); setMenuOpen(false); }}
    
    className="ml-2 shrink-0 rounded-lg bg-amber-400 px-4 py-2 text-sm font-black uppercase tracking-wide text-zinc-950 transition-all duration-200 hover:bg-amber-300 active:scale-95"
  >
    Search
  </button>

          </div>

          {/* All movies */}
          <button
            onClick={() => setMenuOpen(false)}
            className="mb-2 w-full rounded-xl bg-amber-400 px-4 py-3 text-left text-sm font-black uppercase tracking-wide text-zinc-950 transition hover:bg-amber-300"
          >
           <Link href="/">All Movies</Link>
          </button>

          {/* Mobile categories */}
          <div className="flex flex-col gap-1 ">

            {data?.map((category) => (
              <button
                key={category.id}
                onClick={() => GetClickedCategory(category.category_name)}
                className="w-full rounded-xl px-4 py-3 cursor-pointer text-left text-sm font-black uppercase tracking-wide text-zinc-300 transition hover:bg-slate-800 hover:text-amber-400"
                
              >
                {category.category_name}
                  
              </button>
            ))}

          </div>

        </div>
      )}

      {/* Error */}
      {error && (
        <div className="border-t border-red-500/20 bg-red-950/50 px-4 py-2 text-center text-sm font-bold text-red-300">
          {error}
        </div>
      )}

    </nav>
  );
   
   

}