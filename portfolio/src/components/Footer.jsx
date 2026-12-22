import { navLinks, profile } from '../data/portfolio';
import Logo from './Logo';
import SocialIcon from './SocialIcon';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface/40 py-12">
      <div className="section-shell">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {profile.role}. Looking for an internship where I can learn and contribute. Based in{' '}
              {profile.location}.
            </p>
          </div>

          <div className="flex flex-wrap gap-12 sm:gap-20">
            <div>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
                Explore
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5 text-sm">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="font-semibold text-ink/80 transition-colors hover:text-accent-2"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
                Elsewhere
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {profile.socials.map((social) => {
                  const external = social.url.startsWith('http');
                  return (
                    <a
                      key={social.label}
                      href={social.url}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noreferrer noopener' : undefined}
                      aria-label={social.label}
                      title={social.label}
                      className="icon-btn h-10 w-10"
                    >
                      <SocialIcon name={social.icon} size={16} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>Built with React, Tailwind CSS &amp; Motion</span>
            <span aria-hidden="true" className="opacity-40">
              ·
            </span>
            <a href="#home" className="font-bold text-ink transition-colors hover:text-accent-2">
              Back to top ↑
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
