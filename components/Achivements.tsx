import Image, { StaticImageData } from "next/image";
import java from "@/assets/images/javascript.png";
import cloud from "@/assets/images/Cloud computing.png";
import github from "@/assets/images/github.png";
import html from "@/assets/images/html css.png";
import { useContext } from "react";
import { ThemeContext } from "@/context/ThemeContext";

type AchivementsType = {
  image: StaticImageData;
  date: string;
  name: string;
  link: string;
};

const achivements: AchivementsType[] = [
  {
    image: cloud,
    date: "Dec 20, 2023",
    name: "Introduction to Cloud Computing",
    link: "https://coursera.org/verify/FE6W3KY7XFLG",
  },
  {
    image: html,
    date: "Jan 11, 2024",
    name: "Introduction to HTML, CSS, JavaScript",
    link: "https://www.coursera.org/account/accomplishments/certificate/Q93T7ZRPRMDQ",
  },
  {
    image: java,
    date: "Apr 26, 2022",
    name: "JavaScript For Beginners",
    link: "https://coursera.org/verify/specialization/5RZTQFVCT34D",
  },
  {
    image: github,
    date: "Jan 28, 2024",
    name: "Getting Started with Git and GitHub",
    link: "https://www.coursera.org/account/accomplishments/certificate/9EY2EMRE95TW",
  },
];

const Achivements = () => {
  const dataContext = useContext(ThemeContext);
  if (!dataContext) return null;
  const { theme } = dataContext;
  return (
    <div
      className={`${
        theme === "dark" ? "bg-primary" : "bg-white shadow-2xl"
      } rounded-lg p-5 sm:p-12`}
      id="blog"
    >
      <div className="roboto-mono">
        <span
          className={`${
            theme === "dark"
              ? "[-webkit-text-stroke:1px_#fff]"
              : "[-webkit-text-stroke:1px_#000]"
          } text-transparent opacity-30 text-4xl font-bold poppins`}
        >
          ACHIVEMENTS
        </span>
        <h2 className="-mt-6.5 font-bold">// ACHIVEMENTS</h2>
      </div>
      <div className="mt-4">
        <h1 className="text-4xl font-bold">Certificates</h1>
        <p className="sm:w-[70%] mt-2">
          My certificates reflect my commitment to continuous growth and mastery
          in FrontEnd Development, showcasing expertise validated by reputable
          institutions and industry leaders.
        </p>
      </div>
      <div className="grid gap-10 mt-4">
        {achivements.map((ach, index) => (
          <div
            className="flex flex-col sm:flex-row gap-2 sm:gap-4 items-center"
            key={index}
          >
            <div className="sm:w-[40%] overflow-hidden group relative">
              <Image
                src={ach.image}
                alt=""
                className="group-hover:scale-105 transition-all duration-300 group-hover:blur"
              />
              <p className="py-1 px-3 backdrop-blur-2xl absolute top-4 left-4 bg-black/20 text-white rounded-full">
                Coursera
              </p>
            </div>
            <div className="flex flex-col gap-4 mt-4">
              <p className={`${theme === 'dark' ? "text-white/50" : "text-black/50"}  text-sm`}>{ach.date}</p>
              <p className="font-bold text-xl sm:text-2xl">{ach.name}</p>
              <a
                className="border border-dashed py-1 px-4 rounded-full w-fit"
                href={ach.link}
                target="_blank"
              >
                Link
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Achivements;
