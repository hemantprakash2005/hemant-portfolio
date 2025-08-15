import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import NavbarLogo from "../assets/NavbarLogo.jpg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [opacity, setOpacity] = useState(1);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const footerRef = useRef(null);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  // Handle scroll-based opacity
  useEffect(() => {
    const handleScroll = () => {
      if (!isFooterVisible) {
        const scrollY = window.scrollY;
        const newOpacity = Math.max(0.3, 1 - scrollY / 300);
        setOpacity(newOpacity);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isFooterVisible]);

  // Footer intersection detection
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFooterVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    const footer = document.querySelector('footer');
    if (footer) {
      footerRef.current = footer;
      observer.observe(footer);
    }

    return () => {
      if (footerRef.current) observer.unobserve(footerRef.current);
    };
  }, []);

  // If footer is visible, hide navbar entirely
  if (isFooterVisible) return null;

  return (
    <header
      className="fixed top-0 w-full z-50 bg-gray-900 text-white shadow-md transition-opacity duration-1000 ease-in-out"
      style={{ opacity }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Left: Logo */}
        <div className="flex items-center space-x-3">
          <img
            src={NavbarLogo}
            alt="Hemant Prakash"
            className="w-10 h-10 rounded-full object-cover"
          />
          <span className="text-lg font-semibold">Hemant Prakash</span>
        </div>

        {/* Right: Nav Links */}
        <nav className="hidden md:flex space-x-6">
          {location.pathname !== '/' && (
            <Link to="/" className="hover:text-green-300">Home</Link>
          )}
          <Link to="/experience" className="hover:text-green-300">Experience</Link>
          <Link to="/projects" className="hover:text-green-300">Projects</Link>
          <Link to="/skills" className="hover:text-green-300">Skills</Link>
          <Link to="/education" className="hover:text-green-300">Education</Link>
          <Link to="/certifications" className="hover:text-green-300">Certifications</Link>
          <Link to="/languages" className="hover:text-green-300">Languages</Link>
        </nav>

        {/* Hamburger for mobile */}
        <button className="md:hidden" onClick={toggleMenu}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 px-4 py-3 space-y-2">
          {location.pathname !== '/' && (
            <Link to="/" className="block text-gray-300 hover:text-white">Home</Link>
          )}
          <Link to="/experience" className="block text-gray-300 hover:text-white">Experience</Link>
          <Link to="/projects" className="block text-gray-300 hover:text-white">Projects</Link>
          <Link to="/skills" className="block text-gray-300 hover:text-white">Skills</Link>
          <Link to="/education" className="block text-gray-300 hover:text-white">Education</Link>
          <Link to="/certifications" className="block text-gray-300 hover:text-white">Certifications</Link>
          <Link to="/languages" className="block text-gray-300 hover:text-white">Languages</Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
