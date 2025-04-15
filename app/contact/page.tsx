import { ContactForm } from "@/components/ContactForm";
import Section from "@/components/Section";

const Contact = () => {
 return (
  <Section title="Contact" sectionClass="!py-0">
   <div className="max-w-3xl mx-auto">
    <ContactForm />
   </div>
  </Section>
 );
};

export default Contact;
