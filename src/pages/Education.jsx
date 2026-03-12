// src/pages/Education.jsx
import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { educationData } from "../assets/portfolioData";
import { BookOpen, Award, Star, ListChecks, GraduationCap } from "lucide-react";
import Background from "../components/Background";

const Education = () => {
  return (
    <div className="bg-gray-900 min-h-screen text-white flex flex-col relative overflow-hidden">
      <Background />
      <Navbar />

      {/* Header Section */}
      <div className="relative overflow-hidden z-10">
        {/* Decorative gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 via-transparent to-green-500/20 animate-pulse"></div>

        {/* Floating Icon */}
        <div className="hidden md:block absolute top-6 left-6 opacity-20">
          <GraduationCap className="w-20 h-20 text-green-400" />
        </div>
        <div className="hidden md:block absolute bottom-6 right-6 opacity-20">
          <BookOpen className="w-20 h-20 text-green-400" />
        </div>

        {/* Content */}
        <div className="relative pt-24 sm:pt-28 pb-10 sm:pb-14 px-4 text-center max-w-5xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-green-400 tracking-wide drop-shadow-xl">
            🎓 Education
          </h1>
          <p className="mt-4 text-gray-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            My academic journey, key learnings, and milestones that shaped my
            career.
          </p>
          <div className="mt-6 flex justify-center">
            <span className="px-5 sm:px-6 py-2 bg-green-500/10 text-green-300 text-xs sm:text-sm font-semibold rounded-full border border-green-400/30 shadow-md">
              Lifelong Learner
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow max-w-6xl w-full mx-auto px-3 sm:px-4 md:px-6 py-8 sm:py-10 md:py-12 space-y-8 sm:space-y-10 md:space-y-12 relative z-10">
        {educationData.map((edu, index) => (
          <div
            key={index}
            className="bg-gray-800/60 backdrop-blur-xl border border-gray-700 rounded-2xl shadow-lg p-4 sm:p-6 md:p-10 hover:shadow-green-500/30 md:hover:scale-[1.01] transform transition duration-300"
          >
            {/* Top Section */}
            <div className="flex flex-col items-center text-center mb-7 sm:mb-8 md:mb-10">
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
                <img
                  src={edu.logo}
                  alt={`${edu.institute} Logo`}
                  className="w-14 h-14 sm:w-16 sm:h-16 object-contain transition-transform transform hover:scale-110"
                />
                {edu.link ? (
                  <a
                    href={edu.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xl sm:text-2xl font-bold text-green-400 hover:underline"
                  >
                    {edu.institute}
                  </a>
                ) : (
                  <span className="text-xl sm:text-2xl font-bold text-green-400">
                    {edu.institute}
                  </span>
                )}
              </div>
              <p className="text-base sm:text-lg mt-3 font-medium tracking-wide text-gray-200">
                {edu.degree}
              </p>
              <p className="text-sm uppercase tracking-widest text-gray-400">
                {edu.duration}
              </p>
            </div>

            {/* Sections Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
              {/* Skills */}
              <div className="bg-gray-900/40 p-4 sm:p-5 md:p-6 rounded-xl shadow-md hover:shadow-green-500/20 transition">
                <h3 className="flex items-center justify-center text-base sm:text-lg font-semibold text-green-400 mb-4">
                  <Star className="w-5 h-5 mr-2 text-green-300" /> Skills
                </h3>
                <ul className="list-disc list-inside text-gray-300 space-y-1 text-left text-sm sm:text-base">
                  {edu.skills.map((skill, i) => (
                    <li
                      key={i}
                      className="hover:text-green-300 transition-colors"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Grades */}
              <div className="bg-gray-900/40 p-4 sm:p-5 md:p-6 rounded-xl shadow-md hover:shadow-green-500/20 transition">
                <h3 className="flex items-center justify-center text-base sm:text-lg font-semibold text-green-400 mb-4">
                  <Award className="w-5 h-5 mr-2 text-green-300" /> Grades
                </h3>
                <p className="text-gray-300 italic text-center text-sm sm:text-base">
                  {edu.grades}
                </p>
              </div>

              {/* Co-curricular Activities */}
              <div className="bg-gray-900/40 p-4 sm:p-5 md:p-6 rounded-xl shadow-md hover:shadow-green-500/20 transition">
                <h3 className="flex items-center justify-center text-base sm:text-lg font-semibold text-green-400 mb-4">
                  <BookOpen className="w-5 h-5 mr-2 text-green-300" />{" "}
                  Activities
                </h3>
                <ul className="list-disc list-inside text-gray-300 space-y-1 text-left text-sm sm:text-base">
                  {edu.cocurricular.map((activity, i) => (
                    <li
                      key={i}
                      className="hover:text-green-300 transition-colors"
                    >
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Responsibilities */}
              <div className="bg-gray-900/40 p-4 sm:p-5 md:p-6 rounded-xl shadow-md hover:shadow-green-500/20 transition">
                <h3 className="flex items-center justify-center text-base sm:text-lg font-semibold text-green-400 mb-4">
                  <ListChecks className="w-5 h-5 mr-2 text-green-300" />{" "}
                  Responsibilities
                </h3>
                <ul className="list-disc list-inside text-gray-300 space-y-1 text-left text-sm sm:text-base">
                  {edu.responsibilities.map((resp, i) => (
                    <li
                      key={i}
                      className="hover:text-green-300 transition-colors"
                    >
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Concepts (span full width) */}
              <div className="bg-gray-900/40 p-4 sm:p-5 md:p-6 rounded-xl shadow-md hover:shadow-green-500/20 transition md:col-span-2">
                <h3 className="flex items-center justify-center text-base sm:text-lg font-semibold text-green-400 mb-4">
                  <BookOpen className="w-5 h-5 mr-2 text-green-300" /> Key
                  Concepts
                </h3>
                <ul className="list-disc list-inside text-gray-300 space-y-1 text-left text-sm sm:text-base">
                  {edu.keyConcepts.map((concept, i) => (
                    <li
                      key={i}
                      className="hover:text-green-300 transition-colors"
                    >
                      {concept}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </main>

      <Footer />
    </div>
  );
};

export default Education;
