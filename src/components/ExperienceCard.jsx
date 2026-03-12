// src/components/ExperienceCard.jsx
import React from "react";
import ImageSlider from "./ImageSlider";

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

  const displayStartDate = start.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  const hasCompanyLink = Boolean(companyUrl && companyUrl.trim());

  return (
    <div className="relative w-full">
      <div
        className="
          bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 
          rounded-2xl p-4 sm:p-5 md:p-6 lg:p-7 shadow-xl border border-green-500/20 
          transform md:hover:scale-[1.015] hover:shadow-green-500/40 
          transition-all duration-500 ease-in-out
          w-full max-w-[50rem] lg:max-w-[52rem] mx-auto md:mx-0
        "
      >
        {/* Title */}
        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-green-400 text-center mb-4 tracking-wide break-words">
          {title}
        </h3>

        {/* Company Info */}
        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 mb-4 text-center sm:text-left">
          <img
            src={companyLogo}
            alt={company}
            className="w-11 h-11 sm:w-12 sm:h-12 object-contain rounded-full border-2 border-green-400/40 shadow-md"
          />
          {hasCompanyLink ? (
            <a
              href={companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-200 font-semibold text-base sm:text-lg hover:text-green-400 transition-colors break-words"
            >
              {company}
            </a>
          ) : (
            <span className="text-gray-200 font-semibold text-base sm:text-lg break-words">
              {company}
            </span>
          )}
          <span className="text-gray-400 text-xs sm:text-sm italic">
            • {location} • {type}
          </span>
        </div>

        {/* Date & Duration */}
        <p className="text-xs sm:text-sm text-gray-400 italic mb-4 text-center">
          {displayEndDate} — {displayStartDate} • {durationText}
        </p>

        {/* Description */}
        <div
          className={`text-sm sm:text-base text-gray-300 mb-5 sm:mb-6 leading-relaxed break-words ${textAlign}`}
        >
          {description}
        </div>

        {/* Skills */}
        {skills && skills.length > 0 && (
          <div className={`mt-4 ${textAlign}`}>
            <h4 className="text-sm sm:text-base font-semibold text-green-400 mb-3">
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
                  className="bg-green-600/30 border border-green-500/30 text-green-300 text-[11px] sm:text-xs font-medium px-2.5 sm:px-3 py-1 rounded-full shadow-md hover:bg-green-600/50 transition-all"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Image Slider */}
        {workImages && workImages.length > 0 && (
          <div className="mt-6 rounded-xl overflow-hidden border border-white/10 shadow-md">
            <ImageSlider images={workImages.map((img) => img.src)} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ExperienceCard;
