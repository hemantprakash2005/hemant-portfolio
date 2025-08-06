// src/components/ExperienceCard.jsx
import React from 'react';
import ImageSlider from './ImageSlider';

const ExperienceCard = ({
  experience,
  index,
  isLeft,
}) => {
  const {
    title,
    company,
    companyUrl,
    companyLogo,
    startDate,
    endDate,
    description,
    workImages,
    textAlign,
    location, // Added location
    type,     // Added type
    skills,   // Added skills
  } = experience;

  // Calculate duration in months
  const start = new Date(startDate);
  const end = new Date(endDate);
  const durationMonths = end.getMonth() - start.getMonth() + 12 * (end.getFullYear() - start.getFullYear());

  const textAlignment = textAlign === 'left' ? 'text-left' : textAlign === 'right' ? 'text-right' : 'text-center';

  return (
    <div className={`relative w-full max-w-md ${textAlignment}`}>
      <div className="bg-gray-800 rounded-xl p-6 shadow-2xl border border-white/10 transform hover:scale-[1.02] transition-all duration-300 hover:shadow-green-500/20">
        <h3 className="text-2xl font-semibold text-green-400 text-center mb-2">{title}</h3>

        <div
          className={`flex items-center gap-3 mb-2 ${
            textAlign === 'left' ? 'justify-start' : textAlign === 'right' ? 'justify-end' : 'justify-center'
          }`}
        >
          <img
            src={companyLogo}
            alt={company}
            className="w-10 h-10 object-contain rounded-full border border-white"
          />
          <a
            href={companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 font-medium underline hover:text-green-400"
          >
            {company}
          </a>
        </div>

        {/* New feature: Location, Type, and Duration */}
        <div className="flex flex-col md:flex-row md:justify-between text-gray-400 text-sm mb-3">
          <p>
            **Location:** {location}
          </p>
          <p>
            **Type:** {type}
          </p>
          <p>
            **Duration:** {durationMonths} months
          </p>
        </div>

        {/* Updated date format */}
        <p className="text-sm text-gray-400 italic mb-3">
          {start.toLocaleDateString('en-GB')} — {end.toLocaleDateString('en-GB')}
        </p>

        <p className={`text-base text-gray-300 mb-4 ${textAlignment}`}>{description}</p>

        {/* New feature: Skills Learned */}
        {skills && skills.length > 0 && (
          <div className="mt-4">
            <h4 className="text-md font-semibold text-green-400 mb-2">Skills:</h4>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <span key={i} className="bg-green-700 text-white text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Image Slider */}
        {workImages.length > 0 && (
          <div className="mt-4">
            <ImageSlider images={workImages.map(img => img.src)} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ExperienceCard;