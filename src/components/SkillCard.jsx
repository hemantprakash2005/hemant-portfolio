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
      <div className="bg-gray-800 rounded-xl shadow-lg transform transition-transform duration-300 hover:scale-105 p-6 flex flex-col items-center w-full aspect-square">
        {/* Circular Progress */}
        <div className="relative w-24 h-24 mb-4">
          <svg className="w-24 h-24 transform -rotate-90">
            <circle
              cx="48"
              cy="48"
              r="40"
              stroke="gray"
              strokeWidth="8"
              fill="transparent"
            />
            <circle
              cx="48"
              cy="48"
              r="40"
              stroke="limegreen"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 40}
              strokeDashoffset={
                2 * Math.PI * 40 * (1 - skill.percentage / 100)
              }
              strokeLinecap="round"
              className="transition-all duration-500"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center font-bold text-lg">
            {skill.percentage}%
          </span>
        </div>

        {/* Skill Name */}
        <h3 className="text-lg font-bold mb-2 text-center">{skill.name}</h3>

        {/* First two uses only */}
        <ul className="text-gray-300 text-sm text-center space-y-1">
          {skill.uses.slice(0, 2).map((use, index) => (
            <li key={index}>{use}</li>
          ))}
        </ul>
      </div>

      {/* Floating Card */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="absolute top-0 left-0 bg-gray-900 rounded-xl shadow-2xl z-50 p-6"
            style={{
              width: cardRef.current?.offsetWidth || "100%",
            }}
          >
            {/* Skill Name */}
            <h3 className="text-2xl font-bold text-center mb-4">
              {skill.name}
            </h3>

            {/* Horizontal Progress Bar */}
            <div className="w-full bg-gray-700 rounded-full h-8 mb-6 overflow-hidden">
              <div
                className="bg-green-500 h-8 flex items-center justify-center text-base font-extrabold"
                style={{ width: `${skill.percentage}%` }}
              >
                {skill.percentage}%
              </div>
            </div>

            {/* Use Cases */}
            <h4 className="text-lg font-semibold text-center mb-4">
              Use Cases
            </h4>

            <div className="space-y-4">
              {/* Experience */}
              {getUsesByCategory("experience").length > 0 && (
                <div>
                  <h5 className="text-green-400 font-semibold">Experience</h5>
                  <ul className="list-disc list-inside text-gray-300">
                    {getUsesByCategory("experience").map((use, idx) => (
                      <li key={idx}>{use}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Projects */}
              {getUsesByCategory("project").length > 0 && (
                <div>
                  <h5 className="text-green-400 font-semibold">Projects</h5>
                  <ul className="list-disc list-inside text-gray-300">
                    {getUsesByCategory("project").map((use, idx) => (
                      <li key={idx}>{use}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Certificates */}
              {getUsesByCategory("certificate").length > 0 && (
                <div>
                  <h5 className="text-green-400 font-semibold">Certificates</h5>
                  <ul className="list-disc list-inside text-gray-300">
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
