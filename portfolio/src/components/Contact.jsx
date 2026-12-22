import { useEffect, useState } from 'react';
import { Check, Copy, Send } from 'lucide-react';
import { profile, projectTypes } from '../data/portfolio';
import Reveal from './Reveal';
import SocialIcon from './SocialIcon';

const initialForm = {
  name: '',
  email: '',
  type: projectTypes[0],
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (sent) setSent(false);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      // Clipboard can be blocked. Fall back to opening the visitor's email app.
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Project inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Hello,\n\n${form.message.trim()}\n\n` +
        `Project type: ${form.type}\nName: ${form.name.trim()}\nEmail: ${form.email.trim()}\n`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-28 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-accent/25 blur-[120px]" />
        <div className="absolute right-0 top-10 h-80 w-80 rounded-full bg-accent-2/10 blur-[110px]" />
      </div>

      <div className="section-shell relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Invitation and direct contact details */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow">Contact</p>
              <h2 className="display-title mt-5 text-[clamp(3rem,6.4vw,6rem)]">
                Have an idea? <br />
                Let’s make it <span className="italic text-accent-2">real.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-7 max-w-lg text-[1.05rem] leading-relaxed text-muted">
                Whether you have an internship opening, a project idea, or just want to connect,
                send a message. I read every message myself and usually reply within two working
                days.
              </p>
            </Reveal>

            <Reveal delay={0.14} className="mt-8">
              <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-2xl border border-line bg-surface p-2 pl-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="mr-1 break-all text-sm font-extrabold tracking-tight underline decoration-line underline-offset-4 transition-colors hover:text-accent-2 sm:text-base"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-ink px-3 py-2 text-xs font-bold text-bg transition-colors duration-200 hover:bg-accent hover:text-accent-ink"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
                <span className="sr-only" role="status" aria-live="polite">
                  {copied ? 'Email address copied to clipboard.' : ''}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.2} className="mt-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Find me elsewhere
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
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
                      className="icon-btn"
                    >
                      <SocialIcon name={social.icon} size={17} />
                    </a>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={0.26} className="mt-8">
              <div className="flex max-w-md items-start gap-3.5 rounded-2xl border border-line bg-surface/70 p-4">
                <span className="pulse-dot mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-accent-2" />
                <div>
                  <p className="text-sm font-extrabold">{profile.availability}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {profile.availabilityNote} · {profile.location} · {profile.timezone}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Message form */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="rounded-[30px] border border-line bg-surface p-6 shadow-soft sm:p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-[2rem] leading-none tracking-[-0.02em]">
                  Start a conversation
                </h3>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                  Replies in ~2 days
                </span>
              </div>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-bold">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={updateField}
                    placeholder="Your name"
                    className="field"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-bold">
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={updateField}
                    placeholder="you@example.com"
                    className="field"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-type" className="mb-2 block text-sm font-bold">
                  What is this about?
                </label>
                <select
                  id="contact-type"
                  name="type"
                  value={form.type}
                  onChange={updateField}
                  className="field appearance-none bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10"
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                  }}
                >
                  {projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-2 block text-sm font-bold">
                  Tell me about it
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={updateField}
                  placeholder="Tell me about the role, project, or idea. Share a timeline or link if you have one…"
                  className="field resize-y"
                />
              </div>

              <button type="submit" className="btn-primary mt-6 w-full">
                Send message
                <Send size={16} strokeWidth={2} />
              </button>

              <p className="mt-3 text-center text-xs leading-relaxed text-muted">
                This opens your email app with the message ready to send. Nothing is stored on this
                site.
              </p>

              <div role="status" aria-live="polite">
                {sent && (
                  <p className="mt-4 rounded-xl border border-line bg-bg/60 px-4 py-3 text-sm leading-relaxed text-ink">
                    Your email app should open now. If it does not, copy{' '}
                    <span className="font-bold">{profile.email}</span> and write to me directly.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
