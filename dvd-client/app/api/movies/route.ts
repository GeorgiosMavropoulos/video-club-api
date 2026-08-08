//import database
import db from '@/lib/db';

//import next response + request
import { NextRequest, NextResponse } from 'next/server';

//import movie model
import MovieModel from '../../../models/movie.model';

//import the error class
import AppError from '@/errors/AppError';


//create a type of movie body since I am going to need it to create the PUT and POST endpoints
type MovieBody = {
    category_id: number;
    title: string;
    director: string;
    date: string;
    plot: string;
    genre: string;
    image: string;
};


/*
**
 * @api {get} /movies  Get All Movies
 * @apiName GetAllMovies
 * @apiGroup Movies
 *
 * @apiDescription
 * Retrieves all movies from the database.
 *  
 * The endpoint:
 *   - Returns HTTP **200 OK** with a JSON list of movies.
 *   - Returns HTTP **404 Not Found** if no movies exist.
 *   - Returns HTTP **500 Internal Server Error** for database errors.
 *
 * @apiSuccess (200 OK) {Object[]} movies                  Array of movie objects.
 * @apiSuccess (200 OK) {Number} movies.id                 Movie unique ID.
 * @apiSuccess (200 OK) {Number} movies.category_id        Category ID referencing `categories` table.
 * @apiSuccess (200 OK) {String} movies.title              Movie title.
 * @apiSuccess (200 OK) {String} movies.director           Movie director.
 * @apiSuccess (200 OK) {String} movies.date               Release date.
 * @apiSuccess (200 OK) {String} movies.plot               Short plot summary.
 * @apiSuccess (200 OK) {String} movies.genre              Genre/category name.
 * @apiSuccess (200 OK) {String} movies.image              Image URL/path.
 *
 * @apiSuccessExample {json} Response Example (200):
 * {
 *   "movies": [
 *     {
 *       "id": 2,
 *       "category_id": 1,
 *       "title": "Superbad",
 *       "director": "Greg Mottola",
 *       "date": "2008",
 *       "plot": "Two high school buddies try to make the most of their last days before graduation.",
 *       "genre": "Comedy",
 *       "image": "/uploads/superbad.jpeg"
 *     }
 *   ]
 * }
 *
 * @apiError (404 Not Found) {String} message   No movies found in the database.
 *
 * @apiErrorExample {json} Response Example (404):
 * {
 *   "message": "Cannot find any movies"
 * }
 *
 * @apiError (500 Internal Server Error) {String} message  Database error.
 *
 * @apiErrorExample {json} Response Example (500):
 * {
 *   "message": "Error while trying to retrieve all movies"
 * }
 *
 * @apiExample  Example Request:
 *  GET http://localhost:3000/movies
 *
 * @apiNotes
 * - This endpoint uses `db.prepare('Select * From movies').all();` to fetch all rows from the database.
 * - Even if 1 movie exists, it returns 200.
 * - If the database table is empty, a 404 status is returned.
 */

//create get all movies endpoint
export async function GET(req:NextRequest)
{

   
    //try-catch to handle errors
    try
    {
           //create a movie model object
    const movie_obj = new MovieModel()
      
        //create the statement. Backend handles all the errors and catch block returns them
        const movies = await movie_obj.GetAllMovies(); //retrieve all movies

        

        //if all goes well and atleast one movie exists, return it
        return NextResponse.json({message:`Success`,Movie:movies},{status:200});

    }catch(e: unknown)
    {
          if (e instanceof AppError) {
        return NextResponse.json(
            {
                message: e.message
            },
            { status: e.statusCode }
        ); //catch specific errors from backend
    }

        

        return NextResponse.json({message:`Internal Server Error`, },{status:500})
    }

}



/**

* @api {post} /api/movies Create a new Movie
* @apiName CreateMovie
* @apiGroup Movies
*
* @apiDescription
* Creates a new movie in the `movies` table.
*
* The endpoint validates that all required movie fields are provided.
* The movie creation process also validates:
* * Whether the specified category exists and matches the provided genre.
* * Whether another movie already exists with the same title.
*
* @apiBody {Number} category_id
* The ID of the category associated with the movie.
*
* @apiBody {String} title
* The title of the movie.
*
* @apiBody {String} director
* The director of the movie.
*
* @apiBody {String} date
* The release date/year of the movie.
*
* @apiBody {String} plot
* A description of the movie's plot.
*
* @apiBody {String} genre
* The genre of the movie. It must match the category associated with `category_id`.
*
* @apiBody {String} image
* The path or URL of the movie's image.
*
* @apiSuccess (201 Created) {String} message
* Success message indicating that the movie was created.
*
* @apiSuccess (201 Created) {Object} MovieModel
* The result returned after creating the movie.
*
* @apiSuccessExample {json} Success Response:
* {
* "message": "Success, movie created",
* "MovieModel": {
* ```
  "changes": 1,
  ```
* ```
  "lastInsertRowid": 1
  ```
* }
* }
*
* @apiError (400 Bad Request) {String} message
* Returned when one or more required movie fields are missing.
*
* @apiErrorExample {json} Missing Fields:
* {
* "message": "Please provide all movie fields"
* }
*
* @apiError (404 Not Found) {String} message
* Returned when the provided category does not exist or the genre
* does not match the specified category.
*
* @apiErrorExample {json} Category Not Found:
* {
* "message": "The category does not exist"
* }
*
* @apiError (409 Conflict) {String} message
* Returned when another movie with the same title already exists.
*
* @apiErrorExample {json} Duplicate Movie:
* {
* "message": "There's another movie with the same title"
* }
*
* @apiError (500 Internal Server Error) {String} message
* Returned when an unexpected server or database error occurs.
*
* @apiErrorExample {json} Internal Server Error:
* {
* "message": "Internal Server Error"
* }
*
* @apiExample {json} Example Request:
* POST /api/movies
*
* {
* "category_id": 3,
* "title": "Watchmen",
* "director": "Zack Snyder",
* "date": "2009",
* "plot": "In a version of 1985 where superheroes exist...",
* "genre": "Action",
* "image": "/uploads/watchmen.jpeg"
* }
  */


//endpoint to create a movie
export async function POST(req:NextRequest)
{
    try
    {
          //create the body 
          const body:MovieBody  = await req.json();

          //create the movie's array
          const {category_id, title, director ,date,plot,genre,image} = body;


          //return an error message if inputs are empty
          if (!category_id || !title || !director || !date || !plot || !genre || !image) {
    return NextResponse.json(
        { message: "Please provide all movie fields" },
        { status: 400 }
    );
}


    //create a new object
    const movie_create = new MovieModel();

    //call the function to create the movie. functional handles all errors, and catch block returns them
    const create_new_movie = await movie_create.CreateMovie(category_id, title, director ,date,plot,genre,image);

    //if all goes well return a success message
    return NextResponse.json({message:'Success, movie created',MovieModel:create_new_movie},{status:201});



    }catch(e)
    {
        //return the backend errors if any
        if(e instanceof AppError)
        {
            return NextResponse.json(
            {
                message: e.message
            },
            { status: e.statusCode }
        );

        }
    }

    return NextResponse.json({message:`Internal Server Error`, },{status:500}) //return a generic error
  
}


