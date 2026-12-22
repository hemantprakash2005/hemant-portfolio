import { Sparkles } from 'lucide-react';
import { marqueeItems } from '../data/portfolio';

function Track() {
  return (
    <div className="flex shrink-0 items-center">
      {marqueeItems.map((item) => (
        <span key={item} className="flex items-center">
          <span className="px-6 font-display text-[1.7rem] italic leading-none text-ink sm:px-8 sm:text-[2rem]">
            {item}
          </span>
          <Sparkles size={17} className="shrink-0 text-accent-2" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div
      className="marquee relative overflow-hidden border-y border-line bg-surface/55 py-5 sm:py-6"
      aria-label="Tools and skills"
    >
      <div className="marquee-track">
        <Track />
        <div aria-hidden="true" className="flex shrink-0 items-center">
          <Track />
        </div>
      </div>
    </div>
  );
}
