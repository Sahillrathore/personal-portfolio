"use client";
import React, { useState, useEffect } from "react";
import { ExternalLink, Github, ArrowLeft } from "lucide-react";
import { GitHubIcon } from "../icons/Githubicon";
import Link from "next/link";
import Navbar from "@/components/Navbar";

const ProjectsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [stars, setStars] = useState<Record<string, number>>({});

  const categories = [
    { id: "all", name: "All" },
    { id: "fullstack", name: "Full Stack" },
    // { id: "freelance", name: "Freelance" },
    { id: "frontend", name: "Frontend" },
    { id: "android", name: "Android" },
    { id: "shopify", name: "Shopify" },
    // { id: "freelance", name: "Freelance" },
  ];

  const projects = [
    {
      id: 101,
      title: "Gather",
      description:
        "Gather is an AI-powered forms app that lets you create complete forms from a single prompt.",
      category: "fullstack",
      technologies: ["React", "NodeJS", "Express", "PostgreSQL", "DrizzleORM", "LLM Models", "Tailwind CSS", "Clerk"],
      year: "2025",
      image: "/gather-mockup1.png",
      live: "https://gatherforms.vercel.app",
      github: "Sahillrathore/gather-forms"
    },
    {
      id: 1,
      title: "Moneylyst",
      description:
        "Insightful Finance Tracker, Effortlessly monitor and manage all your expenses.",
      category: "fullstack",
      technologies: ["React", "NodeJS", "Express", "MongoDB", "Tailwind CSS", "ChartsJS"],
      year: "2025",
      image: "/moneylyst-mockup.png",
      live: "https://moneylyst.in",
    },
    {
      id: 2,
      title: "Multiplayer Chess",
      description:
        "A multiplayer chess game that features real time play between two players and allows users to review their past games.",
      category: "fullstack",
      technologies: ["React", "Websockets", "ShadCN", "TailwindCSS", "Chess.js", "NodeJS", "Express", "MongoDB",],
      year: "2025",
      image: "/chess-mockup.png",
      github: "Sahillrathore/multiplayer-chess",
      live: "https://wechess.netlify.app",
    },
    {
      id: 3,
      title: "DazzleUI",
      description:
        "UI Elements Styling Library.",
      category: "fullstack",
      technologies: ["React", "TailwindCSS", "NodeJS", "Express", "MongoDB",],
      year: "2025",
      image: "/dazzleui-mockup.png",
      github: "Sahillrathore/dazzleui",
      live: "https://dazzleui.netlify.app",
    },
    {
      id: 6,
      title: "Github Wrapped",
      description:
        "GitHub Wrapped – Generate a personalized, year-in-review summary of your GitHub activity.",
      category: "fullstack",
      technologies: ["React", "Tailwind CSS", "Github API", "NodeJS", "Express", "MongoDB"],
      year: "2025",
      image: "/wrapped-mockup.png",
      github: "aadii-rawt/github-wrapped",
      live: "https://git-wrapped.dotdazzle.in",
    },
    {
      id: 7,
      title: "Password Manager",
      description:
        "A minimalistic password manager to store the users credentials securely",
      category: "fullstack",
      technologies: ["React", "TailwindCSS", "Firebase", "CryptoJS"],
      year: "2024",
      image: "/forgetnot-mockup.png",
      github: "Sahillrathore/password-manager",
      live: "https://forgetnot.netlify.app",
    },
    {
      id: 70,
      title: "Venue Original",
      description:
        "A Clothing E-commerce website made in Shopify with custom features and functionalities.",
      category: "shopify",
      technologies: ["shopify", "TailwindCSS", "Razorpay", "Themes"],
      year: "2025",
      image: "/venue-mockup.png",
      // github: "Sahillrathore/password-manager",
      live: "https://venueoriginal.com",
    },
    {
      id: 80,
      title: "Tee Theory",
      description:
        "A Clothing E-commerce website made in Shopify with custom features and functionalities.",
      category: "shopify",
      technologies: ["shopify", "TailwindCSS", "Razorpay", "Themes"],
      year: "2026",
      image: "/tee-mockup.png",
      // github: "Sahillrathore/password-manager",
      live: "https://teetheory.shop",
    },
    {
      id: 4,
      title: "Moose Type",
      description:
        "A simple typing website to test your speed.",
      category: "frontend",
      technologies: ["React", "Tailwind CSS"],
      year: "2025",
      image: "/typing.png",
      github: "Sahillrathore/monkey-muse",
      live: "https://musetype.netlify.app",
    },
    {
      id: 5,
      title: "Shoe Commerce",
      description:
        "E-commerce website",
      category: "fullstack",
      technologies: ["React", "Tailwind CSS", "NodeJS", "Express", "MongoDB", "Admin Panel"],
      year: "2025",
      image: "/shoecom-mockup.png",
      github: "Sahillrathore/shoe-commerce",
      live: "https://shoe-nation.vercel.app/",
    },
    {
      id: 8,
      title: "Pdf Signer",
      description:
        "For digitally signing the pdf and adding images",
      category: "frontend",
      technologies: ["React", "Canvas", "PDF", "Tailwind CSS"],
      year: "2025",
      image: "/fluxpdf.png",
      github: "Sahillrathore/pdf-editor",
      live: "https://fluxpdf.netlify.app",
    },
    {
      id: 9,
      title: "Moneylyst Mobile App",
      description:
        "Mobile application to manage expenses",
      category: "android",
      technologies: ["React Native", "NodeJs", "NativeWind"],
      year: "2025",
      image: "/moneylystapp.png",
      // github: "",
      live: "https://play.google.com/store/apps/details?id=com.moneylystapk&hl=en_IN",
    },
  ];

  const fetchStars = async (repo: string) => {
    try {
      const res = await fetch(`https://api.github.com/repos/${repo}`);
      if (!res.ok) return 0;
      const data = await res.json();
      return data.stargazers_count || 0;
    } catch (err) {
      console.error("Error fetching stars:", err);
      return 0;
    }
  };

  useEffect(() => {
    projects.forEach(async (project) => {
      if (project.github) {
        const starCount = await fetchStars(project.github);
        setStars((prev) => ({ ...prev, [project.github]: starCount }));
      }
    });
  }, []);

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="font-space-grotesk mx-auto bg-black bg-[repeating-linear-gradient(45deg,#000_0px,#000_7px,#1C1C1F_7px,#1C1C1F_8px)]">

      <div className="mx-auto sm:w-[80%] border-r-2 border-l-2 border-[#1C1C1F] bg-black text-white">
        <Navbar />
        <div className="border-b border-[#1C1C1F]">
          <div className="mx-auto max-w-5xl px-6 py-10">
            <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <h1 className="font-space-grotesk-700 text-4xl font-bold sm:text-6xl md:text-7xl lg:text-8xl">
                Projects
              </h1>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-[#494949] px-3 py-2 text-sm text-white transition-colors hover:text-white"
              >
                <ArrowLeft size={18} /> Back
              </Link>
            </div>
            <p className="font-space-grotesk-400 max-w-2xl text-base text-[#666] sm:text-xl">
              All my Proof of Work at one place
            </p>
          </div>
        </div>

        <div className="mx-auto px-6 py-10 w-full sm:max-w-[80%]">
          <div className="mb-12 flex flex-wrap sm:justify-start justify-center w-fit gap-1 rounded-full border border-[#2a2a2e] sm:p-1 px-4 py-2  mx-auto">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`font-space-grotesk-500 rounded-full px-2.5 py-1.5 text-xs transition-all duration-300 sm:px-4 sm:py-2 sm:text-sm ${selectedCategory === category.id
                  ? "bg-[#1C1C1C] text-white"
                  : "text-[#707070] hover:text-[#999]"
                  }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#1C1C1F] bg-[#0A0A0A] transition-all duration-500 hover:-translate-y-2 hover:transform hover:border-[#333] hover:shadow-2xl hover:shadow-black/50"
              >
                <div className="relative aspect-[4/2] overflow-hidden bg-[#111]">
                  <img
                    src={
                      project.image ||
                      "https://via.placeholder.com/400x300/111111/666666?text=Project"
                    }
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 flex items-center justify-center gap-4 bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {project.github && (
                      <a
                        href={`https://github.com/${project.github}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-white/10 p-3 backdrop-blur-sm transition-colors duration-200 hover:bg-white/20"
                      >
                        <Github size={20} className="text-white" />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-white/10 p-3 backdrop-blur-sm transition-colors duration-200 hover:bg-white/20"
                      >
                        <ExternalLink size={20} className="text-white" />
                      </a>
                    )}
                  </div>

                  {/* <div className="absolute top-4 right-4 rounded-full bg-white/60 px-2 py-1 backdrop-blur-sm">
                    <span className="font-space-grotesk-400 text-xs text-[#343434]">
                      {project.year}
                    </span>
                  </div> */}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-space-grotesk-600 mb-3 text-xl font-bold transition-colors duration-300 group-hover:text-[#CCC]">
                    {project.title}
                  </h3>
                  <p className="font-space-grotesk-400 mb-4 text-sm leading-relaxed text-[#666]">
                    {project.description}
                  </p>

                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-space-grotesk-400 rounded-full border border-[#1C1C1F] bg-[#111] px-2 py-1 text-xs text-[#888]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex w-full flex-col gap-3 sm:flex-row">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-space-grotesk-500 flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#333] bg-gradient-to-r from-[#1a1a1a] to-[#2a2a2a] px-4 py-2 text-sm text-white transition-all duration-300 hover:border-[#444] hover:from-[#2a2a2a] hover:to-[#3a3a3a]"
                      >
                        <ExternalLink size={16} />
                        View Live
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={`https://github.com/${project.github}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-space-grotesk-500 flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#333] bg-gradient-to-r from-[#1a1a1a] to-[#2a2a2a] px-4 py-2 text-sm text-white transition-all duration-300 hover:border-[#444] hover:from-[#2a2a2a] hover:to-[#2a2a2a]"
                      >
                        <GitHubIcon width={16} />
                        <p>Github</p>
                        <span className="flex items-center gap-1">
                          <span className="border-l border-gray-500 pl-2">
                            {stars[project.github] ?? 0}
                          </span>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <polygon
                              points="12,2 15,8.5 22,9.3 17,14 18.5,21 12,17.8 5.5,21 7,14 2,9.3 9,8.5"
                              fill="#888" // gray color
                            />
                          </svg>
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-20">
            <div className="flex items-center justify-center">
              <div className="h-1 w-1 rounded-full bg-[#333]"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
