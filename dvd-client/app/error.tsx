//Error page

'use client';

interface ErrorPageProps { //create an interface of the error
  error: Error & { digest?: string };
  reset: () => void; //reset the error page
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-zinc-950 px-6 text-center">
      
      <h1 className="text-4xl font-black text-white">
        Something went wrong
      </h1>

      <p className="mt-4 max-w-md text-lg text-zinc-400">
        {error.message}
      </p>

      <button
        onClick={() => reset()}
        className="mt-6 rounded-xl bg-amber-400 px-6 py-3 text-lg font-bold text-zinc-950 transition hover:bg-amber-300"
      >
        Try Again
      </button>

    </div>
  );
}