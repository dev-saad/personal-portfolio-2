interface SectionProps {
 children: React.ReactNode;
 title: string;
 rightColClass?: string;
 sectionClass?: string;
 containerClass?: string;
 contentWrapperClass?: string;
}

const Section: React.FC<SectionProps> = ({
 children,
 title,
 rightColClass,
 sectionClass,
 containerClass,
 contentWrapperClass,
}) => {
 return (
  <section className={`${sectionClass}`}>
   <div className={`container container-padding relative ${containerClass}`}>
    <div
     className={`w-full max-w-7xl flex justify-between flex-col sm:flex-row gap-7 modeChangeTransition ${contentWrapperClass}`}>
     <h2 className="w-full sm:w-auto text-2xl md:text-3xl md:sticky md:top-30 h-fit mr-6 min-w-[6.25rem] modeChangeTransition py-4 sm:py-0">
      {title}
     </h2>
     <div className={`flex-1 max-w-5xl ${rightColClass}`}>{children}</div>
    </div>
   </div>
  </section>
 );
};

export default Section;
