'use client'

import { ThemeContext } from "@/context/ThemeContext";
import  { useContext } from "react";

type DataType = {
  year: string;
  title: string;
  school: string;
};

const educationData: DataType[] = [
  {
    year: "2019 - 2023",
    title: "BE - Computer Science",
    school: "Chandigarh University",
  },
  {
    year: "2018 - 2019",
    title: "Intermediate",
    school: "Army Public School NO1, Roorkee, Uttarakhand",
  },
  {
    year: "2016 - 2017",
    title: "High School",
    school: "Army Public School NO1, Roorkee, Uttarakhand",
  },
];

const Resume = () => {
  const dataContext = useContext(ThemeContext);
  if (!dataContext) return null;
  const { theme } = dataContext;
  return (
    <div className={`${theme === 'dark' ? "bg-primary" :"bg-white shadow-2xl"} rounded-lg p-5 sm:p-12`} id="resume">
      <div className="roboto-mono">
        <span className={`${theme === 'dark' ? "[-webkit-text-stroke:1px_#fff]" : "[-webkit-text-stroke:1px_#000]"} text-transparent opacity-30 text-4xl font-bold poppins`}>
          RESUME
        </span>
        <h2 className="-mt-6.5 font-bold">// RESUME</h2>
      </div>
      <div className="mt-4">
        <h1 className="text-4xl font-bold">Education & Experience</h1>
        <p className="sm:w-[70%] mt-2">
          My educational journey is a testament to my passion for learning,
          fostering a strong foundation for my professional endeavors.
        </p>
      </div>
      <div className={`${theme === 'dark' ? "border-[#ffffff33]" : "border-black"} relative border-l border-dashed  pl-4 mt-10`}>
        <div className="text-3xl mb-6 text-black">
          <i className="bi bi-mortarboard"></i>
        </div>

        {educationData.map((edu, index) => (
          <div key={index} className="relative mb-10 last:mb-0 group">
            {/* Connector Dot */}
            <span className={`${theme === 'dark' ? "bg-white" : "bg-black"} absolute w-3 h-3 rounded-full -left-[22px] top-2`} />

            {/* Horizontal dashed connector */}
            <span className={`${theme === 'dark' ? "border-[#ffffff33]" : "border-black"} absolute border-t border-dashed  -left-[18px] top-3 w-5`} />

            {/* Badge */}
            <span className={`${theme === 'dark' ? "border-[#ffffff33]" : "border-black"} inline-block border border-dashed rounded-full px-4 py-1 text-[0.8rem] uppercase tracking-wide font-medium mb-2 group-hover:text-black transition`}>
              {edu.year}
            </span>

            {/* Title + School */}
            <h5 className="font-semibold text-lg">{edu.title}</h5>
            <p className="text-sm text-gray-700">@ {edu.school}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Resume;
