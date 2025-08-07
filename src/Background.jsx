// src/components/Background.jsx

import React from 'react';

const Background = () => {
  const backgroundStyle = `
    html, body, #root {
        height: 100%;
        margin: 0;
        padding: 0;
        overflow-x: hidden;
    }
    body {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        color: white;
        background-color: #0d1117;
    }
    .grid-container {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        perspective: 800px;
        overflow: hidden;
        z-index: -1;
    }
    .grid-item {
        position: absolute;
        width: 50px;
        height: 50px;
        background: rgba(42, 60, 80, 0.4);
        box-shadow: 0 0 15px rgba(0, 255, 255, 0.2);
        border-radius: 5px;
        animation: move-grid 15s infinite ease-in-out;
    }
    @keyframes move-grid {
        0% {
            transform: translateZ(-200px) translateY(0px) rotateX(0deg) rotateY(0deg);
            opacity: 0;
        }
        50% {
            transform: translateZ(200px) translateY(500px) rotateX(45deg) rotateY(45deg);
            opacity: 1;
        }
        100% {
            transform: translateZ(-200px) translateY(0px) rotateX(0deg) rotateY(0deg);
            opacity: 0;
        }
    }
    .content {
        position: relative;
        z-index: 1;
        min-height: 100vh;
    }
  `;

  return (
    <>
      <style>{backgroundStyle}</style>
      <div className="grid-container">
        <div className="grid-item" style={{ top: '10%', left: '15%', animationDelay: '2s' }}></div>
        <div className="grid-item" style={{ top: '30%', left: '70%', animationDelay: '5s' }}></div>
        <div className="grid-item" style={{ top: '60%', left: '40%', animationDelay: '8s' }}></div>
        <div className="grid-item" style={{ top: '85%', left: '85%', animationDelay: '11s' }}></div>
        <div className="grid-item" style={{ top: '20%', left: '50%', animationDelay: '14s' }}></div>
      </div>
    </>
  );
};

export default Background;