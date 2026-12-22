import { profile } from '../data/portfolio';

export default function Logo({ onClick }) {
  return (
    <a
      href="#home"
      onClick={onClick}
      aria-label={`${profile.name} — back to top`}
      className="group inline-flex items-center gap-2.5"
    >
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-ink font-mono text-[11px] font-bold tracking-tight text-bg transition-transform duration-300 group-hover:-rotate-6">
        {profile.initials}
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-bg bg-accent-2" />
      </span>
      <span className="hidden text-[15px] font-extrabold tracking-tight sm:block">
        {profile.name}
      </span>
    </a>
  );
}
