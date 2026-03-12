import React from "react";
import { Link } from "react-router-dom"; // for internal routing

const SkillCard = ({ skill }) => {
  // condition to check if uses > 8
  const shouldScroll = skill.uses && skill.uses.length > 8;

  return (
    <div className="bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-700 hover:shadow-green-500/30 transition-transform transform hover:-translate-y-1 hover:scale-[1.02] duration-300 min-h-[300px] flex flex-col w-full max-w-[400px]">
      
      {/* Header */}
      <div className="mb-4">
  <div className="flex items-center justify-between">
    <h3 className="text-lg font-bold text-green-400">{skill.name}</h3>
    <span className="text-xs px-3 py-1 bg-green-500/10 text-green-300 border border-green-500/30 rounded-full">
      {skill.category}
    </span>
  </div>
  <div className="border-t-2 border-green-500/30 mt-2"></div>
</div>

      {/* Progress Bar */}
      {skill.percentage !== undefined && (
        <div className="mb-5">
          <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full transition-all duration-700 ease-in-out"
              style={{ width: `${skill.percentage}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Proficiency: <span className="text-green-400">{skill.percentage}%</span>
          </p>
        </div>
      )}

      {/* Description */}
      {skill.description && (
        <p className="text-gray-300 text-sm mb-4 leading-relaxed">
          {skill.description}
        </p>
      )}

      {/* Use Cases */}
      {skill.uses && skill.uses.length > 0 && (
        <div
          className={`flex-1 custom-scroll rounded-md bg-gray-800/30 backdrop-blur-md p-3 border border-gray-700/50 ${
            shouldScroll ? "overflow-y-auto scroll-smooth" : ""
          } w-full -mx-3`}
          style={shouldScroll ? { maxHeight: "200px" } : {}}
        >
          <ul className="list-disc list-inside text-gray-300 text-sm space-y-2">
            {skill.uses.map((use, index) => (
              <li
                key={index}
                className="flex flex-wrap items-center gap-2 hover:bg-gray-800/50 p-1 rounded-md transition"
              >
                {/* Support linking inside site */}
                {use.link ? (
                  <Link
                    to={use.link}
                    className="text-green-400 hover:underline hover:text-green-300 transition"
                  >
                    {use.text}
                  </Link>
                ) : (
                  <span>{use.text}</span>
                )}

                {use.category && (
                  <span className="bg-green-500/10 text-green-300 border border-green-500/30 text-xs px-2 py-0.5 rounded-full">
                    {use.category}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SkillCard;
