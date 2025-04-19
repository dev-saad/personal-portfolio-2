import ProjectsCarousel from "@/components/ProjectsCarousel";
import Section from "@/components/Section";
import { Button } from "@/components/ui/button";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
 title: "Projects | Saad Karim – Front-End Developer",
 description:
  "Explore web projects built with React, Next.js, Tailwind CSS, and more. See how I deliver fast, responsive, and modern websites for businesses.",
 keywords: [
  "Front-end projects",
  "Next.js portfolio",
  "React developer work",
  "Tailwind CSS projects",
  "Freelance web developer",
  "Saad Karim projects",
 ],
 authors: [{ name: "Saad Karim", url: "https://alsaadkarim.com" }],
 creator: "Saad Karim",
 metadataBase: new URL("https://alsaadkarim.com"),
 openGraph: {
  title: "Projects | Saad Karim – Front-End Developer",
  description:
   "Showcasing custom-coded websites built with modern web technologies. Discover how I help businesses go live with fast, responsive, and SEO-optimized solutions.",
  url: "https://alsaadkarim.com/projects",
  siteName: "Saad Karim",
  images: [
   {
    url: "/og-projects.jpg",
    width: 1200,
    height: 630,
    alt: "Saad Karim Project Showcase",
   },
  ],
  locale: "en_US",
  type: "website",
 },
 twitter: {
  card: "summary_large_image",
  title: "Projects | Saad Karim – Front-End Developer",
  description:
   "Explore my portfolio of modern, responsive websites built with React, Next.js, and Tailwind CSS.",
  images: [
   "https://alsaadkarim.com/projects-pictures/good-lawyer-banner.png?w=1920&q=75",
  ],
  creator: "@alsaadkarim", // Replace with your Twitter handle if available
 },
 alternates: {
  canonical: "https://alsaadkarim.com/projects",
 },
};

const Projects = () => {
 return (
  <Section
   title="Projects"
   sectionClass="my-auto"
   containerClass="!py-0"
   rightColClass="max-w-full"
   contentWrapperClass="max-w-full">
   <div className="w-full overflow-x-hidden flex flex-col">
    <ProjectsCarousel />
    <div className="flex items-center mt-10">
     <p className="text-base md:text-lg">
      Want an awesome website for your business too?:
      <Link href="/contact" className="inline-block">
       <Button variant="link" size="sm">
        Yes
       </Button>
      </Link>
     </p>
    </div>
   </div>
  </Section>
 );
};

export default Projects;

// <section className="my-auto">
//  <div className="container flex items-center">
//   <div className="w-full max-w-7xl flex gap-3 justify-between">
//    <h2 className="section-title modeChangeTransition">Projects</h2>
//    <div className="flex-1 max-w-5xl">
//     <div className="w-[141%] overflow-x-hidden">
//      <Carousel
//       opts={{
//        align: "start",
//        loop: true,
//        active: true,
//       }}
//       plugins={[
//        Autoplay({
//         delay: 3000,
//         stopOnMouseEnter: true,
//         stopOnInteraction: false,
//        }),
//       ]}
//       className="w-[110%]"
//       setApi={setApi}>
//       <CarouselContent className="ml-1.5 py-4">
//        {projects.map(({ image, title, techs, siteLink }, index) => (
//         <CarouselItem key={index} className="basis-1/2 pl-0">
//          <AspectRatio
//           ratio={16 / 9}
//           className={`w-full h-full relative duration-300 ${
//            current === index
//             ? "scale-100 ring-5 ring-primary/90"
//             : "scale-x-95 scale-y-90"
//           }`}>
//           <Image
//            src={image}
//            alt={title}
//            fill
//            objectFit="cover"
//            objectPosition="top"
//            className="select-none"
//           />
//           <div className="absolute inset-0 flex flex-col gap-5 items-center justify-center bg-noChangePrimary/50 text-white p-4 opacity-0 hover:opacity-100 transition-opacity duration-300 ease-in-out">
//            <Link href={siteLink ? siteLink : ""} target="_blank">
//             <Button
//              variant="secondary"
//              size="icon"
//              className="cursor-pointer hover:bg-noChangePrimary hover:scale-110">
//              <LinkIcon />
//             </Button>
//            </Link>
//            <div className="max-w-2xs flex justify-center flex-wrap">
//             {techs?.map((tech, index) => (
//              <Badge variant="secondary" key={index} className="mr-2 mt-2">
//               {tech}
//              </Badge>
//             ))}
//            </div>
//           </div>
//          </AspectRatio>
//         </CarouselItem>
//        ))}
//       </CarouselContent>
//      </Carousel>
//     </div>
//    </div>
//   </div>
//  </div>
// </section>
