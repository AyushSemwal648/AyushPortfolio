import { ThemeContext } from "@/context/ThemeContext";
import React, { useContext } from "react";

const Contact = () => {
  const dataContext = useContext(ThemeContext);
  if (!dataContext) return null;
  const { theme } = dataContext;
  return (
    <div className={`${
        theme === "dark" ? "bg-primary" : "bg-white shadow-2xl"
      } rounded-lg p-5 sm:p-12`} id="contact">
      <div className="roboto-mono">
        <span className={`${
            theme === "dark"
              ? "[-webkit-text-stroke:1px_#fff]"
              : "[-webkit-text-stroke:1px_#000]"
          } text-transparent opacity-30 text-4xl font-bold poppins`}>
          GET IN TOUCH
        </span>
        <h2 className="-mt-6.5 font-bold">// GET IN TOUCH</h2>
      </div>
      <div className="mt-4">
        <h1 className="text-4xl font-bold">Let's Connect</h1>
        <p className="sm:w-[70%] mt-2">
          Connect with me to explore collaborations, discuss opportunities, or
          simply share your thoughts. Let's create something remarkable
          together.
        </p>
      </div>
      <ul className="flex flex-wrap gap-2 sm:gap-10 mt-4">
        <li className="py-1 px-3 border border-dashed rounded-full"> 
          <a href="tel:+917906751854" target="_blank" className="text-sm">Phone: +917906751854</a>
        </li>
        <li className="py-1 px-3 border border-dashed rounded-full"> 
          <a href="mailto:ayushsemwal648@gmail.com" target="_blank" className="text-sm">Email: ayushsemwal648@gmail.com</a>
        </li>
        <li className="py-1 px-4 border border-dashed rounded-full"> 
          <a href="" target="_blank" className="text-sm">Address: Laxmi Nagar, New Delhi , India</a>
        </li>
      </ul>
    </div>
  );
};

export default Contact;
