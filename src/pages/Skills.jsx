// src/pages/Skills.jsx
import React, { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SkillCard from '../components/SkillCard';

// Skills data with categories
const skillsData = [
  {
    name: 'Frontend Development',
    percentage: 85,
    icon: '/images/frontend-icon.png',
    category: 'Frameworks',
    uses: [
      'Portfolio Website (Project)',
      'Student Community Platform (Project)',
      'Event Management Dashboard (Project)',
      'Landing Pages (Project)',
      'Admin Panel (Project)'
    ]
  },
  {
    name: 'Backend Development',
    percentage: 75,
    icon: '/images/backend-icon.png',
    category: 'Frameworks',
    uses: [
      'REST API Development (Project)',
      'User Authentication System (Project)',
      'Event Booking Backend (Project)',
      'Database Management (Experience)'
    ]
  },
  {
    name: 'Data Analysis',
    percentage: 80,
    icon: '/images/data-icon.png',
    category: 'Other Skills',
    uses: [
      'AI Research Dataset Preprocessing (Experience)',
      'Data Cleaning (Experience)',
      'Model Evaluation (Project)',
      'Visualization Dashboards (Project)'
    ]
  },
  {
    name: 'C++',
    percentage: 90,
    icon: '/images/programming-icon.png',
    category: 'Programming Languages',
    uses: [
      'Problem Solving (Experience)',
      'Competitive Coding (Experience)'
    ]
  },
  {
    name: 'Python',
    percentage: 85,
    icon: '/images/programming-icon.png',
    category: 'Programming Languages',
    uses: [
      'Scripting (Experience)',
      'Data Automation (Project)',
      'Machine Learning (Project)'
    ]
  },
  {
    name: 'Tools & Platforms',
    percentage: 70,
    icon: '/images/tools-icon.png',
    category: 'Tools',
    uses: [
      'GitHub Collaboration (Experience)',
      'VS Code Development (Experience)',
      'Postman API Testing (Experience)',
      'MySQL Database Work (Experience)'
    ]
  }
];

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
