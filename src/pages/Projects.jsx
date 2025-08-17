// src/pages/Projects.jsx
import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProjectCard from "../components/ProjectCard";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "../assets/portfolioData";
import { motion } from "framer-motion";
import Background from "../components/Background";

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prevIndex) => prevIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < projects.length - 1) {
      setCurrentIndex((prevIndex) => prevIndex + 1);
    }
  };

  return (
    <div className="bg-gray-950 text-white min-h-screen flex flex-col">
      <Background/>
      <Navbar />

      {/* Header */}
      <header className="relative text-center py-16 bg-gradient-to-r from-green-900/40 via-gray-900 to-green-900/40 shadow-lg overflow-hidden">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-extrabold tracking-wide text-green-400 drop-shadow-[0_0_15px_rgba(34,197,94,0.5)]"
        >
          Projects
        </motion.h1>
        <p className="mt-3 text-gray-300 text-lg max-w-2xl mx-auto">
          A showcase of my work, creativity, and problem-solving skills
        </p>
        {/* Decorative Divider */}
        <div className="mt-6 flex items-center justify-center gap-2">
          <span className="w-16 h-1 bg-green-500 rounded-full"></span>
          <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></span>
          <span className="w-16 h-1 bg-green-500 rounded-full"></span>
        </div>
      </header>

      {/* Main Slider */}
      <main className="flex-1 flex items-center justify-center px-4 relative bg-gradient-to-b from-gray-900 to-gray-950">
        <div className="relative w-full max-w-7xl h-[650px] flex items-center justify-center">
          {/* Left Arrow */}
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`absolute left-0 z-20 p-3 rounded-full shadow-lg transition transform hover:scale-110 ${
              currentIndex === 0
                ? "bg-gray-800/40 text-gray-600 cursor-not-allowed"
                : "bg-gray-800 hover:bg-gray-700 text-green-400 shadow-green-500/20"
            }`}
          >
            <ChevronLeft size={28} />
          </button>

          {/* Project Cards */}
          <div className="relative flex w-full h-full items-center justify-center overflow-hidden">
            {projects.map((project, idx) => {
              const distance = idx - currentIndex;

              // Base styles
              let scale = 0.8;
              let blur = "blur(3px)";
              let zIndex = 5;
              let opacity = 0.6;
              let xOffset = distance * 320;

              // Focused center card
              if (distance === 0) {
                scale = 1.05;
                blur = "blur(0px)";
                zIndex = 10;
                opacity = 1;
                xOffset = 0;
              }

              return (
                <motion.div
                  key={project.title}
                  animate={{
                    scale,
                    filter: blur,
                    opacity,
                    zIndex,
                    x: xOffset,
                  }}
                  transition={{ type: "spring", stiffness: 120, damping: 18 }}
                  className={`absolute ${
                    distance === 0
                      ? "shadow-2xl shadow-green-500/20 rounded-2xl"
                      : ""
                  }`}
                >
                  <ProjectCard {...project} />
                </motion.div>
              );
            })}
          </div>

          {/* Right Arrow */}
          <button
            onClick={handleNext}
            disabled={currentIndex === projects.length - 1}
            className={`absolute right-0 z-20 p-3 rounded-full shadow-lg transition transform hover:scale-110 ${
              currentIndex === projects.length - 1
                ? "bg-gray-800/40 text-gray-600 cursor-not-allowed"
                : "bg-gray-800 hover:bg-gray-700 text-green-400 shadow-green-500/20"
            }`}
          >
            <ChevronRight size={28} />
          </button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Projects;
