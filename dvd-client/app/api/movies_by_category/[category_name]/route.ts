//this file contains the route to fetch movies by category
//import database
import db from '@/lib/db';

//import next response + request
import { NextRequest, NextResponse } from 'next/server';


//import the error class
import AppError from '@/errors/AppError';
import MovieModel from '@/models/movie.model';


//create an interface to get category's name from the URL
interface RouteContext
{
      params: Promise<{ category_name: string;}>//create the Promise
}


//create get movies by category endpoint
export async function GET(req:NextRequest, {params}:RouteContext)
{


    //try-catch for error handling
    try
    {
         //create an object to delegate the params
    const resolvedParams = await params;

    //get category's name from the params
    const category_name = resolvedParams.category_name;

    //return an error if user didn't provide category name

    if(!category_name)
    {
        return NextResponse.json({message:'Please provide category name'},{status:404});
    }

    //create movies object
    const movies = new MovieModel();

    //retrieve all movies belonging to the given category using the method GetMoviesByCategory. The method throws errors if any and the catch block displays them
    const retrieved_movies = await movies.GetMoviesByCategory(category_name);

    //return the retrieved movies if any, otherwise the backend will return an error message
    return NextResponse.json({message:'Success',MovieModel:retrieved_movies},{status:200});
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