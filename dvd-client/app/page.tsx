//this is the landing page of the app

//import MovieCardComponent
import {MovieCard}  from "@/components/MovieCardComponent";

//import fetch all movies method from MovieService
import {FetchAllMovies} from '@/services/movie_service';

const HomePage = async ()=>{

  //create an object and delegeate FetchAllMovies method
  const movies = await FetchAllMovies();

  return(
      <main className="min-h-screen bg-zinc-950 px-6 py-10">
   

      <>
      {/*Display the movie cards by mapping into movies array */}
      
      </>
      <div className="grid mt-10 grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {movies.map((movie)=>(
        <MovieCard key={movie.id} title={movie.title}
    director={movie.director}
    date={movie.date}
    plot={movie.plot}
    genre={movie.genre}
    image={movie.image}/>
      
      ))}
     </div> 
  </main>

  )

}

//export home page
export default HomePage;