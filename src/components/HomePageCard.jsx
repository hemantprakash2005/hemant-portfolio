// src/components/HomePageCard.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, GraduationCap, Star, MapPin } from 'lucide-react';
import mainPicture from '../assets/HomePage/homepage_image.jpg';
import resume from '../assets/Resume.pdf';
import CurrEduLogo from "../assets/Education/Central_University_of_Jharkhand_logo.png";
import CurrExpLogo from "../assets/Experience/csi_logo.png";

// Local data for current experience
const experiences = [
  {
    role: "Co-Technical Secretary",
    company: "Computer Society of India, CUJ Student Branch",
    logo: CurrExpLogo,
    startDate: "Oct 2024",
    endDate: "Present"
  }
];

// Local data for current education
const educationData = [
  {
    degree: "Integrated B.Tech-M.Tech in Computer Science & Engineering",
    institution: "Central University of Jharkhand, Ranchi",
    logo: CurrEduLogo,
    startDate: "2023",
    endDate: "2028"
  }
];

// Address data
const address = {
  line1: "Central University of Jharkhand,",
  line2: "Vill.- Cheri-Manatu, Kanke, Ranchi, Jharkhand, India",
  postalCode: "835222"
};

const HomePageCard = () => {
  const [isAnimated, setIsAnimated] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const displayedSkillsData = ["Java Programming"];

  const sortedExperiences = [...experiences].sort(
    (a, b) => new Date(b.startDate) - new Date(a.startDate)
  );
  const currentExperience = sortedExperiences[0] || null;

  const sortedEducation = [...educationData].sort(
    (a, b) => new Date(b.startDate) - new Date(a.startDate)
  );
  const currentEducation = sortedEducation[0] || null;

  const triggerAnimation = () => {
    setIsHovered(true);
    setIsAnimated(true);
    setTimeout(() => setIsAnimated(false), 500);
  };

  const stopGlow = () => {
    setIsHovered(false);
  };

return (
    <div className="w-full max-w-5xl relative">
      {isHovered && (
        <div className="absolute -inset-0.5 bg-gradient-to-r from-green-400 via-green-500 to-green-600 rounded-2xl blur opacity-30 transition duration-500"></div>
      )}

      <div
        onMouseEnter={triggerAnimation}
        onMouseLeave={stopGlow}
        className={`relative bg-gray-900/80 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row
          transform transition-all duration-500 ease-out
          ${isAnimated ? 'rotate-[0.8deg] scale-[1.02] blur-[1px]' : 'rotate-0 scale-100 blur-0'}`}
      >
        {/* Left Section */}
        <div className="w-full md:w-1/2 flex flex-col items-center justify-center bg-black/30 p-4 gap-4">
          <div className="w-full h-full rounded-xl overflow-hidden shadow-lg">
            <img
              src={mainPicture}
              alt="Hemant"
              className="w-full h-full object-cover transform transition duration-700"
            />
          </div>
          <a
            href={resume}
            download
            className="mt-3 inline-block bg-gradient-to-br from-green-400 via-green-500 to-green-600 hover:from-green-500 hover:to-green-700 text-white font-semibold py-2 px-5 text-sm rounded-lg shadow-lg transition duration-300 border border-white/10 backdrop-blur-sm"
          >
            📄 Download Resume
          </a>
        </div>

        {/* Right Section */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-center space-y-6">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
            Hi, I'm <span className="text-green-400">Hemant</span> 👋
          </h1>
          <p className="text-base md:text-lg text-gray-300 leading-relaxed tracking-wide">
            I am a <span className="text-green-300 font-medium">3rd Year</span> student of{' '}
            <span className="text-green-300 font-medium">Computer Sc. & Engineering</span> at Central University of Jharkhand, Ranchi.
            <br className="hidden md:block" />
            I enjoy building modern, responsive, and user-friendly interfaces and also a ML enthusiast.
          </p>

          {/* Education */}
          <Link to="/education" className="flex items-start space-x-3 hover:opacity-90 transition">
            <GraduationCap className="text-green-400 w-6 h-6 mt-1" />
            <div>
              <h2 className="text-lg font-semibold text-green-400">Current Education:</h2>
              {currentEducation ? (
                <>
                  <p className="text-gray-300">{currentEducation.degree}</p>
                  <div className="flex items-center mt-1">
                    <img
                      src={currentEducation.logo}
                      alt={currentEducation.institution}
                      className="w-6 h-6 mr-2 rounded-full border border-green-400/50"
                    />
                    <div>
                      <span className="text-gray-300">{currentEducation.institution}</span>
                      <p className="text-sm text-gray-400">
                        {currentEducation.startDate} – {currentEducation.endDate}
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-gray-300">No education info available</p>
              )}
            </div>
          </Link>

          {/* Current Position */}
          <Link to="/experience" className="flex items-start space-x-3 hover:opacity-90 transition">
            <Briefcase className="text-green-400 w-6 h-6 mt-1" />
            <div>
              <h2 className="text-lg font-semibold text-green-400">Current Position:</h2>
              {currentExperience ? (
                <>
                  <p className="text-gray-300">{currentExperience.role}</p>
                  <div className="flex items-center mt-1">
                    <img
                      src={currentExperience.logo}
                      alt={currentExperience.company}
                      className="w-6 h-6 mr-2 rounded-full border border-green-400/50"
                    />
                    <div>
                      <span className="text-gray-300">{currentExperience.company}</span>
                      <p className="text-sm text-gray-400">
                        {currentExperience.startDate} – {currentExperience.endDate}
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-gray-300">No current position listed</p>
              )}
            </div>
          </Link>

          {/* Top Skills */}
          <div className="flex items-start space-x-3">
            <Star className="text-green-400 w-6 h-6 mt-1" />
            <div>
              <h2 className="text-lg font-semibold text-green-400">Top Skills:</h2>
              <div className="flex flex-wrap gap-2 mt-1">
                {displayedSkillsData.map((skill, i) => (
                  <span
                    key={i}
                    className="bg-green-700 text-white text-xs font-medium px-2.5 py-0.5 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Address Section */}
          <div className="flex items-start space-x-3">
            <MapPin className="text-green-400 w-6 h-6 mt-1" />
            <div>
              <h2 className="text-lg font-semibold text-green-400">Address:</h2>
              <p className="text-gray-300">{address.line1}</p>
              <p className="text-gray-300">{address.line2}</p>
              <p className="text-gray-300">{address.postalCode}</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HomePageCard;
