import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Desktop Nav */}
      <nav className="hidden md:flex space-x-6">
        <Link to="/" className="hover:text-gray-300">Home</Link>
        <Link to="/education" className="hover:text-gray-300">Education</Link>
        <Link to="/skills" className="hover:text-gray-300">Skills</Link>
        <Link to="/projects" className="hover:text-gray-300">Projects</Link>
      </nav>

      {/* Mobile Toggle Button */}
      <button
        className="md:hidden focus:outline-none"
        onClick={toggleMenu}
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-gray-800 px-4 py-4 space-y-2 z-10">
          <Link to="/" className="block text-gray-300 hover:text-white">Home</Link>
          <Link to="/education" className="block text-gray-300 hover:text-white">Education</Link>
          <Link to="/skills" className="block text-gray-300 hover:text-white">Skills</Link>
          <Link to="/projects" className="block text-gray-300 hover:text-white">Projects</Link>
        </div>
      )}
    </>
  );
};

export default Navbar;
