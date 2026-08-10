//this file contains all the code to fetch the backend endpoints which consider categories

//import category type
import CategoryType  from "@/types/category_type";

//create a function to retrieve all categories using the api endpoint
export async function FetchAllCategories():Promise<CategoryType[]>
{
   //try to fetch the categories
   const data = await fetch('http://localhost:3000/api/categories');

   //return an error message if fetch failed
   if(!data.ok)
   {
    //retrieve the error from backend and delegate it into a variable
    const errorMessage = await data.json();
    //return the error
    throw new Error(errorMessage.message);
   }

   //if all goes well and fetch works return the categories
   //first convert the object into json format
   const categories = await data.json();

   //return the categories
   return categories.Categories;
}


