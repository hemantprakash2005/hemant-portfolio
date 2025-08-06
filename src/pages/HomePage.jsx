// src/pages/HomePage.jsx
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import mainPicture from '../assets/HomePage/homepage_image.jpg';
import resume from '../assets/Resume.pdf'; // 👈 Import your resume

const HomePage = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col">
      
      {/* === 🔝 Navbar === */}
      <header className="bg-gray-800 shadow-md z-10">
        <Navbar />
      </header>

      {/* === 🧠 Main Section === */}
      <main className="flex-grow px-4 py-16 flex flex-col items-center justify-center gap-12">

        {/* === 👤 Intro Card === */}
        <div className="w-full max-w-5xl bg-gray-800 rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row transition-transform duration-300 hover:scale-[1.01] hover:shadow-2xl">
          
          {/* Left - Image + Button */}
          <div className="w-full md:w-1/2 flex flex-col items-center justify-center bg-black bg-opacity-20 p-4 gap-4">
            {/* Image Container */}
            <div className="w-full h-full object-contain">
              <img
                src={mainPicture}
                alt="Hemant"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Resume Button */}
            <a
              href={resume}
              download
              className="mt-3 inline-block bg-gradient-to-br from-green-400 via-green-500 to-green-600 hover:from-green-700 hover:via-green-800 hover:to-green-900 text-white font-semibold py-2 px-5 text-sm rounded-lg shadow-lg transition duration-300 border border-white/10 backdrop-blur-sm"
            >
              Download Resume
            </a>
          </div>


          {/* Right - Text */}
          <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl font-extrabold mb-4 tracking-tight leading-tight">
              Hi, I'm <span className="text-green-400">Hemant</span> 👋
            </h1>
            <p className="text-base md:text-lg text-gray-300 leading-relaxed tracking-wide">
              I am a <span className="text-green-300 font-medium">3rd Year</span> student of <span className="text-green-300 font-medium">Computer Sc. & Engineering</span> at Central University of Jharkhand, Ranchi.
              <br className="hidden md:block" />
              I enjoy building modern, responsive, and user-friendly interfaces.
            </p>
          </div>
        </div>
      </main>

      {/* === ⚓ Footer === */}
      <footer className="bg-[#0f2e23] text-white">
        <Footer />
      </footer>
    </div>
  );
};

export default HomePage;
