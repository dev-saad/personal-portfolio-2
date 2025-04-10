import { ContactForm } from "@/components/ContactForm";

const Contact = () => {
 return (
  <section>
   <div className="container container-padding !pb-0">
    <div className="w-full max-w-7xl flex gap-3 justify-between">
     <h2 className="section-title modeChangeTransition">Contact</h2>
     <div className="flex-1 max-w-5xl">
      <div className="max-w-3xl mx-auto">
       <ContactForm />
      </div>
     </div>
    </div>
   </div>
  </section>
 );
};

export default Contact;
