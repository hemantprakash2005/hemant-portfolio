// src/pages/Education.jsx
import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { educationData } from "../assets/portfolioData"


const Education = () => {
  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-green-400 mb-8 text-center">
          <br/>Education
        </h1>
        <div className="space-y-8">
          {educationData.map((edu, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition duration-300"
            >
              {/* Top Section (Centered) */}
              <div className="flex flex-col items-center text-center mb-6">
                <div className="flex items-center space-x-3">
                  <img
                    src={edu.logo}
                    alt={`${edu.institute} Logo`}
                    className="w-12 h-12 object-contain"
                  />
                  <a
                    href={edu.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xl font-semibold text-green-400 hover:underline"
                  >
                    {edu.institute}
                  </a>
                </div>
                <p className="text-lg mt-2">{edu.degree}</p>
                <p className="text-gray-400">{edu.duration}</p>
              </div>

              {/* Two Column Layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column */}
                <div>
                  <h3 className="text-lg font-semibold text-green-400 mb-2">
                    Skills
                  </h3>
                  <ul className="list-disc list-inside text-gray-300 mb-4">
                    {edu.skills.map((skill, i) => (
                      <li key={i}>{skill}</li>
                    ))}
                  </ul>

                  <h3 className="text-lg font-semibold text-green-400 mb-2">
                    Co-curricular Activities
                  </h3>
                  <ul className="list-disc list-inside text-gray-300 mb-4">
                    {edu.cocurricular.map((activity, i) => (
                      <li key={i}>{activity}</li>
                    ))}
                  </ul>

                  <h3 className="text-lg font-semibold text-green-400 mb-2">
                    Responsibilities
                  </h3>
                  <ul className="list-disc list-inside text-gray-300">
                    {edu.responsibilities.map((resp, i) => (
                      <li key={i}>{resp}</li>
                    ))}
                  </ul>
                </div>

                {/* Right Column */}
                <div>
                  <h3 className="text-lg font-semibold text-green-400 mb-2">
                    Grades
                  </h3>
                  <p className="text-gray-300 mb-4">{edu.grades}</p>

                  <h3 className="text-lg font-semibold text-green-400 mb-2">
                    Key Concepts
                  </h3>
                  <ul className="list-disc list-inside text-gray-300">
                    {edu.keyConcepts.map((concept, i) => (
                      <li key={i}>{concept}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Education;
