import React from 'react';
import ImageSlider from './ImageSlider';
import { Github } from 'lucide-react';

const ProjectCard = ({ title, startDate, endDate, description, images, githubLink, skills }) => {
  return (
    <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 text-white p-6 rounded-3xl shadow-2xl transform transition-transform duration-300 hover:scale-105 w-[90%] max-w-[800px] mx-auto">
      <h2 className="text-3xl font-bold text-center mb-2">{title}</h2>

      <div className="flex justify-center items-center text-gray-400 gap-2 mb-4 flex-wrap text-center">
        <p>
          {new Date(startDate).toLocaleDateString()} - {new Date(endDate).toLocaleDateString()}
        </p>
        <a
          href={githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-green-400 hover:text-green-500 transition"
        >
          <Github size={18} />
          <span className="underline">Source Code</span>
        </a>
      </div>

      <p className="mb-4 text-justify">{description}</p>

      {skills && skills.length > 0 && (
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-green-400 mb-1">Skills Used:</h3>
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <li
                key={index}
                className="px-3 py-1 bg-green-700 bg-opacity-20 text-green-300 rounded-full text-sm shadow-inner"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4">
        <ImageSlider images={images} maxVisible={3} />
      </div>
    </div>
  );
};

export default ProjectCard;
