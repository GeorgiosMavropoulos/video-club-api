//this is the landing page of the app

//import MovieCardComponent
import {MovieCard}  from "@/components/MovieCardComponent";

import MovieType from "@/types/movie_type"

//import fetch all movies method from MovieService
import {FetchAllMovies,FetchMovieByCategory, SearchByTitle} from '@/services/movie_service';

//import DeleteButtonComponent
import DeleteButtonComponent  from "@/components/DeleteButtonComponent";
//create an interface to get the url
interface UrlProps {
  searchParams: Promise<{ category?: string, title?: string }>;
}

const HomePage = async ({searchParams}:UrlProps)=>{

  //resolve parameters first to see if there's a different url and has to display different elements (etc filter movie by category, by title...)
  const resolveParams = await searchParams;

 let movies: MovieType[] = [];

  //object to store params from url when they have category name

  const category_url = resolveParams.category;

  //object to store params from url when they have a movie title
  const movie_title_url = resolveParams.title
  
  
  //get the
  if(category_url)
  {
    movies = await FetchMovieByCategory(category_url);


  }
  else if(movie_title_url)
  {
    movies = await SearchByTitle(movie_title_url);
    
  }
  else
  {
        //create an object and delegeate FetchAllMovies method
  movies = await FetchAllMovies();
  }

    
  

if (movies.length === 0) {
  return (
   <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
     <div className="w-full max-w-2xl rounded-2xl bg-slate-900 p-8 shadow-2xl">
        <h2 className="text-2xl text-center font-black text-white">
          No movies found
        </h2>

        <p className="mt-2 text-lg text-center font-medium text-slate-400">
          It seems there aren't any movies available at the moment.
        </p>
      </div>
    </div>
  );
}

  return(
      <main className="min-h-screen bg-zinc-950 px-6 py-10">
   

      <>
      {/*Display the movie cards by mapping into movies array */}
      
      </>
      
      <div className="grid mt-10 grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
  {movies.map((movie) => (
  <div key={movie.id}>
    <MovieCard
      id={movie.id}
      title={movie.title}
      director={movie.director}
      date={movie.date}
      plot={movie.plot}
      genre={movie.genre}
      image={movie.image}
    />

  </div>
))}

     
      

     </div> 
  </main>

  )

}

//export home page
export default HomePage;