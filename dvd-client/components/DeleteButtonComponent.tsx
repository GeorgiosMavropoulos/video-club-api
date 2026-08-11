//delete button component page
'use client';

//import React module
import React  from "react";

import {useState, useEffect} from 'react';
import { DeleteMovie  } from "@/services/movie_service";


//create a DeleteMovie Props to get movie's id
interface DeleteButtonProps {
  movieId: number;
}
//create delete button component
export default function DeleteButtonComponent ({movieId}:DeleteButtonProps)
{
 const [showConfirm, setShowConfirm] = useState(false);
    //handle delete function
    const handleDelete = () =>
    {
       //call the method from movie service to delete the movie
       DeleteMovie(movieId);
    }

    //jsx code for btn
    return(
        <>
       <button
  type="button"
  onClick={() => setShowConfirm(true)}
  className="rounded-lg bg-red-600 px-4 py-2 font-bold text-white hover:bg-red-700"
>
  Delete
</button>

{showConfirm && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
     <div className="w-full max-w-2xl rounded-2xl bg-slate-900 p-8 shadow-2xl">
      <h2 className="text-xl font-bold text-center text-white">
        Confirm deletion
      </h2>

      <p className="mt-2 text-center text-zinc-400">
        Are you sure you want to delete this movie?
      </p>

      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          onClick={() => setShowConfirm(false)}
          className="rounded-lg bg-slate-700 px-4 py-2 font-bold text-white hover:bg-slate-600"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={() => {
            handleDelete();
            setShowConfirm(false);
          }}
          className="rounded-lg bg-red-600 px-5 py-4 font-bold text-white hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
 
)}
 </>
)

}