//this file contains the code to create a movie card component

import Image from 'next/image'

import DeleteButtonComponent from './DeleteButtonComponent';

//import update movie button
import UpdateButtonComponent from './UpdateMovieButtonComponent';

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
<article className="group flex flex-col overflow-hidden rounded-[10px] bg-[#15171f] ring-1 ring-white/[0.08] transition-all duration-300 hover:-translate-y-1 hover:ring-amber-400/30 hover:shadow-2xl hover:shadow-black/60">

  <div className="relative aspect-[2/2.4] w-full overflow-hidden bg-black">
    <Image
      src={image}
      alt={title}
      fill
      sizes="(max-width: 540px) 100vw, (max-width: 1024px) 33vw, 25vw"
      className="object-cover transition-transform duration-500 group-hover:scale-105"
    />
  </div>

  <div className="flex flex-1 flex-col px-4 pb-3.5 pt-4">
    <h2 className="truncate text-[22px] font-bold leading-tight text-[#f1ede4]" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
      {title}
    </h2>

    <div className="mt-2 mb-2 flex items-center gap-2">
      <span className="rounded-[4px] border border-amber-400/30 bg-amber-400/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-400">
        {genre}
      </span>
      <span className="text-xs font-semibold tabular-nums text-zinc-400">{date}</span>
    </div>

    <p className="mb-2 truncate text-xs italic text-zinc-400">{director}</p>

    <p className="line-clamp-2 min-h-[38px] text-[12.5px] leading-relaxed text-zinc-500">
      {plot}
    </p>

    <div className="mt-2 flex items-center justify-between border-t border-white/[0.1] pt-4">
  <UpdateButtonComponent movieId={id} />
  <DeleteButtonComponent movieId={id} />
</div>
  </div>
</article>
);




}