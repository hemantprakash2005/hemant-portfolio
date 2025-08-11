// src/pages/Projects.jsx
import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectCard from '../components/ProjectCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { projects } from '../assets/portfolioData';


const Projects = () => {
  const [startIndex, setStartIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const cardWidth = 33.33; // Approx. width of each card plus gap

  const prevProjects = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setStartIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const nextProjects = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setStartIndex((prev) => (prev + 1) % projects.length);
  };

  const getCardPosition = (index) => {
    const totalProjects = projects.length;
    let position = index - startIndex;

    if (position < -Math.floor(totalProjects / 2)) {
      position += totalProjects;
    } else if (position > Math.floor(totalProjects / 2)) {
      position -= totalProjects;
    }
    return position;
  };

  const getCardClass = (index) => {
    const position = getCardPosition(index);
    if (position === 0) {
      return "scale-[1.25] lg:scale-[1.4] blur-0 z-20 w-[42%] lg:w-[36%]";
    } else {
      return "scale-[0.75] lg:scale-[0.85] blur-sm z-10 w-[26%] lg:w-[30%] opacity-60";
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="relative w-full bg-gray-900 rounded-3xl shadow-2xl px-6 py-10 mx-4 sm:mx-6 overflow-hidden">
          <h1 className="text-4xl font-bold text-center mb-10 text-green-400">My Projects</h1><br/><br/><br/><br/>

          {/* New mobile-first layout for screens smaller than 'lg' */}
          <div className="flex flex-col space-y-8 lg:hidden">
            {projects.map((project) => (
              <div key={project.title} className="w-full">
                <ProjectCard {...project} />
              </div>
            ))}
          </div>

          {/* Original carousel layout for 'lg' screens and above */}
          <div className="hidden lg:block">
            <button
              onClick={prevProjects}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-30 bg-gray-800 bg-opacity-70 hover:bg-opacity-100 rounded-full p-2 transition-all duration-300"
            >
              <ChevronLeft size={30} />
            </button>

            <div className="relative flex items-center justify-center min-h-[450px]">
              <div
                className="flex w-full h-full absolute transition-transform duration-700 ease-[cubic-bezier(0.77, 0, 0.175, 1)]"
                style={{
                  transform: `translateX(calc(-${startIndex * cardWidth}% + ${50 - cardWidth / 2}%))`
                }}
                onTransitionEnd={() => setIsAnimating(false)}
              >
                {projects.map((project, index) => (
                  <div
                    key={project.title}
                    className={`flex-none transition-all duration-700 ease-[cubic-bezier(0.77, 0, 0.175, 1)] ${getCardClass(index)} mx-2 cursor-pointer`}
                    onClick={() => {
                      if (getCardPosition(index) === -1) prevProjects();
                      if (getCardPosition(index) === 1) nextProjects();
                    }}
                  >
                    <ProjectCard {...project} />
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={nextProjects}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-30 bg-gray-800 bg-opacity-70 hover:bg-opacity-100 rounded-full p-2 transition-all duration-300"
            >
              <ChevronRight size={30} />
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Projects;