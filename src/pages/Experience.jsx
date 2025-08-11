// src/pages/Experience.jsx
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ExperienceCard from '../components/ExperienceCard';
import {experiences} from "../assets/portfolioData";

experiences.sort((a, b) => new Date(a.startDate) - new Date(b.startDate));

const Experience = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col">
      <header className="bg-gray-800 shadow-md z-10">
        <Navbar />
      </header>

      <main className="flex-grow px-4 py-16 relative">
        <h1 className="text-3xl md:text-4xl font-extrabold text-center text-green-400 mb-16">
          My Experiences
        </h1>

        <div className="relative w-full max-w-6xl mx-auto">
          {/* Main timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full border-l-4 border-green-500"></div>

          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0;
            const startYear = new Date(exp.startDate).getFullYear();
            const prevYear = index > 0 ? new Date(experiences[index - 1].startDate).getFullYear() : null;
            const showYearCircle = index === 0 || startYear !== prevYear;

            return (
              <div key={index} className="mb-20 flex flex-col items-center relative">
                {showYearCircle && (
                  <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-5 z-10">
                    <div className="w-14 h-14 bg-green-600 text-white font-bold text-lg rounded-full flex items-center justify-center shadow-lg">
                      {startYear}
                    </div>
                  </div>
                )}

                <div className={`w-full mt-12 flex ${isLeft ? 'justify-start pr-6' : 'justify-end pl-6'}`}>
                  {/* The ExperienceCard component */}
                  <div className={`relative w-full max-w-md ${isLeft ? 'text-left' : 'text-right'}`}>
                    {/* The horizontal line connector for the timeline */}
                    <span
                      className={`hidden md:block absolute top-1/2 transform -translate-y-1/2 ${
                        isLeft ? 'right-[-125px]' : 'left-[-125px]'
                      } w-40 h-0.5 bg-green-500`}
                    ></span>

                    {/* The small circle on the timeline */}
                    <span
                      className={`hidden md:block absolute top-1/2 transform -translate-y-1/2 ${
                        isLeft ? 'right-[-137px]' : 'left-[-137px]'
                      } w-4 h-4 bg-green-400 rounded-full border-2 border-white`}
                    ></span>
                    
                    <ExperienceCard
                      experience={exp}
                      index={index}
                      isLeft={isLeft}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <footer className="bg-[#0f2e23] text-white">
        <Footer />
      </footer>
    </div>
  );
};

export default Experience;