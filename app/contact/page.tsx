import { ContactForm } from "@/components/ContactForm";
import Section from "@/components/Section";

const Contact = () => {
 return (
  <Section title="Contact" containerClass="!py-0" sectionClass="my-auto">
   <div className="max-w-3xl mx-auto">
    <ContactForm />
   </div>
  </Section>
 );
};

export default Contact;
