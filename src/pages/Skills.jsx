import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Star } from "lucide-react";
import SkillCard from "../components/SkillCard";
import { skillsData } from "../assets/portfolioData";
import Background from "../components/Background";

const Skills = () => {
  // Group skills by category
  const groupedSkills = skillsData.reduce((groups, skill) => {
    const category = skill.category || "Other Skills";
    if (!groups[category]) groups[category] = [];
    groups[category].push(skill);
    return groups;
  }, {});

  // Master category order - fully controls rendering
  const categoryOrder = [
    "Programming Language",
    "Concept",
    "Library",
    "Frameworks",
    "Tools",
    "Soft Skills",
    "Other Skills",
  ];

  return (
    <div className="bg-gray-900 min-h-screen text-white flex flex-col relative overflow-hidden">
      <Background />
      <Navbar />

      {/* Header Section */}
      <div className="relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 via-transparent to-green-500/20 animate-pulse"></div>

        <div className="hidden md:block absolute top-6 left-6 opacity-20">
          <Star className="w-20 h-20 text-green-400" />
        </div>
        <div className="hidden md:block absolute bottom-6 right-6 opacity-20">
          <Star className="w-20 h-20 text-green-400" />
        </div>

        <div className="relative pt-24 sm:pt-28 pb-10 sm:pb-14 px-4 text-center max-w-5xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-green-400 tracking-wide drop-shadow-xl">
            ⭐ My Skills
          </h1>
          <p className="mt-4 text-gray-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Tools, technologies, and skills I have mastered during my journey.
          </p>
          <div className="mt-6 flex justify-center">
            <span className="px-5 sm:px-6 py-2 bg-green-500/10 text-green-300 text-xs sm:text-sm font-semibold rounded-full border border-green-400/30 shadow-md">
              Lifelong Learning
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow px-3 sm:px-4 md:px-6 py-8 sm:py-12 md:py-16 relative z-10">
        <div className="max-w-6xl mx-auto space-y-12 sm:space-y-14 md:space-y-16">
          {categoryOrder.map(
            (category) =>
              groupedSkills[category] && (
                <div key={category}>
                  {/* Category Title */}
                  <h2 className="text-xl sm:text-2xl font-bold text-green-400 mb-5 sm:mb-6 border-b border-green-500/30 pb-2">
                    {category}
                  </h2>

                  {/* Skills Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
                    {groupedSkills[category].map((skill, index) => (
                      <SkillCard key={index} skill={skill} />
                    ))}
                  </div>
                </div>
              )
          )}
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Skills;
