import { Code2, MonitorSmartphone, Palette, Sparkles } from 'lucide-react';
import { profile, principles, services, stats } from '../data/portfolio';
import Reveal from './Reveal';

const serviceIcons = { MonitorSmartphone, Code2, Palette, Sparkles };

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden border-y border-line bg-surface/40 py-24 sm:py-28 lg:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full border-[64px] border-line opacity-50"
      />

      <div className="section-shell relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Story */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow">About me</p>
              <h2 className="display-title mt-5 text-[clamp(2.7rem,5.2vw,4.7rem)]">
                Still learning. Already building.{' '}
                <span className="italic text-accent-2">Always curious.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-7 text-xl font-semibold leading-snug tracking-[-0.01em] text-ink">
                {profile.aboutLead}
              </p>
              {profile.aboutBody.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="mt-4 leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.14} className="mt-8 flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-accent font-mono text-xs font-bold text-accent-ink">
                {profile.initials}
              </span>
              <span>
                <span className="block font-display text-2xl italic leading-none">{profile.name}</span>
                <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  {profile.role}
                </span>
              </span>
            </Reveal>
          </div>

          {/* Numbers and working style */}
          <div className="lg:col-span-7 lg:pl-6">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {stats.map((stat, index) => (
                <Reveal key={stat.label} delay={index * 0.07}>
                  <div
                    className={`group h-full rounded-[26px] border p-5 transition-transform duration-500 hover:-translate-y-1 sm:p-7 ${
                      index === 0
                        ? 'border-transparent bg-accent text-accent-ink'
                        : 'border-line bg-surface'
                    }`}
                  >
                    <p className="font-display text-[3.2rem] leading-none tracking-[-0.03em] sm:text-[4.3rem]">
                      {stat.value}
                      {stat.suffix ? (
                        <span className="ml-0.5 text-[0.42em] tracking-normal opacity-60">
                          {stat.suffix}
                        </span>
                      ) : null}
                    </p>
                    <p
                      className={`mt-3 text-sm font-medium leading-snug ${
                        index === 0 ? 'text-accent-ink/75' : 'text-muted'
                      }`}
                    >
                      {stat.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1} className="mt-4">
              <div className="rounded-[26px] border border-line bg-surface p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                    How I learn
                  </h3>
                  <Sparkles size={17} className="text-accent-2" aria-hidden="true" />
                </div>
                <div className="mt-6 grid gap-6 sm:grid-cols-3">
                  {principles.map((principle) => (
                    <div key={principle.number}>
                      <span className="font-mono text-[11px] font-semibold text-accent-2">
                        {principle.number}
                      </span>
                      <h4 className="mt-2 text-base font-extrabold tracking-tight">{principle.title}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{principle.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Services */}
        <div className="mt-20 sm:mt-24">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="display-title text-[clamp(2.1rem,3.6vw,3.2rem)]">
              What I enjoy <span className="italic">working on.</span>
            </h3>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Class projects, campus tools, and small web apps — I like work that helps someone
              learn, organise, or get things done faster.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {services.map((service, index) => {
              const Icon = serviceIcons[service.icon] || Sparkles;
              return (
                <Reveal key={service.title} delay={index * 0.08}>
                  <div className="group relative h-full overflow-hidden rounded-[26px] border border-line bg-surface p-6 transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-ink/25 sm:p-7">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-accent-ink transition-transform duration-500 group-hover:-rotate-6">
                      <Icon size={21} strokeWidth={2} />
                    </span>
                    <h4 className="mt-6 text-xl font-extrabold tracking-tight">{service.title}</h4>
                    <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{service.text}</p>
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-10 -right-10 h-28 w-28 rounded-full bg-accent-2/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                    />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
