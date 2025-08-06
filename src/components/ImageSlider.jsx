import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const ImageSlider = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fullscreenImage, setFullscreenImage] = useState(null);
  const modalRef = useRef(null);

  const visibleImages = 3;
  const maxIndex = Math.max(0, images.length - visibleImages);

  const openFullscreen = (imageSrc) => {
    setFullscreenImage(imageSrc);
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
    setCurrentIndex((prevIndex) =>
      Math.min(prevIndex + 1, maxIndex)
    );
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      Math.max(prevIndex - 1, 0)
    );
  };

  useEffect(() => 
  {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        closeFullscreen();
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);

    if (fullscreenImage && modalRef.current) {
      modalRef.current.requestFullscreen().catch((err) => {
        console.error(`Error entering fullscreen: ${err.message}`);
      });
    }

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [fullscreenImage]);

  const getVisibleImages = () => {
    return images.slice(currentIndex, currentIndex + visibleImages);
  };

  return (
    <>
      <div className="relative w-full flex items-center justify-center">
        {/* Left Arrow */}
        <button
          className={`absolute left-0 z-10 p-2 rounded-full transition ${
            currentIndex === 0
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-black bg-opacity-50 text-white hover:bg-opacity-75'
          }`}
          onClick={handlePrev}
          aria-label="Previous image"
          disabled={currentIndex === 0}
        >
          <ChevronLeft size={15} />
        </button>

        {/* Image Container */}
        <div className="flex space-x-4 overflow-hidden transition-all duration-500 ease-in-out px-12 py-2">
          {getVisibleImages().map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Project screenshot ${currentIndex + index + 1}`}
              className="w-48 h-auto cursor-pointer rounded-lg shadow-lg transition-transform duration-300 hover:scale-105"
              onClick={() => openFullscreen(image)}
            />
          ))}
        </div>

        {/* Right Arrow */}
        <button
          className={`absolute right-0 z-10 p-2 rounded-full transition ${
            currentIndex >= maxIndex
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-black bg-opacity-50 text-white hover:bg-opacity-75'
          }`}
          onClick={handleNext}
          aria-label="Next image"
          disabled={currentIndex >= maxIndex}
        >
          <ChevronRight size={15} />
        </button>
      </div>

      {/* Fullscreen Modal */}
      {fullscreenImage && (
        <div
          ref={modalRef}
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
          onClick={closeFullscreen}
        >
          <button
            className="absolute top-4 right-4 text-white p-2 rounded-full hover:bg-gray-700 transition"
            onClick={closeFullscreen}
            aria-label="Close full-screen image"
          >
            <X size={32} />
          </button>
          <div
            className="relative max-w-full max-h-full overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={fullscreenImage}
              alt="Full screen view"
              className="max-w-none max-h-none block"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default ImageSlider;
