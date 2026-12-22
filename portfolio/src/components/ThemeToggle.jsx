import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle({ theme, onToggle, className = '' }) {
  const label = `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`;
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      className={`icon-btn relative overflow-hidden ${className}`}
    >
      <Sun
        size={17}
        strokeWidth={1.9}
        className="hidden transition-transform duration-500 dark:block"
      />
      <Moon
        size={17}
        strokeWidth={1.9}
        className="block transition-transform duration-500 dark:hidden"
      />
    </button>
  );
}
