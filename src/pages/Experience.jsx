// src/pages/Experience.jsx
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const experiences = [
  {
    startDate: '2021-06-01',
    endDate: '2021-08-15',
    title: 'Frontend Developer Intern',
    company: 'XYZ Corp',
    companyUrl: 'https://xyzcorp.com',
    companyLogo: '/images/xyz-logo.png',
    description:
      'Worked on React components and enhanced website performance by optimizing lazy loading, reducing bundle size.',
    workImages: [
      { src: '/images/xyz-work1.jpg', caption: 'Dashboard UI' },
      { src: '/images/xyz-work2.jpg', caption: 'Login Screen Redesign' },
      { src: '/images/xyz-work3.jpg', caption: 'Component Library' },
    ],
    textAlign: 'right',
  },
  {
    startDate: '2022-09-01',
    endDate: '2023-06-01',
    title: 'CSI CUJ Lead',
    company: 'Computer Society of India, CUJ',
    companyUrl: 'https://csi-india.org',
    companyLogo: '/images/csi-logo.png',
    description:
      'Organized workshops, led student tech teams, and built platforms for student developer communities.',
    workImages: [
      { src: '/images/csi-event.jpg', caption: 'CSI Annual Event' },
      { src: '/images/csi-meet.jpg', caption: 'Team Meet' },
    ],
    textAlign: 'left',
  },
  {
    startDate: '2023-12-01',
    endDate: '2024-06',
    title: 'Data Analyst Intern',
    company: 'Central University of Jammu',
    companyUrl: 'https://cujammu.ac.in',
    companyLogo: '/images/university-logo.png',
    description:
      'Contributed to an AI research paper and managed large-scale dataset preprocessing and model evaluation.',
    workImages: [
      { src: '/images/research-ml.jpg', caption: 'AI Research Experimentation' },
    ],
    textAlign: 'right',
  },
];

experiences.sort((a, b) => new Date(a.endDate) - new Date(b.startDate));

const Experience = () => {
  const [popupImage, setPopupImage] = useState(null);
  const [sliders, setSliders] = useState(experiences.map(() => 0)); // One index per experience card

  const handleSlider = (cardIndex, direction, totalImages) => {
    setSliders((prev) => {
      const newSliders = [...prev];
      if (direction === 'left') {
        newSliders[cardIndex] = Math.max(0, newSliders[cardIndex] - 1);
      } else {
        newSliders[cardIndex] = Math.min(totalImages - 2, newSliders[cardIndex] + 1);
      }
      return newSliders;
    });
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col">
      <header className="bg-gray-800 shadow-md z-10">
        <Navbar />
      </header>

      <main className="flex-grow px-4 py-16 relative">
        <h1 className="text-3xl md:text-4xl font-extrabold text-center text-green-400 mb-16">
          My Experiences
        </h1>

        <div className="relative w-full max-w-6xl mx-auto">
          {/* Main timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full border-l-4 border-green-500"></div>

          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0;
            const startYear = new Date(exp.startDate).getFullYear();
            const prevYear = index > 0 ? new Date(experiences[index - 1].startDate).getFullYear() : null;
            const showYearCircle = index === 0 || startYear !== prevYear;
            const textAlignment =
              exp.textAlign === 'left' ? 'text-left' : exp.textAlign === 'right' ? 'text-right' : 'text-center';
            const visibleImages = exp.workImages.slice(sliders[index], sliders[index] + 2);

            return (
              <div key={index} className="mb-20 flex flex-col items-center relative">
                {showYearCircle && (
                  <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-5 z-10">
                    <div className="w-14 h-14 bg-green-600 text-white font-bold text-lg rounded-full flex items-center justify-center shadow-lg">
                      {startYear}
                    </div>
                  </div>
                )}

                <div className={`w-full mt-12 flex ${isLeft ? 'justify-start pr-6' : 'justify-end pl-6'}`}>
                  <div className={`relative w-full max-w-md ${textAlignment}`}>
                    {/* The horizontal line connector for the timeline */}
                    <span
                      className={`hidden md:block absolute top-1/2 transform -translate-y-1/2 ${
                        isLeft ? 'right-[-130px]' : 'left-[-130px]'
                      } w-40 h-0.5 bg-green-500`}
                    ></span>
                    
                    {/* The small circle on the timeline */}
                    <span
                      className={`hidden md:block absolute top-1/2 transform -translate-y-1/2 ${
                        isLeft ? 'right-[-137px]' : 'left-[-137px]'
                      } w-4 h-4 bg-green-400 rounded-full border-2 border-white`}
                    ></span>

                    <div className="bg-gray-800 rounded-xl p-6 shadow-2xl border border-white/10 transform hover:scale-[1.02] transition-all duration-300 hover:shadow-green-500/20">
                      <h3 className="text-2xl font-semibold text-green-400 text-center mb-2">{exp.title}</h3>

                      <div
                        className={`flex items-center gap-3 mb-2 ${
                          exp.textAlign === 'left'
                            ? 'justify-start'
                            : exp.textAlign === 'right'
                            ? 'justify-end'
                            : 'justify-center'
                        }`}
                      >
                        <img
                          src={exp.companyLogo}
                          alt={exp.company}
                          className="w-10 h-10 object-contain rounded-full border border-white"
                        />
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-300 font-medium underline hover:text-green-400"
                        >
                          {exp.company}
                        </a>
                      </div>

                      <p className="text-sm text-gray-400 italic mb-3">
                        {new Date(exp.startDate).toLocaleDateString()} —{' '}
                        {new Date(exp.endDate).toLocaleDateString()}
                      </p>

                      <p className={`text-base text-gray-300 mb-4 ${textAlignment}`}>{exp.description}</p>

                      {/* Slider Images */}
                      {exp.workImages.length > 0 && (
                        <div className="relative">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {visibleImages.map((img, i) => (
                              <img
                                key={i}
                                src={img.src}
                                alt={img.caption}
                                className="w-full h-32 object-cover rounded-lg border border-white/10 cursor-pointer hover:scale-105 transition-transform"
                                onClick={() => setPopupImage(img)}
                              />
                            ))}
                          </div>

                          {/* Left Arrow */}
                          {sliders[index] > 0 && (
                            <button
                              className="absolute top-1/2 left-[-20px] transform -translate-y-1/2 bg-gray-700 hover:bg-gray-600 p-1 rounded-full z-10"
                              onClick={() => handleSlider(index, 'left', exp.workImages.length)}
                            >
                              <ChevronLeft className="text-white w-5 h-5" />
                            </button>
                          )}

                          {/* Right Arrow */}
                          {sliders[index] + 2 < exp.workImages.length && (
                            <button
                              className="absolute top-1/2 right-[-20px] transform -translate-y-1/2 bg-gray-700 hover:bg-gray-600 p-1 rounded-full z-10"
                              onClick={() => handleSlider(index, 'right', exp.workImages.length)}
                            >
                              <ChevronRight className="text-white w-5 h-5" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Fullscreen Image Popup */}
        {popupImage && (
          <div
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex flex-col items-center justify-center"
            onClick={() => setPopupImage(null)}
          >
            <button
              className="absolute top-4 right-4 text-white bg-red-600 hover:bg-red-700 p-2 rounded-full text-xl z-50"
              onClick={() => setPopupImage(null)}
            >
              ✕
            </button>

            <div className="text-white text-lg font-semibold mb-4 px-6 text-center">{popupImage.caption}</div>

            <img
              src={popupImage.src}
              alt="Popup"
              className="max-w-full max-h-[85%] object-contain rounded-lg shadow-xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}
      </main>

      <footer className="bg-[#0f2e23] text-white">
        <Footer />
      </footer>
    </div>
  );
};

export default Experience;