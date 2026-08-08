//this file contains the delete/put endpoints for movies

//import database
import db from '@/lib/db';

//import next response + request
import { NextRequest, NextResponse } from 'next/server';

//import movie model
//import MovieModel from '../../../models/movie.model';

//import the error class
import AppError from '@/errors/AppError';
import MovieModel from '@/models/movie.model';


//create a type of movie body since I am going to need it to create the PUT endpoint
type MovieBody = {
    movie_id:number;
    category_id: number;
    title: string;
    director: string;
    date: string;
    plot: string;
    genre: string;
    image: string;
};



//create an interface to store the parameter's type in order to provide a promise in TS 
interface RouteContext {
  params: Promise<{ movie_id: number;}>
}



/**

* @api {get} /api/movies/:movie_id Get a Movie by ID
* @apiName GetMovieById
* @apiGroup Movies
*
* @apiDescription
* Retrieves a specific movie from the database using its unique movie_id.
*
* The endpoint validates:
*
* * If the movie_id is provided
* * If a movie exists with the provided movie_id
*
* If the movie does not exist, the MovieModel throws an AppError
* which is caught by the endpoint and returned with the appropriate
* HTTP status code.
*
*
* @apiParam (URL Path) {Number} movie_id
* The unique identifier of the movie you want to retrieve.
*
*
* @apiSuccess (200 OK) {String} message
* Success message indicating that the movie was retrieved successfully.
*
* @apiSuccess (200 OK) {Object} MovieModel
* The movie object retrieved from the database.
*
* @apiSuccessExample {json} Success Response (200):
* {
* "message": "Success",
* "MovieModel": {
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
  "plot": "In a version of 1985 where superheroes exist, the murder of a colleague sends active vigilante Rorschach on the trail of a conspiracy.",
  ```
* ```
  "genre": "Action",
  ```
* ```
  "image": "/uploads/watchmen.jpeg"
  ```
* }
* }
*
*
* @apiError (400 Bad Request) {String} message
* It is returned when the movie_id is missing from the request URL.
*
* @apiErrorExample {json} Missing movie_id (400):
* {
* "message": "Please provide an id"
* }
*
*
* @apiError (404 Not Found) {String} message
* It is returned when no movie exists with the provided movie_id.
*
* @apiErrorExample {json} Movie Not Found (404):
* {
* "message": "The movie you are looking for does not exist"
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
* GET http://localhost:3000/api/movies/1
*
*
* @apiNotes
*
* * The movie_id is retrieved from the URL path.
* * The endpoint delegates the database query to the MovieModel class.
* * The MovieModel handles the validation of whether the requested movie exists.
* * AppError exceptions thrown by the MovieModel are caught and returned
* using their corresponding HTTP status code.
* * The endpoint returns HTTP 200 when the movie is successfully retrieved.
    */

//GET movie by id endpoint
export async function GET(req:NextRequest,{params}:RouteContext)
{

    //try-catch to implement error handling
    try
    {
        //get the params from the URL
    const resolvedParams = await params;

    //get the id from the params
    const id =  resolvedParams.movie_id;


    //Return an error message if Id has not been provided
    if(!id)
    {
        return NextResponse.json({message:'Please provide an id'},{status:400});
    }

    //if id has been provided, creating an object from MovieModel
    const movie = new MovieModel();

    //execute the DB query and delegate the result into an object
   const retrieved_movie = await movie.GetMovieById(id);

    //THE BACKEND handles the error if movie does not exist

    //return a success respond if all goes well
    return NextResponse.json({message:`Success`,MovieModel:retrieved_movie},{status:200});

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


/**

* @api {put} /api/movies/:movie_id Update a Movie
* @apiName UpdateMovie
* @apiGroup Movies
*
* @apiDescription
* Updates an existing movie using its unique movie_id.
*
* The endpoint validates:
*
* * If the movie_id is provided
* * If all required movie fields are provided
* * If the movie exists
* * If the provided category_id matches the provided genre
* * If another movie already has the same title
*
* The movie title, director and genre are formatted so that the first
* letter is uppercase and the remaining letters are lowercase.
*
*
* @apiParam (URL Path) {Number} movie_id
* The unique identifier of the movie you want to update.
*
*
* @apiBody {Number} category_id
* The unique identifier of the category.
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
* The plot/description of the movie.
*
* @apiBody {String} genre
* The genre of the movie. The genre must match the category_name
* associated with the provided category_id.
*
* @apiBody {String} image
* The path or URL of the movie image.
*
*
* @apiSuccess (200 OK) {String} message
* Success message indicating that the movie was updated.
*
* @apiSuccessExample {json} Success Response (200):
* {
* "message": "Success, the movie Watchmen has been updated",
* "MovieModel": {
* ```
  "changes": 1,
  ```
* ```
  "lastInsertRowid": 0
  ```
* }
* }
*
*
* @apiError (400 Bad Request) {String} message
* It is returned when one or more required movie fields are missing.
*
* @apiErrorExample {json} Missing movie field (400):
* {
* "message": "Please provide all movie fields"
* }
*
*
* @apiError (404 Not Found) {String} message
* It is returned when the movie does not exist or when the
* category_id does not match the provided genre.
*
* @apiErrorExample {json} Movie Not Found (404):
* {
* "message": "The movie you are looking for does not exist"
* }
*
* @apiErrorExample {json} Category/Genre Not Found (404):
* {
* "message": "The category/genre you are looking for does not exist"
* }
*
*
* @apiError (409 Conflict) {String} message
* It is returned when another movie already exists with the
* same title.
*
* @apiErrorExample {json} Duplicate Movie Title (409):
* {
* "message": "There's another movie with the same title"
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
* PUT http://localhost:3000/api/movies/1
*
* Request Body:
* {
* "category_id": 3,
* "title": "Watchmen",
* "director": "Zack Snyder",
* "date": "2009",
* "plot": "In a version of 1985 where superheroes exist, the murder of a colleague sends active vigilante Rorschach on the trail of a conspiracy.",
* "genre": "Action",
* "image": "/uploads/watchmen.jpeg"
* }
*
*
* @apiNotes
*
* * The movie_id is retrieved from the URL path.
* * The remaining movie information is retrieved from the request body.
* * The endpoint delegates validation and database operations to the MovieModel class.
* * AppError exceptions thrown by the MovieModel are caught and returned
* using their corresponding HTTP status code.
* * The endpoint returns HTTP 200 when the movie is successfully updated.
    */

//create PUT endpoint to update the movie. The most errors are being caught in backend end being returned inside the catch block

export async function PUT(req:NextRequest, {params}:RouteContext)
{


    //try-catch for error handling
    try
    {
        
     // Await the params object to resolve it
          const resolvedParams = await params;

          //retrieve the id from params
          const movie_id = resolvedParams.movie_id;

          //return an error message if id is missing
          if(!movie_id)
          {
            return NextResponse.json({message:`The id is missing`},{status:404});

          }

          //create the body
          const body:MovieBody = await req.json();

          
          //create the movie's array
          const {category_id, title, director ,date,plot,genre,image} = body;

          //return an error message if an input is missing
               
            if (!category_id || !title || !director || !date || !plot || !genre || !image) {
        return NextResponse.json(
            { message: "Please provide all movie fields" },
            { status: 400 }


    );
}

    //create the movie object
    const update_movie = new MovieModel();

    //call the update_movie function and delegate the result into an object
    const updated_movie = await update_movie.UpdateMovie(movie_id,category_id, title, director ,date,plot,genre,image)

    //return an error message if query fails
    if(!updated_movie)
    {
         //return the server error
         return NextResponse.json({message:`Querry failed`},{status:500});
    }
    //return the object with a success message if all goes well
    return NextResponse.json({message:`Success, the movie ${title} has been updated`,MovieModel:updated_movie},{status:200});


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



/**

* @api {delete} /api/movies/:movie_id Delete a Movie
* @apiName DeleteMovie
* @apiGroup Movies
*
* @apiDescription
* Deletes a specific movie from the database using its unique movie_id.
*
* The endpoint validates:
*
* * If the movie_id is provided
* * If a movie exists with the provided movie_id
* * If the movie can be successfully deleted
*
* The MovieModel handles the validation of whether the movie exists
* and throws an AppError if the movie cannot be found or deleted.
*
*
* @apiParam (URL Path) {Number} movie_id
* The unique identifier of the movie you want to delete.
*
*
* @apiSuccess (202 Accepted) {String} message
* Success message indicating that the movie was deleted successfully.
*
* @apiSuccess (202 Accepted) {Object} MovieModel
* The result returned by the database after the deletion.
*
* @apiSuccessExample {json} Success Response (202):
* {
* "message": "Success",
* "MovieModel": {
* ```
  "changes": 1,
  ```
* ```
  "lastInsertRowid": 0
  ```
* }
* }
*
*
* @apiError (400 Bad Request) {String} message
* It is returned when the movie_id is missing from the request URL.
*
* @apiErrorExample {json} Missing movie_id (400):
* {
* "message": "Please provide an id"
* }
*
*
* @apiError (404 Not Found) {String} message
* It is returned when no movie exists with the provided movie_id.
*
* @apiErrorExample {json} Movie Not Found (404):
* {
* "message": "The movie you are looking for does not exist"
* }
*
*
* @apiError (500 Internal Server Error) {String} message
* It is returned when an unexpected server error occurs or
* when the deletion fails.
*
* @apiErrorExample {json} Deletion Failed (500):
* {
* "message": "Deletion failed"
* }
*
* @apiErrorExample {json} Internal Server Error (500):
* {
* "message": "Internal server error"
* }
*
*
* @apiExample Example Request:
* DELETE http://localhost:3000/api/movies/1
*
*
* @apiNotes
*
* * The movie_id is retrieved from the URL path.
* * The endpoint delegates the deletion operation to the MovieModel class.
* * The MovieModel first verifies that the movie exists using GetMovieById().
* * If the movie does not exist, the MovieModel throws an AppError with
* status code 404.
* * If the deletion fails, the MovieModel throws an AppError with
* status code 500.
* * AppError exceptions thrown by the MovieModel are caught and returned
* using their corresponding HTTP status code.
  */


//delete movie endpoint
export async function DELETE(req:NextRequest,{params}:RouteContext)
{

    //try-catch for error handling
    try
    {

        //get the params from the URL
    const resolvedParams = await params;

    //get the id from the params
    const id =  resolvedParams.movie_id;


    //Return an error message if Id has not been provided
    if(!id)
    {
        return NextResponse.json({message:'Please provide an id'},{status:400});
    }

    //if id has been provided, creating an object from MovieModel
    const movie = new MovieModel();

    //execute the DB query and delegate the result into an object
   const delete_movie = await movie.DeleteMovie(id);

    //THE BACKEND handles the error if movie does not exist

    //return a success respond if all goes well
    return NextResponse.json({message:`Success`,MovieModel:delete_movie},{status:202});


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