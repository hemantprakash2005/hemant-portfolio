// src/pages/Experience.jsx
import React, { useMemo } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Briefcase, Star } from "lucide-react";
import ExperienceTimeline from "../components/ExperienceTimeline";
import { experiences } from "../assets/portfolioData";
import Background from "../components/Background";

const Experience = () => {
  const sortedExperiences = useMemo(() => {
    return [...experiences].sort((a, b) => {
      const aCurrent = !a.endDate || a.endDate.toLowerCase() === "present";
      const bCurrent = !b.endDate || b.endDate.toLowerCase() === "present";
      if (aCurrent !== bCurrent) return aCurrent ? -1 : 1;

      const aEnd = aCurrent ? new Date() : new Date(a.endDate);
      const bEnd = bCurrent ? new Date() : new Date(b.endDate);
      const endDiff = bEnd - aEnd;
      if (endDiff !== 0) return endDiff;

      const aStart = new Date(a.startDate);
      const bStart = new Date(b.startDate);
      return bStart - aStart;
    });
  }, []);

  return (
    <div className="bg-gray-950 min-h-screen text-white relative flex flex-col overflow-hidden">
      <Background />
      <Navbar />

      {/* Decorative background gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-green-500/10 blur-3xl rounded-full animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-green-400/10 blur-2xl rounded-full animate-pulse delay-1000"></div>
      </div>

      {/* Header Section */}
      <div className="relative overflow-hidden z-10">
        {/* Floating Icons */}
        <div className="hidden md:block absolute top-8 left-8 opacity-30 animate-bounce-slow">
          <Briefcase className="w-16 h-16 text-green-400 drop-shadow-lg" />
        </div>
        <div className="hidden md:block absolute bottom-10 right-10 opacity-30 animate-bounce-slow delay-500">
          <Star className="w-16 h-16 text-green-400 drop-shadow-lg" />
        </div>

        {/* Content */}
        <div className="relative max-w-5xl mx-auto pt-24 sm:pt-28 pb-10 sm:pb-14 px-4 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-green-300 to-green-500 tracking-wide drop-shadow-xl">
            💼 My Experiences
          </h1>
          <p className="mt-4 text-gray-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            A journey of growth through internships, projects, and teamwork.
          </p>
          <div className="mt-6 flex justify-center">
            <span className="px-5 sm:px-8 py-2 bg-green-500/20 text-green-300 text-xs sm:text-sm font-semibold rounded-full border border-green-400/40 shadow-lg hover:shadow-green-500/30 transition">
              Always Evolving 🚀
            </span>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <main className="flex-grow px-3 sm:px-4 md:px-6 py-8 sm:py-12 md:py-16 relative z-10">
        <ExperienceTimeline items={sortedExperiences} />
      </main>

      {/* Footer */}
      <div className="bg-[#0f2e23] text-white relative z-10">
        <Footer />
      </div>
    </div>
  );
};

export default Experience;
