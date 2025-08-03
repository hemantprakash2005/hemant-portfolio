// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa6';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-green-950 to-black text-white px-6 py-6">
      <div className="max-w-7xl mx-auto space-y-4 text-center">

        {/* 🌐 Navigation Links */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
          <Link to="/education" className="hover:underline">Education</Link>
          <Link to="/projects" className="hover:underline">Projects</Link>
          <Link to="/skills" className="hover:underline">Skills</Link>
          <Link to="/experience" className="hover:underline">Experience</Link>
          <Link to="/licenses-certifications" className="hover:underline">Licenses & Certifications</Link>
          <Link to="/languages" className="hover:underline">Languages</Link>
        </div>

        {/* 📱 Social Media Icons */}
        <div className="flex justify-center gap-5 text-3xl">
          <a href="mailto:hemantprakash2005@gmail.com" target="_blank" rel="noopener noreferrer">
            <FaEnvelope className="hover:scale-110 transition backdrop-blur-sm bg-white/10 p-1.5 rounded-full shadow-md" />
          </a>
          <a href="https://www.linkedin.com/in/hemant-prakash-74381929b/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="hover:scale-110 transition backdrop-blur-sm bg-white/10 p-1.5 rounded-full shadow-md" />
          </a>
          <a href="https://github.com/hemantprakash2005" target="_blank" rel="noopener noreferrer">
            <FaGithub className="hover:scale-110 transition backdrop-blur-sm bg-white/10 p-1.5 rounded-full shadow-md" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="hover:scale-110 transition backdrop-blur-sm bg-white/10 p-1.5 rounded-full shadow-md" />
          </a>
          
        </div>

        {/* Divider */}
        <div className="w-full border-t border-gray-700 pt-3" />

        {/* 📌 Footer Bottom Text */}
        <div className="text-xs text-gray-400 space-y-0.5">
          <p>© 2025 Hemant Prakash. All Rights Reserved.</p>
          <p>
            Designed and Maintained by{' '}
            <span className="text-sm italic font-semibold bg-gradient-to-r from-green-300 via-blue-400 to-purple-400 bg-clip-text text-transparent drop-shadow-sm">
              Hemant Prakash
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
