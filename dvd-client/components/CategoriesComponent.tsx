
// this file contains the code which displays the categories from backend.
// I created this in order to separate logic and make navbar component clearer

'use client';

// import React modules
import React, { useState, useEffect } from "react";

// import useRouter to change the URL without reloading the page
import { useRouter } from "next/navigation";

// import fetch all categories function from category service
import { FetchAllCategories } from "@/services/category_service";

// import category type
import CategoryType from "@/types/category_type";

// creating a props interface in order for the component
// to be compatible both for desktop and mobile
interface CategoriesProps {
  variant: "desktop" | "mobile";
}

// function to create categories component
export default function Categories({ variant }: CategoriesProps) {
  const router = useRouter();

  // state for categories
  const [data, setData] = useState<CategoryType[] | null>(null);

  // state for errors
  const [error, setError] = useState<string | null>(null);

  // method to get category name upon clicking on a category
  function GetClickedCategory(category_name: string) {
    // get the clicked category and set its name in the URL
    router.push(`/?category=${encodeURIComponent(category_name)}`);
  }

  // function to load categories
  async function LoadCategories() {
    // try-catch to handle unexpected errors
    try {
      // retrieve categories using the category service
      const categories: CategoryType[] = await FetchAllCategories();

      // store categories in state
      setData(categories);
    } catch (e) {
      // catch errors coming from backend/service
      if (e instanceof Error) {
        setError(e.message);
      }
    }
  }

  // call LoadCategories when the component mounts
  useEffect(() => {
    LoadCategories();
  }, []);

  // display error if fetching categories failed
  if (error) {
    return (
      <div className="text-sm font-bold text-red-300">
        {error}
      </div>
    );
  }

  return (
    <>
      {data?.map((category) => (
        <button
          key={category.id}
          onClick={() => GetClickedCategory(category.category_name)}
          className={
            variant === "desktop"
              ? "shrink-0 rounded-xl border border-white/10 bg-slate-800/70 px-5 py-2.5 text-base font-black uppercase tracking-wide text-zinc-300 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/40 hover:bg-slate-700 hover:text-amber-400 hover:shadow-lg hover:shadow-amber-400/10"
              : "w-full cursor-pointer rounded-xl px-4 py-3 text-left text-sm font-black uppercase tracking-wide text-zinc-300 transition hover:bg-slate-800 hover:text-amber-400"
          }
        >
          {category.category_name}
        </button>
      ))}
    </>
  );
}

