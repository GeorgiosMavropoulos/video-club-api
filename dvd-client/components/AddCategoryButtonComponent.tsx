//this file contains the code to create the add new category button
'use client';

//import link module
import Link from 'next/link';

import React  from "react";

import {useState, useEffect, SubmitEvent} from 'react';

//import add category method
import { AddCategory } from '@/services/category_service';
///create the btn component
export default function AddCategoryButtonComponent(){


    //state to display the modal window which enables to user to add a new category
    const [openAddCategoryForm, setopenAddCategoryForm] = useState(false);
     //error state
    const [error, setError] = useState("");

    // State for category name 
    const [categoryName, setCategoryName] = useState("");

    //handle delete function
        const AddCategoryForm = async (e: React.SubmitEvent<HTMLFormElement>) =>
        {
            e.preventDefault();

            //clearn previous errors

            setError("");
           //try catch method to handle errors
           try
           {
                //add category method
                const category = await AddCategory(categoryName)

            // Close modal 
            setopenAddCategoryForm(false); // Clear input 
            setCategoryName("");

           }catch(e)
           {

            if(e instanceof Error)
            {
                setError(e.message);

                //clean input upon errors
                 setCategoryName("");
            }

           }
        }


        // Cancel modal 
        const handleCancel = () => { setopenAddCategoryForm(false); setCategoryName(""); };

    //jsx code for the button
    return    (
        <>
        <button 
        onClick={() => setopenAddCategoryForm(true)}
        className="hidden shrink-0 rounded-xl bg-emerald-500 px-3 py-2.5 text-sm font-black uppercase tracking-wide text-white shadow-lg shadow-emerald-500/10 transition-all duration-200 hover:bg-emerald-400 active:scale-95 md:block">
        + Add Category
        </button>

{/* Modal */} 
{openAddCategoryForm 
    && 
    ( 
    <div 
    className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center bg-black/60 px-4 backdrop-blur-sm" 
    onClick={handleCancel} > 
    {/* Modal Box */} 
    <div className="w-full max-w-sm rounded-2xl bg-slate-900 p-6 shadow-2xl ring-1 ring-white/10" onClick={(e) => e.stopPropagation()} >
     {/* Title */} 
     <h2 className="mb-6 text-center text-2xl font-black text-white">
         Add Category </h2>
          {/* Form */} 
          <form onSubmit={AddCategoryForm} className="space-y-5" >
             {/* Category Name */}
              <div> <label className="mb-2 block text-sm font-bold text-white"> 
                Category Name 
                </label>
                <input type="text" value={categoryName} onChange={(e) => setCategoryName(e.target.value)} placeholder="e.g. Comedy" required className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-zinc-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20" />
              
              {/*Error messages */}
                {error && (
                    <p className="mt-2 rounded-lg bg-red-500/10 p-3 text-center text-sm font-bold text-red-400">
                        {error}
                    </p>
                )}
              
                </div>
                 {/* Buttons */}
                  <div className="flex gap-3 pt-2"> 
                    {/* Cancel */}
                     <button type="button" onClick={handleCancel} className="flex-1 rounded-xl bg-zinc-700 px-4 py-3 font-bold text-white transition hover:bg-zinc-600" >
                         Cancel </button>
                          {/* Add */} 
                          <button type="submit" className="flex-1 rounded-xl bg-emerald-500 px-4 py-3 font-black text-white transition hover:bg-emerald-400 active:scale-[0.98]" > 
                            Add Category 
                            </button> 
                            </div>
                             </form> 
                             </div> 
                             </div> )}
                              </> 
                              ); }