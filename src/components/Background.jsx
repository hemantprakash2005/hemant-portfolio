// src/components/Background.jsx
import React from "react";
import { GraduationCap, Award, Star } from "lucide-react";

const symbols = [
  { Icon: GraduationCap, color: "text-green-400" },
  { Icon: Award, color: "text-yellow-400" },
  { Icon: Star, color: "text-blue-400" },
];

const randomPosition = () => ({
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  animationDuration: `${5 + Math.random() * 10}s`,
});

const Background = () => {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {symbols.map((item, index) => {
        const { Icon, color } = item;
        const pos = randomPosition();
        return (
          <Icon
            key={index}
            className={`${color} absolute w-8 h-8 opacity-40 animate-float`}
            style={{
              top: pos.top,
              left: pos.left,
              animationDuration: pos.animationDuration,
            }}
          />
        );
      })}
    </div>
  );
};

export default Background;
