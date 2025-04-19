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
 authors: [{ name: "Saad Karim", url: "https://alsaadkarim.com" }],
 creator: "Saad Karim",
 metadataBase: new URL("https://alsaadkarim.com"),
 openGraph: {
  title: "Contact | Saad Karim – Front-End Developer",
  description:
   "Reach out to Saad Karim for front-end development services using modern web technologies.",
  url: "https://alsaadkarim.com/contact",
  siteName: "Saad Karim",
  images: [
   {
    url: "/saad-social-profile.png",
    width: 1200,
    height: 630,
    alt: "Contact Saad Karim",
   },
  ],
  locale: "en_US",
  type: "website",
 },
 twitter: {
  card: "summary_large_image",
  title: "Contact | Saad Karim – Front-End Developer",
  description:
   "Connect with Saad Karim to discuss your web development projects.",
  images: ["/saad-social-profile.png"],
  creator: "@alsaadkarim", // Replace with your Twitter handle if available
 },
 alternates: {
  canonical: "https://alsaadkarim.com/contact",
 },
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
