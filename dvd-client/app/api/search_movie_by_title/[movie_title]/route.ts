//this file contains the GET endpoint which retrieves a movie by its title and returns it. the method used from MovieModel can retrieve multiple movies by matching title
//import database
import db from '@/lib/db';

//import next response + request
import { NextRequest, NextResponse } from 'next/server';

//import movie model
//import MovieModel from '../../../models/movie.model';

//import the error class
import AppError from '@/errors/AppError';
import MovieModel from '@/models/movie.model';
//create an interface to store the parameter's type in order to provide a promise in TS 
interface RouteContext {
  params: Promise<{ movie_title: string;}>
}

/**

* @api {get} /api/movies/title/:movie_title Search Movies by Title
* @apiName SearchMovieByTitle
* @apiGroup Movies
*
* @apiDescription
* Searches for movies whose title contains the provided search term.
*
* The search is not limited to an exact title match. For example, searching
* for "watch" can return multiple movies such as "Watchmen" or other movies
* containing the word "watch" in their title.
*
* The endpoint validates:
*
* * If the movie_title is provided
* * If at least one movie matches the provided title
*
*
* @apiParam (URL Path) {String} movie_title
* The title or part of the title to search for.
*
*
* @apiSuccess (200 OK) {String} message
* Success message indicating that the search was completed successfully.
*
* @apiSuccess (200 OK) {Object[]} MovieModel
* An array containing all movies whose title matches the search term.
*
* @apiSuccessExample {json} Success Response (200):
* {
* "message": "Success",
* "MovieModel": [
* ```
  {
  ```
* ```
    "id": 1,
  ```
* ```
    "category_id": 3,
  ```
* ```
    "title": "Watchmen",
  ```
* ```
    "director": "Zack Snyder",
  ```
* ```
    "date": "2009",
  ```
* ```
    "plot": "In a version of 1985 where superheroes exist...",
  ```
* ```
    "genre": "Action",
  ```
* ```
    "image": "/uploads/watchmen.jpeg"
  ```
* ```
  }
  ```
* ]
* }
*
*
* @apiError (400 Bad Request) {String} message
* It is returned when the movie_title is missing from the request URL.
*
* @apiErrorExample {json} Missing Title (400):
* {
* "message": "Title is missing"
* }
*
*
* @apiError (404 Not Found) {String} message
* It is returned when no movies match the provided title.
*
* @apiErrorExample {json} No Movies Found (404):
* {
* "message": "No movies found matching "Watch""
* }
*
*
* @apiError (500 Internal Server Error) {String} message
* It is returned when an unexpected server error occurs.
*
* @apiErrorExample {json} Internal Server Error (500):
* {
* "message": "Internal server error"
* }
*
*
* @apiExample Example Request:
* GET http://localhost:3000/api/movies/title/watch
*
*
* @apiNotes
*
* * The movie_title is retrieved from the URL path.
* * The endpoint delegates the search operation to the MovieModel class.
* * The MovieModel uses a LIKE query to search for partial title matches.
* * The search can return multiple movies.
* * The MovieModel throws an AppError with status code 404 when no movies
* match the provided search term.
* * AppError exceptions thrown by the MovieModel are caught and returned
* using their corresponding HTTP status code.
  */

//create GET movie by title endpoint
export async function GET(req:NextRequest, {params}:RouteContext) 

{


    try{

                        //retrive the title by url
                    const resolvedParams = await params;

                    //create an object to store the title
                    const title = resolvedParams.movie_title;

                    //return an error message if title does not exist
                    if(!title)
                    {
                        return NextResponse.json({message:'Title is missing'},{status:400});
                    }


                    //create a movies object
                    const movies = new MovieModel();

                    //execute the query by calling SearchMovieByTitle method from MovieModel. This method handles the error if movie does not exist
                    const get_movies = await movies.SearchMovieByTitle(title);

                    //THE BACKEND handles the error if movie does not exist

                    //return a success response with the movie'movies if movie exists. This endpoint may return multiple movies if user types watch instead of Watchmen
                    return NextResponse.json({message:'Success',MovieModel:get_movies},{status:200});

       }catch(e)
        {
            //catch all the errors coming from backend
            if(e instanceof AppError)
            {
                return NextResponse.json({message:e.message},{status:e.statusCode});
            }
    
            //return the server error
             return NextResponse.json({message:`Internal server error`},{status:500});
    
        }
  
    
}


