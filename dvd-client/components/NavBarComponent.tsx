//this file contains the navbar component
'use client';

//import the react module
import React, { useState, useEffect }  from "react";


import Link from 'next/link';
import Categories from "@/models/categories.model";
import { useRouter } from "next/navigation"; //import useRouter to change the url without reloading the page


//import search bar component
import SearchBar from "./SearchBarComponent";

//import categories component
import CategoriesComponent from "./CategoriesComponent";
import AddCategoryButtonComponent from "./AddCategoryButtonComponent";

//create the navbar component
export function NavBarComponent()
{

     const [error, setError] = useState<string |null>(null);// error state
   
    //state for the menu
    const [isMenuOpen, setMenuOpen] = useState(false);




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
         <CategoriesComponent variant="desktop"/>

        </div>

        
        {/* Desktop Add Movie */} 
        <Link href="/add_movie" className="hidden shrink-0 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-black uppercase tracking-wide text-white shadow-lg shadow-emerald-500/10 transition-all duration-200 hover:bg-emerald-400 active:scale-95 md:block" >
         + Add Movie 
         </Link>

         {/*Add Category button */}
         <AddCategoryButtonComponent/>


        {/* Desktop search */}
        <SearchBar variant="desktop"/>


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
         <SearchBar variant="mobile"/>

         {/* Add Movie */} <Link href="/add_movie" onClick={() => setMenuOpen(false)} className="mb-3 mt-4 block w-full rounded-xl bg-emerald-500 px-4 py-3 text-center text-sm font-black uppercase tracking-wide text-white transition hover:bg-emerald-400 active:scale-95" > 
         + Add Movie
          </Link>

          {/* All movies */}
          <button
            onClick={() => setMenuOpen(false)}
            className="mb-2 w-full rounded-xl bg-amber-400 px-4 py-3 text-left text-sm font-black uppercase tracking-wide text-zinc-950 transition hover:bg-amber-300"
          >
           <Link href="/">All Movies</Link>
          </button>

          {/* Mobile categories */}
          <div className="flex flex-col gap-1 ">
           <CategoriesComponent variant="mobile"/>
           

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