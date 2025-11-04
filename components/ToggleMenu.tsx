"use client";
import { useContext } from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import { ThemeContext } from "@/context/ThemeContext";

const ToggleMenu = ({ onClose }: any) => {
  const dataContext = useContext(ThemeContext);
  if (!dataContext) return null;
  const { theme, setTheme } = dataContext;

  console.log("Current Theme in ToggleMenu:", theme);

  return (
    <div>
      <div
        className={`${
          theme === "dark" ? "bg-primary" : "bg-black"
        } fixed z-50 p-6 flex flex-col justify-between h-full w-full sm:max-w-[500px] right-0 `}
      >
        <div className={`${theme === 'dark' ? "text-white" : "text-white"}`}>
          <button onClick={onClose} className={`${theme === 'dark' ? "text-white" : "text-white"} text-3xl self-end`}>
            ×
          </button>
          <h4 className="mt-6 text-gray-400 text-[14px] font-bold roboto-mono">PHONE:</h4>
          <h3 className="text-xl font-poppins font-semibold">+91 7906751854</h3>

          <h4 className={`${theme === 'dark' ? "" : ""} mt-6 text-gray-400`}>Email:</h4>
          <h3>
            <a href="mailto:Ayushsemwal648@gmail.com" className="underline">
              Ayushsemwal648@gmail.com
            </a>
          </h3>

          <div className="flex gap-4 mt-6">
            <a
              href="https://www.facebook.com/share/gxUDS7RUP5dYJRQL/?mibextid=qi2Omg"
              target="_blank"
            >
              <FaFacebook />
            </a>
            <a href="https://www.instagram.com/ayush.ashu/" target="_blank">
              <FaInstagram />
            </a>
            <a
              href="https://www.linkedin.com/in/ayush-semwal-a05504194"
              target="_blank"
            >
              <FaLinkedin />
            </a>
            <a href="https://github.com/AyushSemwal648" target="_blank">
              <FaGithub />
            </a>
          </div>
          <div className="mt-2.5">
            <button
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              // aria-label={`Switch to ${
              //   theme === "light" ? "dark" : "light"
              // } mode`}
              className={`${
                theme === "dark" ? "text-white" : "text-white"
              } cursor-pointer relative z-50`}
            >
              {theme === "dark" ? "Light Mode" : "Dark Mode"}
            </button>
          </div>
        </div>

        <footer className="text-gray-500 text-sm">
          &copy; 2025 Ayush Semwal
        </footer>
      </div>
    </div>
  );
};

export default ToggleMenu;
