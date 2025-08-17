import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const ImageSlider = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fullscreenImage, setFullscreenImage] = useState(null);
  const modalRef = useRef(null);

  const visibleImages = 3;
  const maxIndex = Math.max(0, images.length - visibleImages);

  const openFullscreen = (image) => {
    setFullscreenImage(image);
    document.body.style.overflow = 'hidden';
  };

  const closeFullscreen = () => {
    setFullscreenImage(null);
    document.body.style.overflow = 'auto';
    if (document.fullscreenElement) {
      document.exitFullscreen();
    }
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => Math.min(prevIndex + 1, maxIndex));
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => Math.max(prevIndex - 1, 0));
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        closeFullscreen();
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeFullscreen();
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener("keydown", handleKeyDown);

    if (fullscreenImage && modalRef.current) {
      modalRef.current.requestFullscreen().catch((err) => {
        console.error(`Error entering fullscreen: ${err.message}`);
      });
    }

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [fullscreenImage]);

  const getVisibleImages = () => {
    return images.slice(currentIndex, currentIndex + visibleImages);
  };

  return (
    <>
      <div className="relative w-full flex items-center justify-center py-4">
        {/* Left Arrow */}
        <button
          className={`absolute left-2 z-10 p-2 rounded-full shadow-lg backdrop-blur-md transition transform hover:scale-110 ${
            currentIndex === 0
              ? 'bg-gray-400 cursor-not-allowed opacity-50'
              : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:shadow-xl'
          }`}
          onClick={handlePrev}
          aria-label="Previous image"
          disabled={currentIndex === 0}
        >
          <ChevronLeft size={20} />
        </button>

        {/* Image Container */}
        <div className="flex space-x-6 overflow-hidden transition-all duration-500 ease-in-out px-12">
          {getVisibleImages().map((image, index) => (
            <div
              key={index}
              className="flex flex-col items-center group"
            >
              <img
                src={image.src || image}
                alt={`Project screenshot ${currentIndex + index + 1}`}
                className="w-44 h-28 object-cover cursor-pointer rounded-xl shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-2xl"
                onClick={() => openFullscreen(image)}
              />
              {image.caption && (
                <p className="text-xs text-gray-300 mt-2 text-center opacity-80 group-hover:opacity-100 transition">
                  {image.caption}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          className={`absolute right-2 z-10 p-2 rounded-full shadow-lg backdrop-blur-md transition transform hover:scale-110 ${
            currentIndex >= maxIndex
              ? 'bg-gray-400 cursor-not-allowed opacity-50'
              : 'bg-gradient-to-r from-emerald-600 to-green-500 text-white hover:shadow-xl'
          }`}
          onClick={handleNext}
          aria-label="Next image"
          disabled={currentIndex >= maxIndex}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Fullscreen Modal */}
      {fullscreenImage && (
        <div
          ref={modalRef}
          className="fixed inset-0 bg-black/80 backdrop-blur-lg flex flex-col items-center justify-center z-50 p-6 animate-fadeIn"
          onClick={closeFullscreen}
        >
          <button
            className="absolute top-6 right-6 text-white p-2 rounded-full hover:bg-gray-800 transition"
            onClick={closeFullscreen}
            aria-label="Close full-screen image"
          >
            <X size={36} />
          </button>
          <div
            className="relative flex flex-col items-center justify-center max-w-full max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={fullscreenImage.src || fullscreenImage}
              alt="Full screen view"
              className="max-w-[90vw] max-h-[80vh] rounded-xl shadow-2xl transition-transform duration-500 hover:scale-105"
            />
            {fullscreenImage.caption && (
              <p className="text-base text-gray-200 mt-4 text-center font-medium">
                {fullscreenImage.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ImageSlider;
