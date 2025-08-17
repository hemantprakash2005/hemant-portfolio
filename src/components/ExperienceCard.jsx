// src/components/ExperienceCard.jsx
import React from 'react';
import ImageSlider from './ImageSlider';

const ExperienceCard = ({ experience }) => {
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
    location,
    type,
    skills,
  } = experience;

  // Duration calculation (unchanged)
  const start = new Date(startDate);
  const end =
    !endDate || endDate.toLowerCase() === "present"
      ? new Date()
      : new Date(endDate);

  const diffTime = Math.abs(end - start);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    days += new Date(end.getFullYear(), end.getMonth(), 0).getDate();
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  if (days > 0) {
    months += 1;
    days = 0;
  }

  let durationText = "";
  if (years === 0 && months === 0) {
    durationText = `${diffDays} day${diffDays > 1 ? "s" : ""}`;
  } else if (years === 0 && months > 0 && months < 6) {
    durationText = `${months} month${months > 1 ? "s" : ""}`;
  } else if (years === 0 && months >= 6) {
    durationText = `${months} month${months > 1 ? "s" : ""}`;
  } else {
    durationText =
      months === 0
        ? `${years} year${years > 1 ? "s" : ""}`
        : `${years} year${years > 1 ? "s" : ""} ${months} month${
            months > 1 ? "s" : ""
          }`;
  }

  const displayEndDate =
    !endDate || endDate.toLowerCase() === "present"
      ? "Present"
      : new Date(endDate).toLocaleDateString("en-US", {
          month: "short",
          year: "numeric",
        });

  return (
    <div className="relative w-full">
      <div
        className="
          bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 
          rounded-2xl p-8 shadow-xl border border-green-500/20 
          transform hover:scale-[1.02] hover:shadow-green-500/40 
          transition-all duration-500 ease-in-out
          w-[90%] max-w-3xl mx-auto
        "
      >
        {/* Title */}
        <h3 className="text-2xl md:text-3xl font-bold text-green-400 text-center mb-4 tracking-wide">
          {title}
        </h3>

        {/* Company Info */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-4">
          <img
            src={companyLogo}
            alt={company}
            className="w-12 h-12 object-contain rounded-full border-2 border-green-400/40 shadow-md"
          />
          <a
            href={companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-200 font-semibold text-lg hover:text-green-400 transition-colors"
          >
            {company}
          </a>
          <span className="text-gray-400 text-sm italic">
            • {location} • {type}
          </span>
        </div>

        {/* Date & Duration */}
        <p className="text-sm text-gray-400 italic mb-4 text-center">
          {start.toLocaleDateString("en-GB")} — {displayEndDate} • {durationText}
        </p>

        {/* Description */}
        <p className={`text-base text-gray-300 mb-6 leading-relaxed ${textAlign}`}>
          {description}
        </p>

        {/* Skills */}
        {skills && skills.length > 0 && (
          <div className={`mt-4 ${textAlign}`}>
            <h4 className="text-md font-semibold text-green-400 mb-3">
              Skills:
            </h4>
            <div
              className={`flex flex-wrap gap-2 ${
                textAlign === "left"
                  ? "justify-start"
                  : textAlign === "right"
                  ? "justify-end"
                  : "justify-center"
              }`}
            >
              {skills.map((skill, i) => (
                <span
                  key={i}
                  className="bg-green-600/30 border border-green-500/30 text-green-300 text-xs font-medium px-3 py-1 rounded-full shadow-md hover:bg-green-600/50 transition-all"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Image Slider */}
        {workImages.length > 0 && (
          <div className="mt-6 rounded-xl overflow-hidden border border-white/10 shadow-md">
            <ImageSlider images={workImages.map((img) => img.src)} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ExperienceCard;
