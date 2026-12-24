import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { useLockBodyScroll } from "../hooks/useLockBodyScroll";
import { toCategories } from "../utils/categories";

const EASE = [0.22, 1, 0.36, 1];
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ProjectModal({ project, onClose }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const previousFocus = useRef(null);
  const open = Boolean(project);

  const repositoryLink = project?.link || "";
  const deployedLink = project?.deployedLink || "";
  const visitLink = deployedLink || repositoryLink;
  const tech = Array.isArray(project?.tech) ? project.tech.filter(Boolean) : [];
  const results = Array.isArray(project?.results) ? project.results : [];
  const meta = [
    { label: "Role", value: project?.role },
    { label: "Timeline", value: project?.timeline },
    { label: "Team", value: project?.team },
  ].filter((item) => item.value);

  useLockBodyScroll(open);

  const handleKeyDown = useCallback(
    (event) => {
      if (!open) return;
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      // Keep keyboard focus inside the dialog while it is open.
      const panel = panelRef.current;
      if (!panel) return;
      const items = Array.from(panel.querySelectorAll(FOCUSABLE)).filter(
        (item) => item.offsetParent !== null
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    },
    [open, onClose]
  );

  useEffect(() => {
    if (!open) return undefined;
    previousFocus.current = document.activeElement;
    window.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      if (previousFocus.current instanceof HTMLElement)
        previousFocus.current.focus();
    };
  }, [open, handleKeyDown]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div
            aria-hidden="true"
            onClick={onClose}
            className="absolute inset-0 bg-black/65 backdrop-blur-md"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 46, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.42, ease: EASE }}
            className="relative z-10 flex max-h-[93vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[28px] border border-line bg-surface shadow-2xl sm:max-h-[88vh] sm:rounded-[32px]"
          >
            <div
              className={`relative shrink-0 ${
                project.image ? "h-[200px] sm:h-[260px]" : "h-14 sm:h-16"
              }`}
            >
              {project.image ? (
                <img
                  src={project.image}
                  alt=""
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                  className="h-full w-full object-cover object-top"
                />
              ) : null}
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-ink shadow-soft transition-colors duration-200 hover:bg-ink hover:text-bg"
              >
                <X size={18} />
              </button>
            </div>

            <div className="overflow-y-auto overscroll-contain p-6 sm:p-9">
              <div className="flex flex-wrap items-center gap-2">
                {toCategories(project.category).map((category) => (
                  <span key={category} className="tag">
                    {category}
                  </span>
                ))}
                {project.year ? <span className="tag">{project.year}</span> : null}
                {visitLink ? (
                  <a
                    href={visitLink}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="ml-auto inline-flex items-center gap-1.5 text-xs font-bold text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent-2"
                  >
                    Visit project
                    <ArrowUpRight size={14} />
                  </a>
                ) : null}
              </div>

              <h2
                id="project-modal-title"
                className="mt-4 font-display text-[2.5rem] leading-[0.95] tracking-[-0.025em] sm:text-[3.4rem]"
              >
                {project.title}
              </h2>
              {project.tagline ? (
                <p className="mt-3 text-lg leading-relaxed text-muted">
                  {project.tagline}
                </p>
              ) : null}
              {project.summary ? (
                <p className="mt-4 leading-relaxed text-ink/80">
                  {project.summary}
                </p>
              ) : null}

              {meta.length ? (
                <dl className="mt-7 flex flex-wrap gap-3">
                  {meta.map((item) => (
                    <div
                      key={item.label}
                      className="basis-[calc(50%-0.375rem)] rounded-2xl border border-line bg-bg/55 px-4 py-3.5 sm:min-w-[140px] sm:flex-1"
                    >
                      <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                        {item.label}
                      </dt>
                      <dd className="mt-1.5 text-sm font-semibold leading-snug text-ink">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}

              {project.challenge || project.approach ? (
                <div className="mt-8 space-y-7">
                  {project.challenge ? (
                    <div>
                      <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                        01 — The challenge
                      </h3>
                      <p className="mt-2.5 leading-relaxed text-ink/85">
                        {project.challenge}
                      </p>
                    </div>
                  ) : null}
                  {project.approach ? (
                    <div>
                      <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                        02 — The approach
                      </h3>
                      <p className="mt-2.5 leading-relaxed text-ink/85">
                        {project.approach}
                      </p>
                    </div>
                  ) : null}
                </div>
              ) : null}

              {results.length ? (
                <div className="mt-8">
                  <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                    03 — What I built
                  </h3>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {results.map((result, index) => (
                      <div
                        key={result.label ?? index}
                        className="rounded-2xl border border-line bg-bg/55 p-4"
                      >
                        <p className="font-display text-[2.1rem] leading-none tracking-[-0.02em]">
                          {result.value}
                        </p>
                        {result.label ? (
                          <p className="mt-2 text-xs leading-snug text-muted">
                            {result.label}
                          </p>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {tech.length ? (
                <div className="mt-8">
                  <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                    Built with
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {tech.map((item) => (
                      <span key={item} className="tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-7">
                <p className="max-w-xs font-display text-2xl leading-tight">
                  Want details about this project?
                </p>
                {deployedLink || repositoryLink ? (
                  <div className="flex flex-wrap items-center gap-3">
                    {deployedLink ? (
                      <a
                        href={deployedLink}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="btn-primary"
                      >
                        Visit project
                        <ArrowUpRight size={17} strokeWidth={2.2} />
                      </a>
                    ) : null}
                    {repositoryLink ? (
                      <a
                        href={repositoryLink}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="btn-primary"
                      >
                        View repository
                        <ArrowUpRight size={17} strokeWidth={2.2} />
                      </a>
                    ) : null}
                  </div>
                ) : (
                  <a href="#contact" onClick={onClose} className="btn-primary">
                    Let’s talk
                    <ArrowUpRight size={17} strokeWidth={2.2} />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
