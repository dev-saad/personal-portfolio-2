"use client";

import useScrollStore from "@/stores/useScrollStore";
import { useMediaQuery } from "@react-hook/media-query";
import { motion } from "motion/react";
import Link from "next/link";
import { Button } from "./ui/button";

const Footer = () => {
 const socialLinks = [
  {
   link: "https://x.com/alsaadkarim",
   Icon: (
    <svg
     role="img"
     viewBox="0 0 24 24"
     xmlns="http://www.w3.org/2000/svg"
     className="pt-[5px] pl-[5px] pb-[2px]">
     <title>X</title>
     <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
   ),
  },
  {
   link: "https://www.linkedin.com/in/alsaadkarim/",
   Icon: (
    <svg
     xmlns="http://www.w3.org/2000/svg"
     role="img"
     width="100%"
     height="100%"
     viewBox="0 0 24 24"
     fill="none"
     strokeWidth="1.6"
     strokeLinecap="round"
     strokeLinejoin="round">
     <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
     <rect width="4" height="12" x="2" y="9" />
     <circle cx="4" cy="4" r="2" />
    </svg>
   ),
  },
  {
   link: "https://www.behance.net/alsaadkarim ",
   Icon: (
    <svg
     width="100%"
     height="100%"
     className="pt-1"
     viewBox="0 0 24 16"
     xmlns="http://www.w3.org/2000/svg">
     <g clipPath="url(#clip0_826_2)">
      <path d="M16.969 12.927C17.2235 13.1627 17.5232 13.3442 17.85 13.4606C18.1768 13.577 18.5238 13.6258 18.87 13.604C19.4186 13.6179 19.9566 13.451 20.401 13.129C20.763 12.894 21.037 12.545 21.18 12.139H23.765C23.4896 13.2967 22.8173 14.3214 21.865 15.035C20.9508 15.6417 19.8706 15.9492 18.774 15.915C17.9913 15.9252 17.2146 15.778 16.49 15.482C15.8342 15.2088 15.2462 14.7955 14.767 14.271C14.2898 13.7216 13.9231 13.0853 13.687 12.397C13.4223 11.6274 13.2927 10.8178 13.304 10.004C13.299 9.20399 13.433 8.40899 13.7 7.65499C14.0601 6.59474 14.746 5.67538 15.6597 5.02815C16.5735 4.38092 17.6683 4.03893 18.788 4.05099C19.615 4.03384 20.4327 4.2276 21.164 4.614C21.825 4.976 22.395 5.48399 22.832 6.09899C23.2784 6.74394 23.5984 7.46774 23.775 8.23199C23.969 9.05299 24.038 9.89799 23.98 10.74H16.281C16.218 11.53 16.465 12.314 16.969 12.927ZM6.947 0.0839947C7.59529 0.0722527 8.24263 0.138733 8.875 0.281995C9.40769 0.398052 9.91338 0.614582 10.365 0.919995C10.783 1.22299 11.113 1.63099 11.323 2.10199C11.564 2.68099 11.68 3.30499 11.664 3.93199C11.6919 4.6212 11.5159 5.30334 11.158 5.89299C10.7822 6.44962 10.2628 6.8943 9.655 7.18C10.4802 7.40229 11.199 7.91187 11.682 8.61699C12.146 9.36399 12.379 10.232 12.352 11.111C12.3679 11.8117 12.2232 12.5068 11.929 13.143C11.6574 13.6986 11.2591 14.1827 10.766 14.556C10.2593 14.926 9.68875 15.1995 9.083 15.363C8.45517 15.5369 7.80648 15.6241 7.155 15.622H0V0.0839947H6.947ZM6.712 12.984C7.02 12.988 7.328 12.955 7.628 12.885C7.90234 12.8247 8.16244 12.712 8.394 12.553C8.622 12.395 8.805 12.182 8.928 11.934C9.07 11.617 9.136 11.271 9.119 10.925C9.14994 10.6091 9.10817 10.2903 8.99689 9.99304C8.88561 9.69578 8.70777 9.42792 8.477 9.20999C7.98742 8.84991 7.38781 8.67137 6.781 8.70499H3.241V12.984H6.712ZM20.347 7.01699C20.1316 6.80153 19.8725 6.63478 19.5872 6.528C19.3018 6.42121 18.9969 6.37688 18.693 6.39799C18.2895 6.38235 17.8888 6.47158 17.53 6.65699C17.2457 6.81328 16.995 7.02394 16.792 7.277C16.6112 7.51363 16.4768 7.78237 16.396 8.06899C16.322 8.30799 16.276 8.55399 16.259 8.80299H21.028C20.9862 8.15328 20.7496 7.53123 20.349 7.01799L20.347 7.01699ZM6.534 6.369C7.04366 6.38984 7.54533 6.23719 7.957 5.93599C8.356 5.58099 8.564 5.05599 8.517 4.52299C8.52997 4.21602 8.46892 3.91043 8.339 3.63199C8.22817 3.41078 8.05643 3.22585 7.844 3.09899C7.62857 2.95934 7.38644 2.86603 7.133 2.82499C6.85803 2.77123 6.57813 2.74676 6.298 2.75199H3.241V6.383H6.534V6.369ZM21.62 1.12199H15.644V2.64899H21.62V1.12199Z" />
     </g>
     <defs>
      <clipPath id="clip0_826_2">
       <rect width="24" height="16" />
      </clipPath>
     </defs>
    </svg>
   ),
  },
  {
   link: "https://github.com/dev-saad",
   Icon: (
    <svg
     role="img"
     viewBox="0 0 24 24"
     xmlns="http://www.w3.org/2000/svg"
     className="p-0.5">
     <title>GitHub</title>
     <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
   ),
  },
 ];
 const isMd = useMediaQuery("(width >= 48rem)");

 const isSticky = useScrollStore((s) => s.isFooterSticky);
 const direction = useScrollStore((s) => s.scrollDirection);
 const isPageScrollable = useScrollStore((s) => s.isPageScrollable);
 const isFirefoxMobile =
  typeof navigator !== "undefined" &&
  /Firefox\/\d+.*Mobile|Mobile.*Firefox/.test(navigator.userAgent);
 const footerMotion = {
  initial: {
   rotate: 0.02,
   height: isFirefoxMobile
    ? "65px"
    : !isPageScrollable
    ? isMd
      ? "142px"
      : "100px"
    : isSticky
    ? isMd
      ? "80px"
      : "65px"
    : isMd
    ? "142px"
    : "100px",
  },
 };
 console.log(direction);
 return (
  <motion.footer
   className={`fixed bottom-0 left-0 w-full max-w-dvw`}
   animate={{
    opacity: 1,
    rotate: 0,
    backgroundColor: !isPageScrollable
     ? "transparent"
     : isSticky
     ? "hsl(from var(--switchColor) h s l / 0.5)"
     : "transparent",
    backdropFilter: !isPageScrollable
     ? "blur(0px)"
     : isSticky
     ? "blur(16px)"
     : "blur(0px)",
   }}
   initial={{
    opacity: 0,
    rotate: 0.02,
    backgroundColor: "transparent",
   }}>
   <motion.div
    className="container flex items-center justify-between flex-wrap will-change-transform"
    transition={{
     type: "spring",
     stiffness: 300,
     damping: 15,
    }}
    variants={footerMotion}
    initial="initial"
    animate="initial">
    <Link href="mailto:hello@alsaadkarim.com">
     <Button variant="link" size="sm" className="px-0">
      <span className="hidden 2sm:block text-current">
       hello@alsaadkarim.com
      </span>
      <span className="block 2sm:hidden text-current">mail.me</span>
     </Button>
    </Link>
    <div className="flex items-baseline gap-3 md:gap-3">
     {socialLinks.map(({ link, Icon }, index) => (
      <Link
       key={index}
       href={link}
       target="blank"
       className="h-6 md:h-[34px] aspect-square fill-primary stroke-0 stroke-primary flex items-baseline hover:fill-secondary hover:stroke-secondary transition-all duration-300 ease-in-out ">
       {Icon}
      </Link>
     ))}
    </div>
   </motion.div>
  </motion.footer>
 );
};

export default Footer;
