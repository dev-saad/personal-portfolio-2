import { ContactForm } from "@/components/ContactForm";
import Section from "@/components/Section";

export const metadata = {
 title: "Contact | Saad Karim – Front-End Developer",
 description:
  "Get in touch with Saad Karim, a freelance front-end developer specializing in React, Next.js, and Tailwind CSS. Let’s discuss your project needs.",
 keywords: [
  "Contact Saad Karim",
  "Front-end developer contact",
  "React developer contact",
  "Next.js developer contact",
  "Freelance web developer Bangladesh",
 ],
};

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
