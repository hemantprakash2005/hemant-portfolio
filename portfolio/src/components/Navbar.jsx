import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { profile } from '../data/portfolio';
import { orderedNavLinks } from '../data/nav';
import { useTheme } from '../hooks/useTheme';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

const EASE = [0.22, 1, 0.36, 1];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const { theme, toggleTheme } = useTheme();

  useLockBodyScroll(open);

  // Track the section in view and update the glass bar on scroll.
  useEffect(() => {
    // "home" is always tracked so no menu item is highlighted while the hero is in view.
    const ids = ['home', ...orderedNavLinks.map((link) => link.href.slice(1))].filter(
      (id, index, all) => all.indexOf(id) === index,
    );
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);

      // Measure each section in the viewport so the result does not depend on
      // nav order or on positioned ancestors (which make `offsetTop` wrong).
      // The line sits just below where anchor links land (scroll padding +
      // header) so the clicked section becomes active right away.
      const line = Math.min(220, window.innerHeight * 0.34);
      let current = 'home';
      let currentTop = -Infinity;
      ids.forEach((id) => {
        const section = document.getElementById(id);
        if (!section) return;
        const top = section.getBoundingClientRect().top;
        if (top <= line && top > currentTop) {
          currentTop = top;
          current = id;
        }
      });

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6;
      if (atBottom) current = ids[ids.length - 1];

      setActive(current);
      if (window.innerWidth >= 1024) setOpen(false);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled || open
            ? 'border-line bg-bg/85 backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="section-shell flex h-[74px] items-center justify-between gap-4">
          <Logo onClick={() => setOpen(false)} />

          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 rounded-full border border-line bg-surface/70 p-1.5 backdrop-blur-md lg:flex"
          >
            {orderedNavLinks.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors duration-300 ${
                    isActive ? 'text-bg' : 'text-muted hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={toggleTheme} className="h-10 w-10" />
            <a href="#contact" onClick={() => setOpen(false)} className="btn-primary btn-sm hidden sm:inline-flex">
              Let’s talk
              <ArrowUpRight size={15} strokeWidth={2.2} />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="icon-btn h-10 w-10 lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              aria-hidden="true"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-30 bg-bg/65 backdrop-blur-sm lg:hidden"
            />
            <motion.nav
              id="mobile-menu"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="fixed inset-x-4 top-[86px] z-40 max-h-[calc(100dvh-104px)] origin-top overflow-y-auto overscroll-contain rounded-[28px] border border-line bg-surface p-5 shadow-soft sm:inset-x-7 lg:hidden"
            >
              <div className="flex flex-col">
                {orderedNavLinks.map((link, index) => {
                  const isActive = active === link.href.slice(1);
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between border-b border-line py-3.5 font-display text-[2rem] leading-none transition-colors last:border-b-0 ${
                        isActive ? 'text-accent-2' : 'text-ink'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-[10px] tracking-widest text-muted">
                        0{index + 1}
                      </span>
                    </a>
                  );
                })}
              </div>
              <div className="mt-5 flex items-center justify-between gap-4">
                <p className="max-w-[15rem] text-sm leading-snug text-muted">
                  {profile.availability}.
                </p>
                <a href="#contact" onClick={() => setOpen(false)} className="btn-primary btn-sm shrink-0">
                  Let’s talk
                  <ArrowUpRight size={15} strokeWidth={2.2} />
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
