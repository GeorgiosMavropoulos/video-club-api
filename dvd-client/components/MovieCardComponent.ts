//this file contains the code to create a movie card component


//import use state 

'use server';


//create a movie Props interface
interface MovieProps
{
    title:string;
    director:string;
    date:string;
    plot:string;
    genre:string;
    image:string;

}

//create the component function
export default function MovieCard({title,director,date,plot,genre,image}:MovieProps)
{
 




}