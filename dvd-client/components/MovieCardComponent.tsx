//this file contains the code to create a movie card component

import Image from 'next/image'

import DeleteButtonComponent from './DeleteButtonComponent';

//create a movie props object
interface MovieProps
{
    id: number;
    title:string;
    director:string;
    date:string;
    plot:string;
    genre:string;
    image:string;
}





//create the component function
export async function MovieCard({id,title,director,date,plot,genre,image}:MovieProps)
{
 
    //create the card
return (
  <article className="group overflow-hidden rounded-2xl bg-zinc-800 shadow-xl ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:ring-white/20">

    {/* Poster */}
    <div className="relative aspect-[4/3] overflow-hidden">
      <Image
        src={image}
        alt={title}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="object-cover transition duration-500 group-hover:scale-105"
      />
    </div>

    {/* Movie Information */}
    <div className="bg-slate-800">

      {/* Title */}
      <h2 className="text-2xl font-black leading-tight tracking-tight text-white">
        {title}
      </h2>

      {/* Genre & Date */}
      <div className="mt-3 flex items-center gap-3">
        <span className="rounded-lg bg-amber-400 px-3 py-1 text-sm font-black uppercase tracking-wide text-zinc-950">
          {genre}
        </span>

        <span className="text-lg font-bold text-amber-400">
          {date}
        </span>
      </div>

      {/* Director */}
      <p className="mt-4 text-lg font-bold text-zinc-100">
        {director}
      </p>

      {/* Plot */}
      <p className="mt-3 line-clamp-3 text-base font-medium leading-6 text-zinc-300">
        {plot}
      </p>

       <div className="flex items-center justify-center">
        <DeleteButtonComponent movieId={id} />
      </div>
      
    </div>

  </article>
)


}