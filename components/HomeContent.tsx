"use client";

import { useContext, useState } from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import ToggleMenu from "./ToggleMenu";
import BgLine from "./BgLine";
import { ThemeContext } from "@/context/ThemeContext";

export default function HomeContent() {
  const [menuOpen, setMenuOpen] = useState(false);
  const dataContext = useContext(ThemeContext);
  if (!dataContext) return null;
  const { theme } = dataContext;

  return (
    <div
      className={`${
        theme === "dark" ? "bg-black text-white" : "bg-white text-black"
      } relative min-h-screen  overflow-x-hidden`}
    >
      <BgLine />
      {/* Toggle Menu */}
      {menuOpen && <ToggleMenu onClose={() => setMenuOpen(false)} />}

      {/* Header */}
      <header className="flex justify-between items-center p-6  relative z-20 max-w-[1536px] mx-auto">
        <div className="w-[60%]">
          <h1 className="sm:text-6xl font-bold poppins">
            Ayush{" "}
            <span className="text-transparent [-webkit-text-stroke:1px_#fff]">
              Semwal
            </span>
          </h1>
        </div>

        <div className="flex items-center space-x-4 w-[40%]">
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
            <span className="w-3 h-0.5 bg-white mb-1"></span>
            <span className="w-3 h-0.5 bg-white"></span>
          </button>
        </div>
      </header>
      {/* Sections */}
      {/* <main className="container mx-auto px-4 py-10 space-y-20">
        <About />
        <Portfolio />
        <Resume />
        <Blog />
        <Contact />
      </main> */}
    </div>
  );
}
