// src/pages/Experience.jsx
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Briefcase, Star } from "lucide-react";
import ExperienceCard from '../components/ExperienceCard';
import { experiences } from "../assets/portfolioData";
import Background from '../components/Background';

// Sort experiences by end date (descending)
experiences.sort((a, b) => {
  const aEnd = !a.endDate || a.endDate.toLowerCase() === "present" ? new Date() : new Date(a.endDate);
  const bEnd = !b.endDate || b.endDate.toLowerCase() === "present" ? new Date() : new Date(b.endDate);
  return bEnd - aEnd;
});

const Experience = () => {
  return (
    <div className="bg-gray-950 min-h-screen text-white relative">
      <Background/>
      <Navbar />

      {/* Decorative background gradients */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-green-500/10 blur-3xl rounded-full animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-green-400/10 blur-2xl rounded-full animate-pulse delay-1000"></div>
      </div>

      {/* Header Section */}
      <div className="relative overflow-hidden">
        {/* Floating Icons */}
        <div className="absolute top-8 left-8 opacity-30 animate-bounce-slow">
          <Briefcase className="w-16 h-16 text-green-400 drop-shadow-lg" />
        </div>
        <div className="absolute bottom-10 right-10 opacity-30 animate-bounce-slow delay-500">
          <Star className="w-16 h-16 text-green-400 drop-shadow-lg" />
        </div>

        {/* Content */}
        <div className="relative py-20 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-green-300 to-green-500 tracking-wide drop-shadow-xl">
            💼 My Experiences
          </h1>
          <p className="mt-4 text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            A journey of growth through internships, projects, and teamwork.
          </p>
          <div className="mt-6 flex justify-center">
            <span className="px-8 py-2 bg-green-500/20 text-green-300 text-sm font-semibold rounded-full border border-green-400/40 shadow-lg hover:shadow-green-500/30 transition">
              Always Evolving 🚀
            </span>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <main className="flex-grow px-4 py-20 relative">
        <div className="relative w-full max-w-7xl mx-auto">
          {/* Main vertical timeline */}
          <div className="absolute left-10 md:left-20 h-full border-l-4 border-green-500 shadow-[0_0_20px_2px_rgba(34,197,94,0.4)]"></div>

          {experiences.map((exp, index) => {
            const startYear = new Date(exp.startDate).getFullYear();
            const prevYear =
              index > 0
                ? new Date(experiences[index - 1].startDate).getFullYear()
                : null;
            const showYearCircle = index === 0 || startYear !== prevYear;

            return (
              <div key={index} className="mb-20 flex flex-col items-start relative">
                {/* Year circle */}
                {showYearCircle && (
                  <div className="absolute left-10 md:left-20 transform -translate-x-1/2 -translate-y-6 z-10">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-400 text-white font-bold text-lg rounded-full flex items-center justify-center shadow-xl ring-4 ring-green-300/40">
                      {startYear}
                    </div>
                  </div>
                )}

                {/* Experience Card (aligned right of timeline) */}
                <div className="w-full mt-12 flex justify-start pl-28 md:pl-44">
                  <div className="relative w-full text-left">
                    {/* Connector line */}
                    <span className="hidden md:block absolute top-1/2 transform -translate-y-1/2 h-0.5 bg-green-400/80 left-[-90px] w-20 shadow-[0_0_10px_rgba(34,197,94,0.6)]"></span>

                    {/* Small glowing dot */}
                    <span className="hidden md:block absolute top-1/2 transform -translate-y-1/2 w-5 h-5 bg-green-500 rounded-full border-2 border-white left-[-98px] shadow-lg animate-pulse"></span>

                    {/* Experience Card (no logic change) */}
                    <ExperienceCard experience={exp} index={index} isLeft={false} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#0f2e23] text-white relative z-10">
        <Footer />
      </footer>
    </div>
  );
};

export default Experience;
