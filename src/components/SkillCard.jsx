// src/components/SkillCard.jsx
import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SkillCard = ({ skill }) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  // Helper to split uses into categories
  const getUsesByCategory = (category) =>
    skill.uses
      .filter((u) => u.toLowerCase().includes(`(${category.toLowerCase()})`))
      .map((use) =>
        use.replace(new RegExp(`\\(${category}\\)`, "i"), "").trim()
      );

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      ref={cardRef}
    >
      {/* Main Skill Card */}
      <div className="bg-gradient-to-br from-gray-800 via-gray-850 to-gray-900 rounded-2xl shadow-lg transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl p-6 flex flex-col items-center w-full aspect-square border border-gray-700/40">
        
        {/* Circular Progress */}
        <div className="relative w-28 h-28 mb-5">
          <svg className="w-28 h-28 transform -rotate-90">
            <circle
              cx="56"
              cy="56"
              r="46"
              stroke="rgba(255,255,255,0.15)"
              strokeWidth="8"
              fill="transparent"
            />
            <circle
              cx="56"
              cy="56"
              r="46"
              stroke="url(#grad)"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 46}
              strokeDashoffset={
                2 * Math.PI * 46 * (1 - skill.percentage / 100)
              }
              strokeLinecap="round"
              className="transition-all duration-700 ease-in-out"
            />
            <defs>
              <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22c55e" />
                <stop offset="100%" stopColor="#16a34a" />
              </linearGradient>
            </defs>
          </svg>
          <span className="absolute inset-0 flex items-center justify-center font-extrabold text-xl text-green-400 drop-shadow-md">
            {skill.percentage}%
          </span>
        </div>

        {/* Skill Name */}
        <h3 className="text-xl font-extrabold mb-3 text-center text-white tracking-wide">
          {skill.name}
        </h3>

        {/* First two uses only */}
        <ul className="text-gray-300 text-sm text-center space-y-1">
          {skill.uses.slice(0, 2).map((use, index) => (
            <li key={index} className="px-2 py-1 rounded-lg bg-gray-700/40">
              {use}
            </li>
          ))}
        </ul>
      </div>

      {/* Floating Expanded Card */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.95 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="absolute top-0 left-0 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl z-50 p-6 border border-gray-700/40"
            style={{
              width: cardRef.current?.offsetWidth || "100%",
            }}
          >
            {/* Skill Name */}
            <h3 className="text-2xl font-extrabold text-center mb-5 text-green-400">
              {skill.name}
            </h3>

            {/* Horizontal Progress Bar */}
            <div className="w-full bg-gray-700/60 rounded-full h-6 mb-6 overflow-hidden shadow-inner">
              <div
                className="bg-gradient-to-r from-green-400 to-green-600 h-6 flex items-center justify-center text-sm font-bold text-black"
                style={{ width: `${skill.percentage}%` }}
              >
                {skill.percentage}%
              </div>
            </div>

            {/* Use Cases */}
            <h4 className="text-lg font-semibold text-center mb-4 text-white">
              Use Cases
            </h4>

            <div className="space-y-5">
              {/* Experience */}
              {getUsesByCategory("experience").length > 0 && (
                <div>
                  <h5 className="text-green-400 font-semibold mb-1">
                    Experience
                  </h5>
                  <ul className="list-disc list-inside text-gray-300 space-y-1">
                    {getUsesByCategory("experience").map((use, idx) => (
                      <li key={idx}>{use}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Projects */}
              {getUsesByCategory("project").length > 0 && (
                <div>
                  <h5 className="text-green-400 font-semibold mb-1">Projects</h5>
                  <ul className="list-disc list-inside text-gray-300 space-y-1">
                    {getUsesByCategory("project").map((use, idx) => (
                      <li key={idx}>{use}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Certificates */}
              {getUsesByCategory("certificate").length > 0 && (
                <div>
                  <h5 className="text-green-400 font-semibold mb-1">
                    Certificates
                  </h5>
                  <ul className="list-disc list-inside text-gray-300 space-y-1">
                    {getUsesByCategory("certificate").map((use, idx) => (
                      <li key={idx}>{use}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SkillCard;
