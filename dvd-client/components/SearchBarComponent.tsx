//this file contains the code for the Searchbar plus the business logic
'use client';
//import the react module
import React, { useState }  from "react";

import { useRouter } from "next/navigation"; //import useRouter to change the url without reloading the page


//create this interface to change search bar if it's used on mobile or desktop screen
interface SearchBarProps {
  variant: "desktop" | "mobile";
}

//create the search function
export default function SearchBar({variant}:SearchBarProps)
{
      //state for the title
        const [title, setTitle] = useState("")
        

            
        //function to push movie title in the url in order to find a movie by its title 
function GetMovieTitleFromSearchBar(title:string)
{
    const title_in_url = router.push(`/?title=${encodeURIComponent(title)}`);

    return title_in_url;//return the title
}
const router = useRouter();//create an object to delegate useRouter module


const isDesktop = variant === "desktop";

    return (
    <div
      className={
        isDesktop
          ? "hidden shrink-0 lg:block"
          : "block w-full"
      }
    >

      {/* Search container */}
      <div
        className={
          isDesktop
            ? "flex items-center rounded-xl border border-white/10 bg-slate-800/80 px-4 py-2.5 transition-all duration-200 focus-within:border-amber-400/50 focus-within:ring-2 focus-within:ring-amber-400/10"
            : "mb-4 flex w-full items-center rounded-xl border border-white/10 bg-slate-800/80 px-3 py-3 focus-within:border-amber-400/50"
        }
      >

        {/* Search icon */}
        <svg
          className="mr-2 h-5 w-5 shrink-0 text-zinc-400"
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

        {/* Search input */}
        <input
          type="text"
          placeholder="Search movies..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              GetMovieTitleFromSearchBar(title);
            }
          }}
          className={
            isDesktop
              ? "w-56 bg-transparent text-base font-medium text-white outline-none placeholder:text-zinc-500"
              : "min-w-0 flex-1 bg-transparent text-sm font-medium text-white outline-none placeholder:text-zinc-500"
          }
        />

        {/* Search button */}
        <button
          type="button"
          onClick={() => GetMovieTitleFromSearchBar(title)}
          className={
            isDesktop
              ? "ml-3 rounded-lg bg-amber-400 px-4 py-2 text-sm font-black uppercase tracking-wide text-zinc-950 transition-all duration-200 hover:bg-amber-300 active:scale-95"
              : "ml-2 shrink-0 rounded-lg bg-amber-400 px-4 py-2 text-sm font-black uppercase tracking-wide text-zinc-950 transition-all duration-200 hover:bg-amber-300 active:scale-95"
          }
        >
          Search
        </button>

      </div>

    </div>
  );
}