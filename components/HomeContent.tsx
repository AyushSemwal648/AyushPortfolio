"use client";

import { useContext, useEffect, useRef, useState } from "react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaReact,
  FaHtml5,
  FaNodeJs,
} from "react-icons/fa";
import { SiJavascript, SiMongodb, SiTypescript } from "react-icons/si";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import ToggleMenu from "./ToggleMenu";
import BgLine from "./BgLine";
import { ThemeContext } from "@/context/ThemeContext";
// @ts-ignore
import Typer from "typer-js";
import ayush from "@/assets/images/ayushhh.png";
import Image from "next/image";
import Projects from "./Projects";
import Resume from "./Resume";
import Achivements from "./Achivements";
import Contact from "./Contact";

export default function HomeContent() {
  const [menuOpen, setMenuOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const dataContext = useContext(ThemeContext);
  if (!dataContext) return null;
  const { theme } = dataContext;

  useEffect(() => {
    try {
      console.log("Initializing Typer.js...", ref.current);
      if (!ref.current) {
        console.log("Ref not ready yet");
        return;
      }

      // Clear any existing content
      ref.current.innerHTML = "";

      // Use the correct Typer.js API with method chaining
      const typerInstance = Typer(ref.current)
        .line("Hi There!")
        .pause(1000)
        .back("all")
        .pause(500)
        .line("I'm Ayush")
        .pause(1000)
        .back("all")
        .pause(500);

      // Optional: Make it loop
      const loop = () => {
        typerInstance
          .line("Hi There!")
          .pause(1000)
          .back("all")
          .pause(500)
          .line("I'm Ayush")
          .pause(1000)
          .back("all")
          .pause(500)
          .run(loop);
      };

      typerInstance.run(loop);

      return () => {
        // Cleanup if needed
        if (ref.current) {
          ref.current.innerHTML = "";
        }
      };
    } catch (error) {
      console.error("Error initializing Typer:", error);
    }
  }, []);

  return (
    <div
      className={`${
        theme === "dark" ? "bg-black text-white" : "bg-white/30 text-black"
      } relative h-full`}
    >
      <BgLine />
      {/* Toggle Menu */}
      {menuOpen && <ToggleMenu onClose={() => setMenuOpen(false)} />}

      {/* Header */}
      <header className="flex flex-col-reverse sm:flex-row justify-between sm:items-center py-6 px-5 sm:px-20 relative z-20 max-w-[1536px] mx-auto gap-4">
        <div className="sm:w-[60%]">
          <h1 className="text-4xl sm:text-6xl font-bold poppins">
            Ayush{" "}
            <span
              className={`${
                theme === "dark"
                  ? "[-webkit-text-stroke:1px_#fff]"
                  : "[-webkit-text-stroke:1px_#000]"
              } text-transparent `}
            >
              Semwal
            </span>
          </h1>
        </div>

        <div className="flex items-center justify-end space-x-6 w-full sm:w-auto">
          <a
            href="https://www.facebook.com/share/gxUDS7RUP5dYJRQL/?mibextid=qi2Omg"
            target="_blank"
          >
            <FaFacebook className="hover:text-blue-500" />
          </a>
          <a
            href="https://www.linkedin.com/in/ayush-semwal-a05504194"
            target="_blank"
          >
            <FaLinkedin className="hover:text-blue-500" />
          </a>
          <a href="https://www.instagram.com/ayush.ashu/" target="_blank">
            <FaInstagram className="hover:text-pink-500" />
          </a>
          <a href="https://github.com/AyushSemwal648" target="_blank">
            <FaGithub className="hover:text-gray-400" />
          </a>

          <button
            onClick={() => setMenuOpen(true)}
            className="flex flex-col justify-center items-center w-8 h-8 border border-gray-700 rounded-full"
          >
            <span className={`${theme === 'dark' ? "bg-white" : "bg-black"} w-3 h-0.5 mb-1`}></span>
            <span className={`${theme === 'dark' ? "bg-white" : "bg-black"} w-3 h-0.5
            `}></span>
          </button>
        </div>
      </header>
      {/* Sections */}
      <div className="flex flex-col sm:flex-row justify-between gap-12 max-w-[1536px] mx-auto px-5 sm:px-20 relative z-20">
        <section className="sm:w-[20%]">
          <nav className="nav-wrapper sticky top-[60px] lg:top-6">
            <div
              className={`${
                theme === "dark" ? "bg-primary" : "bg-black"
              } section-nav px-10 rounded-lg`}
            >
              <ul className="nav flex sm:flex-col">
                <li className="relative w-full">
                  <a
                    href="#about"
                    className={`${theme === 'dark' ? "text-white" : "text-white"} nav-link group w-full py-3 text-left tracking-[0.5px] relative flex items-center`}
                  >
                    <span className="nav-link-desktop hidden lg:inline robot-mono uppercase text-sm">
                      About Me
                    </span>
                    <span className="nav-link-mobile inline lg:hidden">A</span>
                    <span className="nav-circle hidden lg:inline-block absolute top-1/2 right-0 -translate-y-1/2">
                      <span className="before-dot"></span>
                    </span>
                  </a>
                </li>

                <li className="relative w-full">
                  <a
                    href="#portfolio"
                    className={`${theme === 'dark' ? "text-white" : "text-white"} nav-link group w-full py-3 text-left tracking-[0.5px] relative flex items-center`}
                  >
                    <span className="nav-link-desktop hidden lg:inline robot-mono uppercase text-sm">
                      Projects
                    </span>
                    <span className="nav-link-mobile inline lg:hidden">P</span>
                    <span className="nav-circle hidden lg:inline-block absolute top-1/2 right-0 -translate-y-1/2">
                      <span className="before-dot"></span>
                    </span>
                  </a>
                </li>

                <li className="relative w-full">
                  <a
                    href="#resume"
                    className={`${theme === 'dark' ? "text-white" : "text-white"} nav-link group w-full py-3 text-left tracking-[0.5px] relative flex items-center`}
                  >
                    <span className="nav-link-desktop hidden lg:inline robot-mono uppercase text-sm">
                      Resume
                    </span>
                    <span className="nav-link-mobile inline lg:hidden">R</span>
                    <span className="nav-circle hidden lg:inline-block absolute top-1/2 right-0 -translate-y-1/2">
                      <span className="before-dot"></span>
                    </span>
                  </a>
                </li>

                <li className="relative w-full">
                  <a
                    href="#blog"
                    className={`${theme === 'dark' ? "text-white" : "text-white"} nav-link group w-full py-3 text-left tracking-[0.5px] relative flex items-center`}
                  >
                    <span className="nav-link-desktop hidden lg:inline robot-mono uppercase text-sm">
                      Achievements
                    </span>
                    <span className="nav-link-mobile inline lg:hidden">AC</span>
                    <span className="nav-circle hidden lg:inline-block absolute top-1/2 right-0 -translate-y-1/2">
                      <span className="before-dot"></span>
                    </span>
                  </a>
                </li>

                <li className="relative w-full">
                  <a
                    href="#contact"
                    className={`${theme === 'dark' ? "text-white" : "text-white"} nav-link group w-full py-3 text-left tracking-[0.5px] relative flex items-center`}
                  >
                    <span className="nav-link-desktop hidden lg:inline robot-mono uppercase text-sm">
                      Contact
                    </span>
                    <span className="nav-link-mobile inline lg:hidden">C</span>
                    <span className="nav-circle hidden lg:inline-block absolute top-1/2 right-0 -translate-y-1/2">
                      <span className="before-dot"></span>
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </section>
        <section className="sm:w-[80%] flex flex-col gap-10">
          <div className={`${theme === 'dark' ? "bg-primary" : "bg-white shadow-2xl"} flex flex-col sm:flex-row gap-10 rounded-lg p-5 sm:p-12`} id="about">
            <div className="relative">
              <Image
                src={ayush}
                alt=""
                className="max-w-[256px] max-h-64 rounded-full"
              />
              <span
                ref={ref}
                className={`absolute left-2 bottom-2 h-8 robot-mono backdrop-blur-xl ${
                  theme === "dark"
                    ? "bg-white/20 text-white"
                    : "bg-black/20 text-black"
                } z-10 rounded-full px-4 py-1 min-w-[120px]`}
              ></span>
            </div>
            <div className="roboto-mono">
              <span className={`${theme === "dark" ? "[-webkit-text-stroke:1px_#fff]" : "[-webkit-text-stroke:1px_#000]"} text-transparent  opacity-30 text-4xl font-bold poppins`}>
                ABOUT ME
              </span>
              <h2 className="-mt-6.5 font-bold">// ABOUT ME</h2>
              <h2 className="font-bold text-4xl mt-4 poppins">
                FULLSTACK DEVELOPER
              </h2>
              <ul className="flex flex-wrap gap-2 sm:gap-4 items-center mt-3">
                <li className="flex gap-2 items-center py-1 px-3 border border-dashed w-fit rounded-full poppins">
                  <FaGithub /> Github
                </li>
                <li className="flex gap-2 items-center py-1 px-3 border border-dashed w-fit rounded-full poppins">
                  <FaHtml5 /> HTML5 & CSS3
                </li>
                <li className="flex gap-2 items-center py-1 px-3 border border-dashed w-fit rounded-full poppins">
                  <RiTailwindCssFill /> Tailwind CSS
                </li>
                <li className="flex gap-2 items-center py-1 px-3 border border-dashed w-fit rounded-full poppins">
                  <SiJavascript /> JavaScript
                </li>
                <li className="flex gap-2 items-center py-1 px-3 border border-dashed w-fit rounded-full poppins">
                  <SiTypescript /> TypeScript
                </li>
                <li className="flex gap-2 items-center py-1 px-3 border border-dashed w-fit rounded-full poppins">
                  <FaReact /> React Js
                </li>
                <li className="flex gap-2 items-center py-1 px-3 border border-dashed w-fit rounded-full poppins">
                  <RiNextjsFill /> Next Js
                </li>
                <li className="flex gap-2 items-center py-1 px-3 border border-dashed w-fit rounded-full poppins">
                  <FaNodeJs /> Node Js
                </li>
                <li className="flex gap-2 items-center py-1 px-3 border border-dashed w-fit rounded-full poppins">
                  <SiMongodb /> Mongo DB
                </li>
              </ul>
              <p className="poppins text-[14px] mt-4">
                Hey! I’m Ayush — a Full Stack Developer with one year of
                experience building web apps from concept to deployment. I enjoy
                tackling challenges, designing smooth interactions, and learning
                something new every day.
              </p>
            </div>
          </div>
          <Projects />
          <Resume />
          <Achivements />
          <Contact />
        </section>
      </div>
    </div>
  );
}
