import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="bg-gray-900 text-white px-4 py-3 shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left: Logo + Name */}
        <div className="flex items-center space-x-3">
          {/* 👤 Placeholder Image */}
          <img
            src="/path-to-your-image.jpg" // Replace with your image path
            alt="Hemant Prakash"
            className="w-10 h-10 rounded-full object-cover"
          />
          {/* 👨 Name */}
          <span className="text-lg font-semibold">Hemant Prakash</span>
        </div>

        {/* Right: Desktop Nav */}
        <nav className="hidden md:flex space-x-6">
          <Link to="/" className="hover:text-green-300">Home</Link>
          <Link to ="/experience" className="hover:text-green-300">Experience</Link>
          <Link to="/projects" className="hover:text-green-300">Projects</Link>
          <Link to="/skills" className="hover:text-green-300">Skills</Link>
          <Link to="/education" className="hover:text-green-300">Education</Link>
          <Link to="/certifications" className="hover:text-green-300">Certifications</Link>
          <Link to="/languages" className="hover:text-green-300">Languages</Link>
          
        </nav>

        {/* Mobile Toggle Button */}
        <button className="md:hidden focus:outline-none" onClick={toggleMenu}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden mt-2 bg-gray-800 px-4 py-4 space-y-2">
          <Link to="/" className="block text-gray-300 hover:text-white">Home</Link>
          <Link to ="/experience" className="block text-gray-300 hover:text-white">Experience</Link>
          <Link to="/projects" className="block text-gray-300 hover:text-white">Projects</Link>
          <Link to="/skills" className="block text-gray-300 hover:text-white">Skills</Link>
          <Link to="/education" className="block text-gray-300 hover:text-white">Education</Link>
          <Link to="/certifications" className="block text-gray-300 hover:text-white">Certifications</Link>
          <Link to="/languages" className="block text-gray-300 hover:text-white">Langauages</Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
