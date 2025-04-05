import Link from "next/link";

export default function Home() {
 const about = [
  "5 years of experience in web development.",
  "Proficient in HTML, CSS, and JavaScript.",
  "Experience with React, Next.js, and Tailwind CSS.",
  "Strong understanding of responsive design and cross-browser compatibility.",
  "Experience with version control systems like Git.",
  "Good understanding of SEO principles.",
  "Experience with RESTful APIs and AJAX.",
 ];
 return (
  <>
   <section className="flex my-auto">
    <div className="container flex flex-col items-center justify-center gap-12">
     <div className="w-full max-w-5xl">
      <h2>
       <span className="text-7xl leading-23">
        Hi I&apos;m <br /> Saad
       </span>
       <span className="text-lg inline-block">
        {" "}
        A Front-End <br /> Developer
       </span>
      </h2>
      <div className="flex flex-col items-end gap-4 -mt-4">
       {about.map((item, index) => (
        <p
         className="text-lg text-right w-fit underline underline-offset-8 decoration-primary/40 decoration-2"
         key={index}>
         {item}
        </p>
       ))}
      </div>
     </div>
     <Link className="text-base px-1 py-1 btn" href="/about">
      More
     </Link>
    </div>
   </section>
  </>
 );
}
