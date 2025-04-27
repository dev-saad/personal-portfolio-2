import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
 return (
  <section className="py-20 h-full flex justify-center items-center my-auto">
   <div className="max-w-max">
    <main className="sm:flex">
     <p className="text-4xl font-bold tracking-tight text-primary/70 sm:text-5xl">
      404
     </p>
     <div className="sm:ml-6">
      <div className="sm:border-l sm:border-gray-200 sm:pl-6">
       <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
        Page not found
       </h1>
       <p className="mt-2 text-base text-primary/70">
        Please check the URL in the address bar and try again.
       </p>
      </div>
      <div className="mt-10 flex space-x-3 sm:border-l sm:border-transparent sm:pl-6">
       <Link
        href="/"
        className=" inline-flex items-center gap-1 text-base font-light text-muted-foreground transition-colors hover:text-foreground py-1.5 px-3 hover:bg-primary/5 rounded-sm duration-300 group">
        <ArrowLeftIcon className="h-7 w-7 duration-300 origin-right group-hover:scale-x-125" />
        <span>Go back to home</span>
       </Link>
      </div>
     </div>
    </main>
   </div>
  </section>
 );
}
