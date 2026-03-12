// src/pages/Others.jsx
import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Award, Globe, Star } from "lucide-react";
import Background from "../components/Background";

const certifications = [
  {
    name: "React Developer Certificate",
    image: "https://example.com/images/react_certificate.png",
    link: "https://example.com/react-certificate",
  },
  {
    name: "Machine Learning Specialization",
    image: "https://example.com/images/ml_certificate.png",
    link: "https://example.com/ml-certificate",
  },
];

const languages = ["English", "Hindi", "Bengali"];
const otherSkills = [
  "Problem Solving",
  "Teamwork",
  "Leadership",
  "UI/UX Design",
  "Git/GitHub",
];

const Others = () => {
  return (
    <div className="bg-gray-950 min-h-screen text-white relative flex flex-col overflow-hidden">
      <Background />
      <Navbar />

      {/* Decorative background gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-green-500/10 blur-3xl rounded-full animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-green-400/10 blur-2xl rounded-full animate-pulse delay-1000"></div>
      </div>

      {/* Page Header */}
      <header className="relative pt-24 sm:pt-28 pb-10 sm:pb-14 px-4 text-center z-10 max-w-5xl mx-auto w-full">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-green-300 to-green-500 tracking-wide drop-shadow-xl">
          🏆 Certifications & Skills
        </h1>
        <p className="mt-4 text-gray-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          Showcasing my certifications, languages I speak, and other key skills.
        </p>
      </header>

      <main className="flex-grow px-3 sm:px-4 md:px-6 py-8 sm:py-10 md:py-12 relative z-10 max-w-7xl mx-auto w-full space-y-12 sm:space-y-16 md:space-y-20">
        {/* Certifications Section */}
        <section>
          <div className="flex items-center space-x-3 mb-6">
            <Award className="w-8 h-8 text-green-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-green-400">
              Certifications
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {certifications.map((cert, index) => (
              <a
                key={index}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl p-4 sm:p-5 flex flex-col items-center text-center md:hover:scale-[1.02] hover:shadow-green-500/40 transition-transform duration-300"
              >
                <img
                  src={cert.image}
                  alt={cert.name}
                  className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 object-contain rounded-lg mb-3"
                />
                <p className="text-gray-200 font-semibold text-sm sm:text-base">
                  {cert.name}
                </p>
              </a>
            ))}
          </div>
        </section>

        {/* Languages Section */}
        <section>
          <div className="flex items-center space-x-3 mb-6">
            <Globe className="w-8 h-8 text-green-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-green-400">
              Languages
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            {languages.map((lang, idx) => (
              <span
                key={idx}
                className="bg-green-700/30 text-green-300 border border-green-500/30 text-xs sm:text-sm font-medium px-3 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-sm"
              >
                {lang}
              </span>
            ))}
          </div>
        </section>

        {/* Other Skills/Interests Section */}
        <section>
          <div className="flex items-center space-x-3 mb-6">
            <Star className="w-8 h-8 text-green-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-green-400">
              Other Skills & Interests
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            {otherSkills.map((skill, idx) => (
              <span
                key={idx}
                className="bg-green-700/30 text-green-300 border border-green-500/30 text-xs sm:text-sm font-medium px-3 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <div className="bg-[#0f2e23] text-white relative z-10">
        <Footer />
      </div>
    </div>
  );
};

export default Others;
