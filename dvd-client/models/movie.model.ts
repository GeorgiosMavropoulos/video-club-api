
import db from '@/lib/db';

//import app error class
import AppError from '@/errors/AppError';

//this file contains movie's model methods in order not to execute queries directly from the api


interface Categories { //I use this interface since I have to declare the categories properties into some methods which interact with the DB tables
    id: number;
    category_name: string;
}

class MovieModel {

   //declare properties
    private title: string;
    private id: number;
   private  category_id: number;
    private director: string;
    private date: string;
    private plot: string;
    private image: string;


    //declare a constructor
    constructor(title:string ="",id:number = 0,director:string ="",date:string ="",plot:string ="",image:string ="", category_id:number =0)
    {
        //initialize the proprties
        this.title = title;
        this.id = id;
        this.director = director;
        this.date = date;
        this.image = image;
        this.plot =plot;
        this.category_id = category_id
    }

    

    //create setter and getter methods
   public setTitle(title_to_set:string): void
    {
       this.title = title_to_set ;
    }

    public getTitle() :string
    {
        return this.title;
    }
    public getId(): number {
        return this.id;
    }

    public setId(id: number): void {
        this.id = id;
    }

    public getCategoryId():number
    {
        return this.category_id;
    }

    public setCategoryId(category_id: number):void{
        this.category_id = category_id
        
    }

    public getDirector(): string {
        return this.director;
    }

    public setDirector(director: string): void {
        this.director = director;
    }

    public getDate(): string {
        return this.date;
    }

    public setDate(date: string): void {
        this.date = date;
    }

    public getPlot(): string {
        return this.plot;
    }

    public setPlot(plot: string): void {
        this.plot = plot;
    }

    public getImage(): string {
        return this.image;
    }

    public setImage(image: string): void {
        this.image = image;
    }

 


    //get all movies method
   public  GetAllMovies()
    {
        //create a DB object if connection is active, else the helper method below will return an error
        const database = this.GetDataBase();
        

        //create an object to store the retrived movies
        const movies = database ? database.prepare('Select * From movies').all() : [];

        //return an error message if no movie exists
        if(movies.length === 0)
        {
            throw new AppError("Currently there aren't any movies available", 404);

        }

         return movies;//return movies if all goes well
       
        
        
    }


    //method to create a new movie
    public CreateMovie(category_id:number,title:string,director:string, date:string, plot:string, genre:string,image:string)
    {

            //create a DB object if connection is active, else the helper method below will return an error
           const database = this.GetDataBase();

     
        //return an error message if movie's title is duplicated
        const movie_title = database.prepare('Select *FROM movies where title = ?').get(title);

        if(movie_title)
        {
            throw new AppError("There's another movie with the same title",409);

        }

        //search if category id exists and genre matches with a category name. category needs to has a correct category id + category_name
        const category_exists= database.prepare('Select *FROM categories where id = ? and category_name = ?').get(category_id,genre);

        //return an error message if category id does not exists
        if(!category_exists)
        {
            throw new AppError("The category does not exists",404);
        }

        
     
           //create an object to delegate the query
    const create_movie = database.prepare(`Insert into movies (category_id, title, director, date, plot, genre, image) values (?,?,?,?,?,?,?)`).run(category_id,title,director,date,plot,genre,image);


     

      //return an error message if something goes wrong
      if (create_movie.changes === 0) {
      throw new AppError("Movie could not be created", 500);
}

  //if all goes well return the object
    return create_movie;

    }


    //Update movie method
public UpdateMovie(
    movie_id: number,
    category_id: number,
    title: string,
    director: string,
    date: string,
    plot: string,
    genre: string,
    image: string
)
{
    //create a DB object if connection is active, else the helper method below will return an error
    const database = this.GetDataBase();

    //return an error message if the movie does not exist. MovieExists() function queries the DB to search for the movie
    if(!this.GetMovieById(movie_id))
    {
        throw new AppError(`The movie you are looking for does not exist`,404);
    }


    //validate if the genre matches with a category_id from DB
    if(!this.Validate_CategoryId_Match_Genre(category_id, genre))
    {
        throw new AppError("The category/genre you are looking for does not exist",404);
    }


    //validate that title is not duplicated
    const duplicated_tile = database
        .prepare('Select *FROM movies where title = ? and id !=?')
        .get(title,movie_id);


    //return an error message if title is duplicated
    if(duplicated_tile)
    {
        throw new AppError("There's another movie with the same title",409);
    }


    //capitalize title,director,genre first letters
    const formattedTitle = this.FormatText(title);
    const formattedDirector = this.FormatText(director);
    const formattedGenre = this.FormatText(genre);


    //create an object to delegate the query
    const update_movie = database
        .prepare(`Update movies set category_id =?, title =?, director =?, date =?, plot=?, genre=?,image=? where id = ?`)
        .run(
            category_id,
            formattedTitle,
            formattedDirector,
            date,
            plot,
            formattedGenre,
            image,
            movie_id
        );


    //if all goes well return the update_movie object
    return update_movie;
}


//create a helper method to search if category match genre, since it's going to be used from update and create movie method
private Validate_CategoryId_Match_Genre(
    category_id: number,
    genre: string
): Boolean
{
    //create a DB object if connection is active, else the helper method below will return an error
    const database = this.GetDataBase();


    //search if category id exists and genre matches with a category name. category needs to has a correct category id + category_name, otherwise user will retrieve an error message
    const category_exists = database
        .prepare('Select *FROM categories where id = ? and category_name = ?')
        .get(category_id,genre);


    //return an error message if category id does not exists
    if(!category_exists)
    {
        return false;
    }
    else
    {
        return true; //return true if category exists
    }
}


//method to capitalize movie's first letter and keep the rest lowercase
private FormatText(text:string)
{
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();//capitalizing the first letter
}



//create a method to retrieve a movie from DB based on its id
public GetMovieById(movie_id:number)
{

   //create a DB object if connection is active, else the helper method below will return an error
    const database = this.GetDataBase();

    
    //send the query to retrieve the movie
    const movie = database
        .prepare('SELECT * FROM movies WHERE id = ?')
        .get(movie_id);

    //return an error message if movie does not exist
    if(!movie)
    {
        throw new AppError(`The movie you are looking for does not exist`,404);
            
    }

    //return the movie if the query found it
    return movie;

}



//delete movie by id method
public DeleteMovie(movie_id:number)
{
     //create a DB object if connection is active, else the helper method below will return an error
    const database = this.GetDataBase();


    //validate that a movie with the given id actually exists
   this.GetMovieById(movie_id)
    
        //execute the query
        const statement = database.prepare('Delete FROM movies where id = ?').run(movie_id);

        //return an error message if query fails
        if(statement.changes === 0)
        {
            throw new AppError('Deletion failed',204);

          
        }
      //else return the statement
            return statement;

}



//search movie by title method
public SearchMovieByTitle(title:string)
{

      //create a DB object if connection is active, else the helper method below will return an error
    const database = this.GetDataBase();


    //format the title (First letter == Capital and the other lowercase)
   let formattedTitle = this.FormatText(title);

   //execute the query
   const movies = database.prepare(`Select *FROM movies where title LIKE ?`).all(`%${formattedTitle}%`);

   //return an error message if movie does not exist
   if(movies.length === 0)
   {
     throw new AppError(`The movie ${formattedTitle} does not exist`,400);
   }

   //if all goes well return the movie
   return movies;

}


//method to retrieve all movies belonging to a category
public GetMoviesByCategory(category_name:string)
{
    //create a DB object if connection is active, else the helper method below will return an error
    const database = this.GetDataBase();

    //format category name
    const formattedCategoryName = this.FormatText(category_name);

    //validate that this category exists
    const category_exists = database
        .prepare('SELECT * FROM categories WHERE category_name = ?')
        .get(formattedCategoryName) as Categories | undefined;

    //return an error message if category does not exist
    if(!category_exists)
    {
        throw new AppError(
            `The category ${formattedCategoryName} does not exist`,
            404
        );
    }

    //match category_name with category_id since movies table stores category_id and not category_name
    const category_id = category_exists.id;

    //if category exists retrieve all movies under the specific category
    const retrieve_movies = database
        .prepare('SELECT * FROM movies WHERE category_id = ?')
        .all(category_id);

    //return an error message if no movie exists under this category
    if(retrieve_movies.length === 0)
    {
        throw new AppError(
            `Currently there aren't any movies in category: ${formattedCategoryName}`,
            400
        );
    }

    //if at least one movie exists return it
    return retrieve_movies;
}



    //helper method to return an error message if system cannot establish db conneciton
    private  isConnected(): Boolean
    {
          if (!db) {
        
        return false; 
    }
    else 
    {
        return true;
    }

    }

    //create a helper method to establish connection with DB
    private GetDataBase(){

        if(!this.isConnected())
        {
              throw new AppError("Database connection failed",500); //throw an exception if connection has not been established
          
        }
        return db!;//return the database if connction has been established

    }







}


//export movie model
export default MovieModel;
