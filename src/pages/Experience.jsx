// src/pages/Experience.jsx
import React, { useEffect, useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';



const experiences = [
  {
    startDate: '2021-06-01',
    endDate: '2021-08-15',
    title: 'Frontend Developer Intern',
    company: 'XYZ Corp',
    companyLogo: '/images/xyz-logo.png',
    description: 'Worked on React components and enhanced website performance by optimizing lazy loading, reducing bundle size.',
    workImages: ['/images/xyz-work1.jpg', '/images/xyz-work2.jpg'],
    textAlign: 'right' // to decide the alignment of text in each card
  },
  {
    startDate: '2022-09-01',
    endDate: '2023-06-01',
    title: 'CSI CUJ Lead',
    company: 'Computer Society of India, CUJ',
    companyLogo: '/images/csi-logo.png',
    description: 'Organized workshops, led student tech teams, and built platforms for student developer communities.',
    workImages: ['/images/csi-event.jpg'],
    textAlign: 'left'
  },
  {
    startDate: '2023-12-01',
    endDate: '2024-06-30',
    title: 'Research Assistant',
    company: 'Central University of Jammu',
    companyLogo: '/images/university-logo.png',
    description: 'Contributed to an AI research paper and managed large-scale dataset preprocessing and model evaluation.',
    workImages: ['/images/research-ml.jpg'],
    textAlign: 'right'
  }
];

// Sort experiences by start date
experiences.sort((a, b) => new Date(a.startDate) - new Date(b.startDate));

const Experience = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col">
      <header className="bg-gray-800 shadow-md z-10">
        <Navbar />
      </header>

      <main className="flex-grow px-4 py-16 relative">
        <h1 className="text-3xl md:text-4xl font-extrabold text-center text-green-400 mb-16">My Experiences</h1>

        <div className="relative w-full max-w-6xl mx-auto">
          {/* Central Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full border-l-4 border-green-500"></div>

          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0;
            const startYear = new Date(exp.startDate).getFullYear();
            const prevYear = index > 0 ? new Date(experiences[index - 1].startDate).getFullYear() : null;
            const showYearCircle = index === 0 || startYear !== prevYear;

            const textAlignment = exp.textAlign === 'left' ? 'text-left' : exp.textAlign === 'right' ? 'text-right' : 'text-center';

            return (
              <div key={index} className="mb-20 flex flex-col items-center relative">
                {/* Year circle */}
                {showYearCircle && (
                  <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-5 z-10">
                    <div className="w-14 h-14 bg-green-600 text-white font-bold text-lg rounded-full flex items-center justify-center shadow-lg">
                      {startYear}
                    </div>
                  </div>
                )}

                {/* Timeline Card */}
                <div className={`w-full mt-12 flex ${isLeft ? 'justify-start pr-6' : 'justify-end pl-6'}`}>
                  <div className={`relative w-full max-w-md ${textAlignment}`}>
                    {/* Connector Line */}
                    <span className={`hidden md:block absolute top-6 ${isLeft ? 'right-[-36px]' : 'left-[-36px]'} w-9 h-0.5 bg-green-500`}></span>
                    <span className={`hidden md:block absolute top-[22px] ${isLeft ? 'right-[-46px]' : 'left-[-46px]'} w-4 h-4 bg-green-400 rounded-full border-2 border-white`}></span>

                    {/* Card Content */}
                    <div className="bg-gray-800 rounded-xl p-6 shadow-lg border border-white/10 hover:scale-[1.01] transition-transform duration-300">
                      {/* Title */}
                      <h3 className="text-2xl font-semibold text-green-400 text-center mb-2">{exp.title}</h3>

                      {/* Company and Logo */}
                      <div className={`flex items-center gap-3 mb-2 ${exp.textAlign === 'left' ? 'justify-start' : exp.textAlign === 'right' ? 'justify-end' : 'justify-center'}`}>
                        <img src={exp.companyLogo} alt={exp.company} className="w-10 h-10 object-contain rounded-full border border-white" />
                        <span className="text-gray-300 font-medium">{exp.company}</span>
                      </div>

                      {/* Dates */}
                      <p className="text-sm text-gray-400 italic mb-3">
                        {new Date(exp.startDate).toLocaleDateString()} — {new Date(exp.endDate).toLocaleDateString()}
                      </p>

                      {/* Description */}
                      <p className={`text-base text-gray-300 mb-4 ${textAlignment}`}>{exp.description}</p>

                      {/* Images */}
                      {exp.workImages?.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {exp.workImages.map((imgSrc, i) => (
                            <img key={i} src={imgSrc} alt={`Work ${i + 1}`} className="w-full h-32 object-cover rounded-lg border border-white/10" />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <footer className="bg-[#0f2e23] text-white">
        <Footer />
      </footer>
    </div>
  );
};

export default Experience;
