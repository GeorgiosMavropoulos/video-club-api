//this file contains a Movie Interface to store all movie's info

//create a movie Props interface. this contains all movie's data that will be displayed in frontend
type MovieType=
{
    id:number;
    category_id:number;
    title:string;
    director:string;
    date:string;
    plot:string;
    genre:string;
    image:string;

}

export default MovieType;


