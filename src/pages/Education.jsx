// src/pages/Education.jsx
import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { educationData } from "../assets/portfolioData";
import { BookOpen, Award, Star, ListChecks, GraduationCap } from "lucide-react";
import Background from "../components/Background";

const Education = () => {
  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <Background/>
      <Navbar />

      {/* Header Section */}
      <div className="relative overflow-hidden">
        {/* Decorative gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 via-transparent to-green-500/20 animate-pulse"></div>
        
        {/* Floating Icon */}
        <div className="absolute top-6 left-6 opacity-20">
          <GraduationCap className="w-20 h-20 text-green-400" />
        </div>
        <div className="absolute bottom-6 right-6 opacity-20">
          <BookOpen className="w-20 h-20 text-green-400" />
        </div>

        {/* Content */}
        <div className="relative py-16 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-green-400 tracking-wide drop-shadow-xl">
            <br/>🎓 Education
          </h1>
          <p className="mt-4 text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            My academic journey, key learnings, and milestones that shaped my career.
          </p>
          <div className="mt-6 flex justify-center">
            <span className="px-6 py-2 bg-green-500/10 text-green-300 text-sm font-semibold rounded-full border border-green-400/30 shadow-md">
              Lifelong Learner
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
        {educationData.map((edu, index) => (
          <div
            key={index}
            className="bg-gray-800/60 backdrop-blur-xl border border-gray-700 rounded-2xl shadow-lg p-10 hover:shadow-green-500/30 hover:scale-[1.01] transform transition duration-300"
          >
            {/* Top Section */}
            <div className="flex flex-col items-center text-center mb-10">
              <div className="flex items-center space-x-4">
                <img
                  src={edu.logo}
                  alt={`${edu.institute} Logo`}
                  className="w-16 h-16 object-contain transition-transform transform hover:scale-110"
                />
                <a
                  href={edu.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl font-bold text-green-400 hover:underline"
                >
                  {edu.institute}
                </a>
              </div>
              <p className="text-lg mt-3 font-medium tracking-wide text-gray-200">
                {edu.degree}
              </p>
              <p className="text-sm uppercase tracking-widest text-gray-400">
                {edu.duration}
              </p>
            </div>

            {/* Sections Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Skills */}
              <div className="bg-gray-900/40 p-6 rounded-xl shadow-md hover:shadow-green-500/20 transition">
                <h3 className="flex items-center justify-center text-lg font-semibold text-green-400 mb-4">
                  <Star className="w-5 h-5 mr-2 text-green-300" /> Skills
                </h3>
                <ul className="list-disc list-inside text-gray-300 space-y-1 text-left">
                  {edu.skills.map((skill, i) => (
                    <li key={i} className="hover:text-green-300 transition-colors">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Grades */}
              <div className="bg-gray-900/40 p-6 rounded-xl shadow-md hover:shadow-green-500/20 transition">
                <h3 className="flex items-center justify-center text-lg font-semibold text-green-400 mb-4">
                  <Award className="w-5 h-5 mr-2 text-green-300" /> Grades
                </h3>
                <p className="text-gray-300 italic text-center">{edu.grades}</p>
              </div>

              {/* Co-curricular Activities */}
              <div className="bg-gray-900/40 p-6 rounded-xl shadow-md hover:shadow-green-500/20 transition">
                <h3 className="flex items-center justify-center text-lg font-semibold text-green-400 mb-4">
                  <BookOpen className="w-5 h-5 mr-2 text-green-300" /> Activities
                </h3>
                <ul className="list-disc list-inside text-gray-300 space-y-1 text-left">
                  {edu.cocurricular.map((activity, i) => (
                    <li key={i} className="hover:text-green-300 transition-colors">
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Responsibilities */}
              <div className="bg-gray-900/40 p-6 rounded-xl shadow-md hover:shadow-green-500/20 transition">
                <h3 className="flex items-center justify-center text-lg font-semibold text-green-400 mb-4">
                  <ListChecks className="w-5 h-5 mr-2 text-green-300" /> Responsibilities
                </h3>
                <ul className="list-disc list-inside text-gray-300 space-y-1 text-left">
                  {edu.responsibilities.map((resp, i) => (
                    <li key={i} className="hover:text-green-300 transition-colors">
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Concepts (span full width) */}
              <div className="bg-gray-900/40 p-6 rounded-xl shadow-md hover:shadow-green-500/20 transition md:col-span-2">
                <h3 className="flex items-center justify-center text-lg font-semibold text-green-400 mb-4">
                  <BookOpen className="w-5 h-5 mr-2 text-green-300" /> Key Concepts
                </h3>
                <ul className="list-disc list-inside text-gray-300 space-y-1 text-left">
                  {edu.keyConcepts.map((concept, i) => (
                    <li key={i} className="hover:text-green-300 transition-colors">
                      {concept}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default Education;
