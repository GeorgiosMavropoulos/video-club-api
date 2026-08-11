//this file contains all the methods to fetch all movie endpoints from the API

//import movie type
import MovieType  from "@/types/movie_type";
//method to fetch all movies
export async function FetchAllMovies(): Promise<MovieType[]>
{

         //try to fetch the movies
        const data = await fetch('http://localhost:3000/api/movies');

        //return an error message if fetch failed
        if(!data.ok)
        {
            //retrieve the error message from backend
            let errorMessage = await data.json();
            throw new Error(errorMessage.message)
        }

        //convert data into json
        const movies = await data.json();


        //return the movies if all goes well
        return movies.Movie;

}


//fetch movie by category method
export async function FetchMovieByCategory(category_name:string): Promise<MovieType[]> 
{

    //try to fetch all movies based on the given category
    const data = await fetch(`http://localhost:3000/api/movies_by_category/${encodeURIComponent(category_name)}`);

      //return an error message if fetch failed
        if(!data.ok)
        {
            //retrieve the error message from backend
            let errorMessage = await data.json();
            throw new Error(errorMessage.message)
        }

        //convert data into json
        const movies = await data.json();


       

        //return the movies if all goes well
        return movies.MovieModel;
    
}


//method to fetch movie by id
export async function FetchMovieById(id:number)
{
    const data = await fetch(`http://localhost:3000/api/movies/${id}`);


     const text = await data.text();

      //return an error message if fetch failed
        if(!data.ok)
        {
            //retrieve the error message from backend
            let errorMessage = await data.json();
            throw new Error(errorMessage.message)
        }

           //convert data into json
       
    const movie = JSON.parse(text);

          //return the movie if all goes well
        return movie.MovieModel;
}


//fetch movie by title method in order to make the search bar functional
export async function SearchByTitle(title:string) 
{

     //try to fetch all movies based on the given category
    const data = await fetch(`http://localhost:3000/api/search_movie_by_title/${encodeURIComponent(title)}`);

    //return an error message if fetch failed
        if(!data.ok)
        {
            //retrieve the error message from backend
            let errorMessage = await data.json();
            throw new Error(errorMessage.message)
        }

        //convert data into json
        const movies = await data.json();


       

        //return the movies if all goes well
        return movies.MovieModel;
    
}


//delete movie method
export async function DeleteMovie(id:number)
{
    //try to fetch delete method
    const data = await fetch(`http://localhost:3000/api/movies/${id}`, {
        method: 'DELETE',
      });

    //return an error message if fetch failed
        if(!data.ok)
        {
            //retrieve the error message from backend
            let errorMessage = await data.json();
            throw new Error(errorMessage.message)
        }

        //return a delete confirmation
        const result  = await data.json()
        alert(result.message || 'Item deleted successfully!');



        //Refresh the page or update state to reflect the change
      window.location.reload(); 


}


//method to create a new movie
export async function CreateMovie(title:string,director:string,date:string,plot:string,genre:string,image:string)
{
    //fetch post method
    const data = await fetch('http://localhost:3000/api/movies', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', // Critical for sending JSON
        },
        body: JSON.stringify({
         
          title: title,
          director: director,
          date:date,
          plot:plot,
          genre:genre,
          image:image
        }),
      });

       //return an error message if fetch failed
        if(!data.ok)
        {
            //retrieve the error message from backend
            let errorMessage = await data.json();
            throw new Error(errorMessage.message)
        }

       const result = await data.json(); //get the result

       //return the success message
       alert(result.message ||'Movie added!');
               //Refresh the page or update state to reflect the change
      window.location.reload(); 

}


//function to update a movie
export async function UpdateMovie(id:number,title:string,director:string,date:string,plot:string,genre:string,image:string)
{
  //fetch post method
    const data = await fetch(`http://localhost:3000/api/movies/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json', // Critical for sending JSON
        },
        body: JSON.stringify({
         
          title: title,
          director: director,
          date:date,
          plot:plot,
          genre:genre,
          image:image
        }),
      });

       //return an error message if fetch failed
        if(!data.ok)
        {
            //retrieve the error message from backend
            let errorMessage = await data.json();
            throw new Error(errorMessage.message)
        }

         const result = await data.json(); //get the result

            //return the success message
       alert(result.message ||'Movie updated!');
               //Refresh the page or update state to reflect the change
      window.location.reload(); 

}