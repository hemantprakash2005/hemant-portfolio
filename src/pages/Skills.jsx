// src/pages/Skills.jsx
import React, { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SkillCard from '../components/SkillCard';
import { skillsData } from '../assets/portfolioData';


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
    <div className="bg-gray-900 text-white min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="bg-gray-800 shadow-md z-10">
        <Navbar />
      </header>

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
