import React, { useEffect, useState, useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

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
      { src: '/images/xyz-work1.jpg', caption: 'Optimized lazy loading' },
      { src: '/images/xyz-work2.jpg', caption: 'Reduced bundle size' }
    ],
    textAlign: 'right'
  },
  {
    startDate: '2022-09-01',
    endDate: '2023-06-01',
    title: 'CSI CUJ Lead',
    company: 'Computer Society of India, CUJ',
    companyUrl: 'https://csi.cuj.ac.in',
    companyLogo: '/images/csi-logo.png',
    description: 'Organized workshops, led student tech teams, and built platforms for student developer communities.',
    workImages: [
      { src: '/images/csi-event.jpg', caption: 'CSI Tech Fest 2023' }
    ],
    textAlign: 'left'
  },
  {
    startDate: '2023-12-01',
    endDate: '2024-06-30',
    title: 'Research Assistant',
    company: 'Central University of Jammu',
    companyUrl: 'https://cujammu.ac.in',
    companyLogo: '/images/university-logo.png',
    description: 'Contributed to an AI research paper and managed large-scale dataset preprocessing and model evaluation.',
    workImages: [
      { src: '/images/research-ml.jpg', caption: 'AI Model Evaluation' }
    ],
    textAlign: 'right'
  }
];

// Sort by ascending startDate
experiences.sort((a, b) => new Date(a.startDate) - new Date(b.startDate));

const Experience = () => {
  const footerRef = useRef(null);
  const [footerVisible, setFooterVisible] = useState(false);
  const [popupImage, setPopupImage] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (footerRef.current) observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, []);

  const handleImageClick = (image) => setPopupImage(image);
  const closePopup = () => setPopupImage(null);

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col relative">
      <header className="z-10">
        {!footerVisible && <Navbar />}
      </header>

      <main className="flex-grow px-4 py-16 relative">
        <h1 className="text-3xl md:text-4xl font-extrabold text-center text-green-400 mb-16">My Experiences</h1>

        <div className="relative w-full max-w-6xl mx-auto">
          {/* Timeline */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full border-l-4 border-green-500"></div>

          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0;
            const startYear = new Date(exp.startDate).getFullYear();
            const prevYear = index > 0 ? new Date(experiences[index - 1].startDate).getFullYear() : null;
            const showYearCircle = index === 0 || startYear !== prevYear;
            const textAlignment = exp.textAlign === 'left' ? 'text-left' : exp.textAlign === 'right' ? 'text-right' : 'text-center';

            return (
              <div key={index} className="mb-20 flex flex-col items-center relative">
                {showYearCircle && (
                  <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-5 z-10">
                    <div className="w-14 h-14 bg-green-600 text-white font-bold text-lg rounded-full flex items-center justify-center shadow-lg">
                      {startYear}
                    </div>
                  </div>
                )}

                {/* Experience Card */}
                <div className={`w-full mt-12 flex ${isLeft ? 'justify-start pr-6' : 'justify-end pl-6'}`}>
                  <div className={`relative w-full max-w-md ${textAlignment}`}>
                    {/* Connector */}
                    <span className={`hidden md:block absolute top-6 ${isLeft ? 'right-[-36px]' : 'left-[-36px]'} w-9 h-0.5 bg-green-500`}></span>
                    <span className={`hidden md:block absolute top-[22px] ${isLeft ? 'right-[-46px]' : 'left-[-46px]'} w-4 h-4 bg-green-400 rounded-full border-2 border-white`}></span>

                    {/* Card */}
                    <div className="bg-gray-800 rounded-xl p-6 shadow-2xl border border-white/10 transform hover:scale-[1.015] transition-transform duration-300">
                      <h3 className={`text-2xl font-semibold text-green-400 mb-2 ${textAlignment}`}>{exp.title}</h3>

                      <div className={`flex items-center gap-3 mb-2 ${exp.textAlign === 'left' ? 'justify-start' : exp.textAlign === 'right' ? 'justify-end' : 'justify-center'}`}>
                        <img src={exp.companyLogo} alt={exp.company} className="w-10 h-10 object-contain rounded-full border border-white" />
                        {exp.companyUrl ? (
                          <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer" className="text-gray-300 font-medium underline hover:text-green-400">
                            {exp.company}
                          </a>
                        ) : (
                          <span className="text-gray-300 font-medium">{exp.company}</span>
                        )}
                      </div>

                      <p className="text-sm text-gray-400 italic mb-3">
                        {new Date(exp.startDate).toLocaleDateString()} — {new Date(exp.endDate).toLocaleDateString()}
                      </p>

                      <p className={`text-base text-gray-300 mb-4 ${textAlignment}`}>{exp.description}</p>

                      {exp.workImages?.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {exp.workImages.map((imgObj, i) => (
                            <img
                              key={i}
                              src={imgObj.src}
                              alt={`Work ${i + 1}`}
                              onClick={() => handleImageClick(imgObj)}
                              className="w-full h-32 object-cover rounded-lg border border-white/10 cursor-pointer hover:opacity-90 transition"
                            />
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

      <footer className="bg-[#0f2e23]" ref={footerRef}>
        <Footer />
      </footer>

      {/* Image Popup */}
      {popupImage && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-80 flex flex-col items-center justify-center p-4" onClick={closePopup}>
          <img src={popupImage.src} alt="Popup" className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-lg" />
          <p className="text-white text-lg mt-4">{popupImage.caption}</p>
          <button onClick={closePopup} className="mt-4 px-6 py-2 bg-green-500 hover:bg-green-600 rounded text-white">Close</button>
        </div>
      )}
    </div>
  );
};

export default Experience;
