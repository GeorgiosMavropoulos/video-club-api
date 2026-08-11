//this file contains the code for the page which hosts the update movie form

//this file contains the jsx code for the form to add a new movie
'use client';

//import fromevent and use state
import {useState, SubmitEvent, useEffect} from 'react';

//create an interface to store the parameter's type in order to provide a promise in TS 
import { useParams } from 'next/navigation';

//import create movie method
import {UpdateMovie, FetchMovieById} from '@/services/movie_service';
import MovieType from '@/types/movie_type'

//create the page with update form
const UpdateMoviePage =  () =>{

    //retrieve the id from the parameters
    const params = useParams();


    //get the id
    const movie_id = Number(params.id);



       //delegate use state variables
     
        const [title, setTitle] = useState("");
        const [director, setDirector] = useState("");
        const [date, setDate] = useState("");
        const [plot, setPlot] = useState("");
        const [genre, setGenre] = useState("");
        const [image, setImage] = useState("");
        const [error, setError] = useState("");



           //create handlesubmit method
                const  handleSubmit= async(e:React.SubmitEvent<HTMLFormElement>)  =>
                {
                      e.preventDefault();      
        
        
                     
                    try {

                        
        
                        const updatedMovie = await UpdateMovie(movie_id,title,director,date,plot,genre,image); //call the method to update the movie
        
        
                    } catch (e) {
        
                        if (e instanceof Error) {
                        setError(e.message);
                        }
        
                }
            }



            //use effect to retrive given movie's details 
   useEffect(() => {
    const fetch_movie = async () => {
        try {
            const movie = await FetchMovieById(movie_id);

            setTitle(movie.title);
            setDirector(movie.director);
            setDate(movie.date);
            setPlot(movie.plot);
            setGenre(movie.genre);
            setImage(movie.image);

        } catch (e) {
            if (e instanceof Error) {
                console.error(e.message);
            }
        }
    };

    fetch_movie();

}, [movie_id]);
         
//jsx code for the form
  
return (
<div className="flex min-h-screen w-full items-center justify-center px-4 py-16 sm:px-8 lg:px-12">
    <form
      onSubmit={handleSubmit}
      className="mx-auto w-full max-w-5xl rounded-2xl bg-slate-900 p-8 shadow-2xl sm:p-10 lg:p-12"
    >
      <h1 className="mb-10 text-center text-3xl font-black text-white sm:text-4xl">
        Add Movie
      </h1>

        {error && (
    <p className="mb-4 rounded-lg bg-red-500/10 p-3 text-center font-bold text-red-400">
      {error}
    </p>
  )}

      <div className="w-full space-y-5">

        <div>
          <label className="mb-3 block font-bold text-white">
            Title
          </label>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Movie title"
            required
            className="w-full rounded-xl border border-white/10 bg-slate-800 px-6 py-4 text-white outline-none placeholder:text-zinc-500 focus:border-amber-400"
          />
        </div>

        <div>
          <label className="mb-3 block font-bold text-white">
            Director
          </label>

          <input
            type="text"
            value={director}
            onChange={(e) => setDirector(e.target.value)}
            placeholder="Director"
            required
            className="w-full rounded-xl border border-white/10 bg-slate-800 px-6 py-4 text-white outline-none placeholder:text-zinc-500 focus:border-amber-400"
          />
        </div>

        <div>
          <label className="mb-3 block font-bold text-white">
            Release year
          </label>

          <input
            type="text"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            placeholder="2026"
            required
            className="w-full rounded-xl border border-white/10 bg-slate-800 px-6 py-4 text-white outline-none placeholder:text-zinc-500 focus:border-amber-400"
          />
        </div>

        <div>
          <label className="mb-3 block font-bold text-white">
            Genre
          </label>

          <input
            type="text"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            placeholder="Action"
            required
            className="w-full rounded-xl border border-white/10 bg-slate-800 px-6 py-4 text-white outline-none placeholder:text-zinc-500 focus:border-amber-400"
          />
        </div>

        <div>
          <label className="mb-3 block font-bold text-white">
            Image
          </label>

          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="/Images/movie.jpeg"
            className="w-full rounded-xl border border-white/10 bg-slate-800 px-6 py-4 text-white outline-none placeholder:text-zinc-500 focus:border-amber-400"
          />
        </div>

        <div>
          <label className="mb-3 block font-bold text-white">
            Plot
          </label>

          <textarea
            value={plot}
            onChange={(e) => setPlot(e.target.value)}
            placeholder="Movie plot..."
            required
            rows={8}
            className="w-full resize-none rounded-xl border border-white/10 bg-slate-800 px-6 py-4 text-white outline-none placeholder:text-zinc-500 focus:border-amber-400"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-amber-400 px-6 py-4 font-black uppercase tracking-wide text-zinc-950 transition hover:bg-amber-300"
        >
          Update Movie
        </button>

      </div>
    </form>
    
  </div>


);


          
        

}

//export the page
export default UpdateMoviePage;