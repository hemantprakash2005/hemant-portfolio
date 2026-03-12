import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import NavbarLogo from "../assets/NavbarLogo.jpg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [opacity, setOpacity] = useState(1);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const footerRef = useRef(null);
  const location = useLocation();

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const handleLinkClick = () => setIsOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!isFooterVisible) {
        const scrollY = window.scrollY;
        const newOpacity = Math.max(0.3, 1 - scrollY / 300);
        setOpacity(newOpacity);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isFooterVisible]);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsFooterVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );

    footerRef.current = footer;
    observer.observe(footer);

    return () => {
      if (footerRef.current) observer.unobserve(footerRef.current);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  if (isFooterVisible && !isOpen) return null;

  return (
    <header
      className="fixed top-0 w-full z-50 backdrop-blur-md bg-gray-900/80 shadow-md transition-opacity duration-700 ease-in-out"
      style={{ opacity: isOpen ? 1 : opacity }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Left: Logo */}
        <div className="flex items-center space-x-3">
          <img
            src={NavbarLogo}
            alt="Hemant Prakash"
            className="w-10 h-10 rounded-full object-cover shadow-md"
          />
          <span className="text-lg font-semibold text-green-400 drop-shadow-sm">
            Hemant Prakash
          </span>
        </div>

        {/* Right: Nav Links */}
        <nav className="hidden md:flex space-x-6">
          {location.pathname !== "/" && (
            <Link
              className="px-3 py-1 rounded hover:bg-green-500/10 hover:text-green-300 transition-colors"
              to="/"
            >
              Home
            </Link>
          )}
          <Link
            className="px-3 py-1 rounded hover:bg-green-500/10 hover:text-green-300 transition-colors"
            to="/experience"
          >
            Experience
          </Link>
          <Link
            className="px-3 py-1 rounded hover:bg-green-500/10 hover:text-green-300 transition-colors"
            to="/projects"
          >
            Projects
          </Link>
          <Link
            className="px-3 py-1 rounded hover:bg-green-500/10 hover:text-green-300 transition-colors"
            to="/skills"
          >
            Skills
          </Link>
          <Link
            className="px-3 py-1 rounded hover:bg-green-500/10 hover:text-green-300 transition-colors"
            to="/education"
          >
            Education
          </Link>
          <Link
            className="px-3 py-1 rounded hover:bg-green-500/10 hover:text-green-300 transition-colors"
            to="/others"
          >
            Others
          </Link>
        </nav>

        {/* Hamburger for mobile */}
        <button
          className="md:hidden p-2 rounded-md hover:bg-gray-700/50 transition"
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-800/95 backdrop-blur-md rounded-b-xl shadow-lg px-4 py-4 space-y-2 transition-all duration-300 max-h-[calc(100vh-72px)] overflow-y-auto">
          {location.pathname !== "/" && (
            <Link
              className="block px-3 py-2 rounded hover:bg-green-500/20 hover:text-green-300 transition"
              to="/"
              onClick={handleLinkClick}
            >
              Home
            </Link>
          )}
          <Link
            className="block px-3 py-2 rounded hover:bg-green-500/20 hover:text-green-300 transition"
            to="/experience"
            onClick={handleLinkClick}
          >
            Experience
          </Link>
          <Link
            className="block px-3 py-2 rounded hover:bg-green-500/20 hover:text-green-300 transition"
            to="/projects"
            onClick={handleLinkClick}
          >
            Projects
          </Link>
          <Link
            className="block px-3 py-2 rounded hover:bg-green-500/20 hover:text-green-300 transition"
            to="/skills"
            onClick={handleLinkClick}
          >
            Skills
          </Link>
          <Link
            className="block px-3 py-2 rounded hover:bg-green-500/20 hover:text-green-300 transition"
            to="/education"
            onClick={handleLinkClick}
          >
            Education
          </Link>
          <Link
            className="block px-3 py-2 rounded hover:bg-green-500/20 hover:text-green-300 transition"
            to="/others"
            onClick={handleLinkClick}
          >
            Others
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
