"use client";
import { ThemeContext } from "@/context/ThemeContext";
import React, { useContext } from "react";

const BgLine = () => {
  const dataContext = useContext(ThemeContext);
  if (!dataContext) return null;
  const { theme } = dataContext;
  console.log("Current theme in BgLine:", theme);
  return (
    <div className="bg-lines fixed top-0 left-0 w-full h-screen z-10">
      <div
        className={`${
          theme === "dark"
            ? "before:content-[''] border-[#ffffff33] before:bg-linear-to-b before:from-transparent before:to-[#e1e1e1]/70"
            : " border-[#dcdfe2] before:before:bg-linear-to-b before:from-transparent before:to-black/70"
        } bg-line w-[20%] before:animate-bgLine border-r `}
      />
      <div
        className={`${
          theme === "dark"
            ? "before:content-[''] border-[#ffffff33] before:bg-linear-to-b before:from-transparent before:to-[#e1e1e1]/70"
            : " border-[#dcdfe2] before:before:bg-linear-to-b before:from-transparent before:to-black/70"
        } bg-line w-[40%] before:animate-bgLine before:[animation-delay:2s] border-r `}
      />
      <div
        className={`${
          theme === "dark"
            ? "before:content-[''] border-[#ffffff33] before:before:bg-linear-to-b before:from-transparent before:to-[#e1e1e1]/70"
            : " border-[#dcdfe2] before:before:bg-linear-to-b before:from-transparent before:to-black/70"
        } bg-line w-[60%] before:animate-bgLine before:[animation-delay:4s] border-r `}
      />
      <div
        className={`${
          theme === "dark"
            ? "before:content-[''] border-[#ffffff33] before:bg-linear-to-b before:from-transparent before:to-[#e1e1e1]/70"
            : " border-[#dcdfe2] before:before:bg-linear-to-b before:from-transparent before:to-black/70"
        } bg-line w-[80%] before:animate-bgLine before:[animation-delay:6s] border-r `}
      />
    </div>
  )
}

export default BgLine;
