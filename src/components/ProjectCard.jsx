import React from 'react';
import ImageSlider from './ImageSlider';
import { Github } from 'lucide-react';

const ProjectCard = ({ title, startDate, endDate, description, images, githubLink, skills }) => {
  return (
    <div
      className="relative bg-gradient-to-br from-gray-800 via-gray-900 to-black 
                 text-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl 
                 shadow-[0_0_25px_rgba(34,197,94,0.25)] border border-gray-700/40
                 transform transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(34,197,94,0.45)]
                 w-full max-w-[700px] mx-auto"
    >
      {/* Title */}
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 text-green-400 drop-shadow tracking-wide">
        {title}
      </h2>

      {/* Dates & GitHub */}
      <div className="flex justify-center items-center gap-4 flex-wrap text-gray-400 mb-5">
        <p className="text-sm md:text-base italic">
          {new Date(startDate).toLocaleDateString()} - {new Date(endDate).toLocaleDateString()}
        </p>
        {githubLink && (
          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 
                       text-green-400 hover:text-green-300 hover:bg-green-500/20 
                       transition border border-green-400/30 shadow-inner text-sm"
          >
            <Github size={16} />
            <span>Source Code</span>
          </a>
        )}
      </div>

      {/* Description */}
      <p className="mb-5 text-gray-300 leading-relaxed text-justify text-sm md:text-base">
        {description}
      </p>

      {/* Skills */}
      {skills && skills.length > 0 && (
        <div className="mb-5">
          <h3 className="text-lg font-semibold text-green-400 mb-2">⚡ Skills Used</h3>
          <ul className="flex flex-wrap gap-2 justify-center">
            {skills.map((skill, index) => (
              <li
                key={index}
                className="px-3 py-1 bg-green-600/20 text-green-300 rounded-full 
                           text-xs md:text-sm font-medium border border-green-500/30 
                           hover:bg-green-500/30 transition shadow"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Image Slider */}
      <div className="mt-5">
        <ImageSlider images={images} maxVisible={3} />
      </div>
    </div>
  );
};

export default ProjectCard;
