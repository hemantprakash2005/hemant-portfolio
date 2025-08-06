// src/pages/Experience.jsx
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ExperienceCard from '../components/ExperienceCard';

const experiences = [
  {
    startDate: '2021-06-01',
    endDate: '2021-08-15',
    title: 'Frontend Developer Intern',
    company: 'XYZ Corp',
    companyUrl: 'https://xyzcorp.com',
    companyLogo: '/images/xyz-logo.png',
    description: 'Worked on React components and enhanced website performance by optimizing lazy loading, reducing bundle size.',
    workImages: [
      { src: '/images/xyz-work1.jpg', caption: 'Dashboard UI' },
      { src: '/images/xyz-work2.jpg', caption: 'Login Screen Redesign' },
      { src: '/images/xyz-work3.jpg', caption: 'Component Library' },
    ],
    location: 'Remote',
    type: 'Internship',
    skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Performance Optimization'],
    textAlign: 'right',
  },
  {
    startDate: '2022-09-01',
    endDate: '2023-06-01',
    title: 'CSI CUJ Lead',
    company: 'Computer Society of India, CUJ',
    companyUrl: 'https://csi-india.org',
    companyLogo: '/images/csi-logo.png',
    description: 'Organized workshops, led student tech teams, and built platforms for student developer communities.',
    workImages: [
      { src: '/images/csi-event.jpg', caption: 'CSI Annual Event' },
      { src: '/images/csi-meet.jpg', caption: 'Team Meet' },
    ],
    location: 'On-site',
    type: 'Part-time',
    skills: ['Team Leadership', 'Event Management', 'Web Development'],
    textAlign: 'left',
  },
  {
    startDate: '2023-12-01',
    endDate: '2024-06-30',
    title: 'Data Analyst Intern',
    company: 'Central University of Jammu',
    companyUrl: 'https://cujammu.ac.in',
    companyLogo: '/images/university-logo.png',
    description: 'Contributed to an AI research paper and managed large-scale dataset preprocessing and model evaluation.',
    workImages: [
      { src: '/images/research-ml.jpg', caption: 'AI Research Experimentation' },
    ],
    location: 'On-site',
    type: 'Internship',
    skills: ['Python', 'Pandas', 'Data Analysis', 'Machine Learning'],
    textAlign: 'right',
  },
];

experiences.sort((a, b) => new Date(a.startDate) - new Date(b.startDate));

const Experience = () => {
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
                  {/* The ExperienceCard component */}
                  <div className={`relative w-full max-w-md ${isLeft ? 'text-left' : 'text-right'}`}>
                    {/* The horizontal line connector for the timeline */}
                    <span
                      className={`hidden md:block absolute top-1/2 transform -translate-y-1/2 ${
                        isLeft ? 'right-[-125px]' : 'left-[-125px]'
                      } w-40 h-0.5 bg-green-500`}
                    ></span>

                    {/* The small circle on the timeline */}
                    <span
                      className={`hidden md:block absolute top-1/2 transform -translate-y-1/2 ${
                        isLeft ? 'right-[-137px]' : 'left-[-137px]'
                      } w-4 h-4 bg-green-400 rounded-full border-2 border-white`}
                    ></span>
                    
                    <ExperienceCard
                      experience={exp}
                      index={index}
                      isLeft={isLeft}
                    />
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