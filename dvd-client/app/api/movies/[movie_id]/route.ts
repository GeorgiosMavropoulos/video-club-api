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