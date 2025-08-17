// src/pages/Skills.jsx
import React, { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Star } from "lucide-react";
import SkillCard from '../components/SkillCard';
import { skillsData } from '../assets/portfolioData';
import Background from '../components/Background';


const Skills = () => {
  const [openSections, setOpenSections] = useState({});

  // Group skills by category
  const groupedSkills = skillsData.reduce((groups, skill) => {
    if (!groups[skill.category]) {
      groups[skill.category] = [];
    }
    groups[skill.category].push(skill);
    return groups;
  }, {});

  // Custom order for categories
  const categoryOrder = [
    'Programming Languages',
    'Frameworks',
    'Tools',
    'Other Skills'
  ];

  const toggleSection = (category) => {
    setOpenSections((prev) => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <Background/>
      <Navbar />

      {/* Header Section */}
      <div className="relative overflow-hidden">
        {/* Decorative gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 via-transparent to-green-500/20 animate-pulse"></div>

        {/* Floating Icons */}
        <div className="absolute top-6 left-6 opacity-20">
          <Star className="w-20 h-20 text-green-400" />
        </div>
        <div className="absolute bottom-6 right-6 opacity-20">
          <Star className="w-20 h-20 text-green-400" />
        </div>

        {/* Content */}
        <div className="relative py-16 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-green-400 tracking-wide drop-shadow-xl">
            ⭐ My Skills
          </h1>
          <p className="mt-4 text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            Tools, technologies, and languages I have mastered during my journey.
          </p>
          <div className="mt-6 flex justify-center">
            <span className="px-6 py-2 bg-green-500/10 text-green-300 text-sm font-semibold rounded-full border border-green-400/30 shadow-md">
              Lifelong Learning
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow px-4 py-16 relative">
        <h1 className="text-3xl md:text-4xl font-extrabold text-center text-green-400 mb-12">
          My Skills
        </h1>

        {/* Grouped Skills Sections in custom order */}
        <div className="max-w-6xl mx-auto space-y-8">
          {categoryOrder.map((category) => (
            groupedSkills[category] && (
              <div key={category} className="border border-gray-700 rounded-lg overflow-hidden">
                {/* Section Header */}
                <button
                  onClick={() => toggleSection(category)}
                  className="w-full flex justify-between items-center px-6 py-4 bg-gray-800 hover:bg-gray-700 transition-colors duration-300"
                >
                  <h2 className="text-xl font-bold">{category}</h2>
                  <FaChevronDown
                    className={`transform transition-transform duration-500 ${
                      openSections[category] ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Skills List */}
                <div
                  className={`transition-all duration-700 ease-in-out overflow-hidden ${
                    openSections[category]
                      ? 'max-h-[2000px] p-6 opacity-100'
                      : 'max-h-0 p-0 opacity-0'
                  }`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {groupedSkills[category].map((skill, index) => (
                      <SkillCard key={index} skill={skill} />
                    ))}
                  </div>
                </div>
              </div>
            )
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#0f2e23] text-white">
        <Footer />
      </footer>
    </div>
  );
};

export default Skills;
