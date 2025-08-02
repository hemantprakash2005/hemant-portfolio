// src/pages/HomePage.jsx
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import mainPicture from '../assets/Homepage/homepage_image.jpg';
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
            <img
              src={mainPicture}
              alt="Hemant"
              className="w-full h-auto max-h-64 md:max-h-[350px] object-cover rounded-xl shadow-md"
            />
            <a
              href={resume}
              download
              className="mt-2 inline-block bg-green-500 hover:bg-green-600 text-white text-sm font-semibold py-2 px-4 rounded-lg shadow transition"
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
