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


//add category function
export async function AddCategory(category_name:string) 
{
  

   //fetch add category endpoint
   const data = await fetch('http://localhost:3000/api/categories',{
      method: 'POST',
      headers: {
          'Content-Type': 'application/json', // Critical for sending JSON
        },

   body: JSON.stringify({
         
          category_name: category_name
          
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
       alert(result.message ||'Category created with success!');
               //Refresh the page or update state to reflect the change
   


   
}

//create delete category method
export async function DeleteCategory(category_name:string)
{
       //try to fetch delete method
    const data = await fetch(`http://localhost:3000/api/categories/${category_name}`, {
        method: 'DELETE',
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
       alert(result.message ||'Category has been deleted with success!');
               //Refresh the page or update state to reflect the change
                  
      window.location.reload(); 
   

}


