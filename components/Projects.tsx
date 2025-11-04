'use client'

import React, { useContext } from "react";
import Image, { StaticImageData } from "next/image";
import techqilla from "@/assets/images/techqilla.png";
import culinary from "@/assets/images/culinary.png";
import excel from "@/assets/images/excelcleaning.png";
import ggp from "@/assets/images/ggp.png";
import covenant from "@/assets/images/covenant.png";
import mailbox from "@/assets/images/mailbox.png";
import aes from "@/assets/images/aes.png";
import tanks from "@/assets/images/tanksandcover.png";
import john from "@/assets/images/john.png";
import softside from "@/assets/images/softside.png";
import signup from "@/assets/images/SignUp Form.png";
import amazon from "@/assets/images/amazon.png";
import multistep from "@/assets/images/multistepForm.png";
import movie from "@/assets/images/movie filter.png";
import booklist from "@/assets/images/booklist.png";
import ecommerce from "@/assets/images/Ecommerce.png";
import { ThemeContext } from "@/context/ThemeContext";

interface ProjectTabType {
  name: string;
}

interface ProjectType {
  id: number;
  title: string;
  description: string;
  image: string | StaticImageData;
  category: string;
  demoLink?: string;
  githubLink?: string;
  tags?: string[];
}

const ProjectTabs: ProjectTabType[] = [
  {
    name: "All",
  },
  {
    name: "React Js",
  },
  {
    name: "Next Js",
  },
  {
    name: "HTML | CSS | JS",
  },
];

// Add your projects here
const allProjects: ProjectType[] = [
  {
    id: 1,
    title: "Techqilla Website",
    description:
      "Techqilla – A modern, responsive website I built to showcase tech solutions with clean design and smooth user experience.",
    image: techqilla,
    category: "Next Js",
    demoLink: "https://www.techqilla.com/",
    githubLink: "",
    tags: ["Next Js", "Redux", "API", "Strapi", "Tailwind", "TypeScript"],
  },
  {
    id: 2,
    title: "Culinary Construct Website",
    description:
      "Culinary Construct – A polished, responsive website I developed to showcase gourmet food services with a clean aesthetic and smooth user experience.",
    image: culinary,
    category: "Next Js",
    demoLink: "https://culinaryconstruct.ca/",
    githubLink: "",
    tags: ["Next.js", "Tailwind", "Framer Motion", "TypeScript"],
  },
  {
    id: 3,
    title: "Covenant Holdings",
    description:
      "Covenant Holdings SD – A clean, professional site I developed to present real-estate investment opportunities with streamlined design and strong user experience.",
    image: covenant,
    category: "React Js",
    demoLink: "https://covenantholdingssd.com/",
    githubLink: "",
    tags: ["React Js", "TypeScript", "Tailwind"],
  },
  {
    id: 4,
    title: "Mailbox Money",
    description:
      "Mailbox Money RE – A slick, professional website I built for a real-estate investment firm, focusing on multi-family assets, with clean design and seamless UX highlighting passive income opportunities.",
    image: mailbox,
    category: "React Js",
    demoLink: "https://mailboxmoneyre.com/",
    githubLink: "",
    tags: ["React", "Scss", "BootStrap", "JavaScript"],
  },
  {
    id: 5,
    title: "Get a Growth Partner",
    description:
      "Get a Growth Partner – A sleek, modern website I built to present strategic growth-partnership services with clean UI, seamless UX, and responsive design to empower business scaling.",
    image: ggp,
    category: "React Js",
    demoLink: "https://getagrowthpartner.com/",
    githubLink: "",
    tags: ["React.js", "Framer Motion", "TypeScript", "Auth"],
  },
  {
    id: 6,
    title: "Softside By Hunt",
    description:
      "SoftSide by Hunt – A clean, modern e-commerce website I developed for a luxury bathtub-cushion brand, focusing on smooth UX, responsive design, and showcasing comfort and safety-enhancing features.",
    image: softside,
    category: "React Js",
    demoLink: "https://www.softsidebyhunt.com/",
    githubLink: "",
    tags: ["React Js", "JavaScript", "API", "Payment Gateway"],
  },
  {
    id: 7,
    title: "Tanks & Covers",
    description:
      "Tanks & Covers – A robust, user-friendly e-commerce site I built for an industrial supply brand, featuring responsive design, intuitive navigation, and clear product presentation that streamlines the customer browsing and buying experience.",
    image: tanks,
    category: "React Js",
    demoLink: "https://www.tanksandcovers.com/",
    githubLink: "",
    tags: ["React Js", "JavaScript", "API", "Framer Motion"],
  },
  {
    id: 8,
    title: "Excels Cleaning",
    description:
      "Excels Cleaning – A sleek, responsive website I developed to showcase professional cleaning services, emphasizing clean design, clear messaging, and seamless user-experience for clients to easily explore service offerings.",
    image: excel,
    category: "React Js",
    demoLink:
      "https://excels-cleaning-b47k1wvcq-vishals-projects-fc4fc559.vercel.app/",
    githubLink: "",
    tags: ["React Js", "TypeScript", "API", "Framer Motion"],
  },
  {
    id: 9,
    title: "AES Recruitment",
    description:
      "AES Recruitment – A professional and responsive recruitment website I developed for the engineering, civil-engineering, infrastructure and oil & gas sectors, highlighting talent acquisition services with a clean design and streamlined user experience.",
    image: aes,
    category: "React Js",
    demoLink: "https://www.aesrecruitment.com/",
    githubLink: "",
    tags: ["React Js", "TypeScript", "API", "Framer Motion"],
  },
  {
    id: 10,
    title: "John Bostjancic",
    description:
      "John Bostjancic.co – A professional, responsive website I developed for a strategic CFO in the healthcare and medical-devices sector, designed with clarity, clean design and focused user experience to showcase expertise and leadership.",
    image: john,
    category: "Next Js",
    demoLink: "https://johnbostjancic.co/",
    githubLink: "",
    tags: ["Next Js", "TypeScript", "API", "Framer Motion"],
  },
  {
    id: 11,
    title: "My Portfolio",
    description:
      "A digital showcase of my development journey, designed to present my expertise, achievements, and best work professionally to potential clients and employers.",
    image: "",
    category: "Next Js",
    demoLink: "",
    githubLink: "https://github.com/AyushSemwal648/AyushPortfolio",
    tags: ["Next Js", "TypeScript", "Tailwind"],
  },
  {
    id: 12,
    title: "Sign Up Form",
    description:
      "A responsive sign-up form built with modern UI practices, focusing on clean design, validation, and accessibility. Users can securely enter details with real-time error handling for a smooth onboarding experience.",
    image: signup,
    category: "React Js",
    demoLink: "https://signup-form-ruddy.vercel.app/",
    githubLink: "https://github.com/AyushSemwal648/Signup-Form",
    tags: ["React Js", "JavaScript", "Tailwind"],
  },
  {
    id: 13,
    title: "Amazon Clone",
    description:
      "A modern Amazon-style web app replicating key e-commerce flows including browse, add to cart. Built with React and deployed on Vercel for high performance and scalability.",
    image: amazon,
    category: "React Js",
    demoLink: "https://amazon-clone-gamma-neon.vercel.app/",
    githubLink: "https://github.com/AyushSemwal648/Amazon-Clone",
    tags: ["React Js", "JavaScript", "Tailwind"],
  },
  {
    id: 14,
    title: "E-Commerce Frontend",
    description:
      "A responsive e-commerce front-end showcasing product catalogues, filter & sort functionality, and UI components built for performance and reusability — designed to scale with a backend API.",
    image: ecommerce,
    category: "HTML | CSS | JS",
    demoLink: "https://e-commerce-website-front-end-rouge.vercel.app/",
    githubLink: "https://github.com/AyushSemwal648/E-Commerce_Website_Front-End",
    tags: ["Html", "CSS", "JavaScript"],
  },
  {
    id: 15,
    title: "Movie App",
    description:
      "A sleek, responsive web app that allows users to browse and explore films by category, view details, and search by title. Built with modern UI patterns and optimized for seamless experience on all devices.",
    image: movie,
    category: "HTML | CSS | JS",
    demoLink: "https://movie-app-green-delta.vercel.app/",
    githubLink: "https://github.com/AyushSemwal648/movie-app",
    tags: ["Html", "CSS", "JavaScript"],
  },
  {
    id: 16,
    title: "Reading List App",
    description:
      "A clean, responsive web app to track your reading list — add books, mark them as read/unread, categorize by genre and search your library. Built with modern UI patterns for seamless reading-list management.",
    image: booklist,
    category: "HTML | CSS | JS",
    demoLink: "https://booklist-app-beryl.vercel.app/",
    githubLink: "https://github.com/AyushSemwal648/Booklist_app",
    tags: ["Html", "CSS", "JavaScript"],
  },
  {
    id: 17,
    title: "Multi-Step Form",
    description:
      "A user-friendly multi-step form built with modern front-end tools, guiding the user through clear stages and validation to improve completion rate and usability.",
    image: multistep,
    category: "React Js",
    demoLink: "https://multi-step-form-liard-one.vercel.app/",
    githubLink: "https://github.com/AyushSemwal648/Multi_Step_Form",
    tags: ["React Js", "JavaScript", "Tailwind"],
  },
];

const Projects = () => {
  const [activeTab, setActiveTab] = React.useState("All");
  const dataContext = useContext(ThemeContext);
  if (!dataContext) return null;
  const { theme } = dataContext;

  const handleTabClick = (tabName: string) => {
    setActiveTab(tabName);
  };

  // Filter projects based on active tab
  const filteredProjects =
    activeTab === "All"
      ? allProjects
      : allProjects.filter((project) => project.category === activeTab);

  return (
    <div className={`${theme === 'dark' ? "bg-primary" :"bg-white shadow-2xl"} rounded-lg p-5 sm:p-12`} id="portfolio">
      <div className="roboto-mono">
        <span className={`${theme === 'dark' ? "[-webkit-text-stroke:1px_#fff]" : "[-webkit-text-stroke:1px_#000]"} text-transparent opacity-30 text-4xl font-bold poppins`}>
          PROJECTS
        </span>
        <h2 className="-mt-6.5 font-bold">// PROJECTS</h2>
      </div>
      <div className="">
        <h2 className="poppins font-bold text-4xl mt-4">My Latest Works</h2>
        <p className="sm:w-[70%] mt-2">
          Experience my diverse portfolio showcasing cutting-edge projects,
          blending innovation with meticulous design and robust functionality to
          solve real-world challenges.
        </p>
      </div>

      {/* Tab Buttons */}
      <div className="flex flex-wrap sm:flex-row gap-4 items-center mt-8 mb-8">
        {ProjectTabs.map((tab: ProjectTabType, index: number) => (
          <button
            onClick={() => handleTabClick(tab.name)}
            key={index}
            className={`py-2 px-4 rounded-full border border-dashed text-sm cursor-pointer transition-all duration-200 ${theme === 'dark' ? `${
              activeTab === tab.name
                ? "bg-white text-black border-white"
                : "bg-transparent text-white hover:bg-white/10"
            }` : `${
              activeTab === tab.name
                ? "bg-black text-white border-black"
                : "bg-transparent border-black text-black hover:bg-white/10"
            }`} `}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project: ProjectType) => (
            <div
              key={project.id}
              className={`${theme === 'dark' ? "bg-white/5" : "bg-white shadow-2xl"}  rounded-lg overflow-hidden hover:bg-white/10 transition-all duration-300 group`}
            >
              {/* Project Image */}
              <div className="relative h-52 bg-gray-800 overflow-hidden">
                {project.image && (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-top group-hover:scale-110 transition-transform duration-300"
                  />
                )}
              </div>

              {/* Project Info */}
              <div className="p-5">
                <div className="mb-2">
                  <span className="text-xs text-gray-400 uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-2 poppins">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                {project.tags && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className={`${theme === 'dark' ? "bg-white/10" : "bg-black/10"} text-xs px-2 py-1 rounded`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Links */}
                <div className="flex gap-3">
                  {project.demoLink && (
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${theme === 'dark' ? "bg-white text-black" : "bg-black text-white"} flex-1 text-center py-2 px-4  rounded hover:bg-gray-200 transition-colors text-sm font-medium`}
                    >
                      Live Demo
                    </a>
                  )}
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${theme === 'dark' ? "bg-white text-black" : "bg-black text-white"} flex-1 text-center py-2 px-4 border rounded hover:bg-white/10 transition-colors text-sm font-medium`}
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-400 text-lg">
              No projects found in this category yet.
            </p>
          </div>
        )}
      </div>

      {/* Project Count */}
      <div className="mt-8 text-center text-gray-400 text-sm">
        Showing {filteredProjects.length} of {allProjects.length} projects
      </div>
    </div>
  );
};

export default Projects;
