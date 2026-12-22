# Student Portfolio Website

A modern single-page portfolio built for a student. It uses React, Vite, Tailwind CSS, and Motion. It includes light and dark themes, smooth scroll animations, filterable project case studies, a dedicated Education section, a testimonial carousel, and a contact form that opens the visitor's email app.

![Portfolio social preview](public/og-image.png)

> **Sample content notice**
> This project ships with sample student content under the name "Your Name". The code is production-ready, but the content is not. Replace the sample text, projects, links, numbers, and testimonials before you publish. Start with the [content guide](docs/CONTENT.md).

---

## Quick start

Requirements: Node.js `20.19+` or `22.12+` (tested with Node 22).

```bash
cd portfolio
npm install
npm run dev       # local dev server, usually http://localhost:5173
npm run build     # production build in portfolio/dist
npm run preview   # preview the production build locally
```

For a production build with correct search and social metadata, set your live site address. See the [deployment guide](docs/DEPLOYMENT.md#1-set-the-production-environment).

```bash
cp .env.example .env
# Edit .env and set VITE_SITE_URL to your real https address.
npm run build
```

The folder is self-contained. The empty `postcss.config.js` stops Vite from reading a PostCSS config in a parent folder. Keep it.

---

## Where to add your own data

**Open [`src/data/portfolio.js`](src/data/portfolio.js).** It holds nearly all page content and has comments that explain each field. Search for `Your`, `Sample`, or `Project` to find placeholders.

A simple order for filling it in:

1. `profile` — name, initials, role, email, location, intro, headline, and code card.
2. `education` and `achievements` — your college, school, scores, subjects, and activities.
3. `projects` — 2–4 class projects, hackathon builds, or side projects.
4. `experience` — internships, clubs, volunteering, or hackathons. No internship yet? Keep club and project entries, or add your own activity.
5. `skillGroups`, `certifications`, and `exploring` — what you have learned and what you are learning next.
6. `testimonials` — real quotes from teammates or mentors, or set it to `[]` to hide the section.
7. `index.html`, `public/og-image.png`, and `public/favicon.svg` — title, description, share image, and icon.
8. `.env` — your real site address before the final build.

The [content guide](docs/CONTENT.md) explains every field, with examples.

---

## Documentation

| Guide | What it covers |
| --- | --- |
| [Content guide](docs/CONTENT.md) | How to change every text, project, education entry, experience item, skill, testimonial, link, theme colour, favicon, and social preview |
| [Deployment guide](docs/DEPLOYMENT.md) | Environment values, production build, hosting, security headers, custom domains, post-launch checks, and troubleshooting |
| This README | Overview, quick start, stack, features, and structure |

---

## What the site includes

- Single-page layout: hero, scrolling skills strip, projects, about, education, experience and activities, skills, testimonials, contact, and footer.
- Light and dark themes. The first visit follows the system theme; later visits remember the saved choice.
- Motion and CSS animations for section reveals, project cards, the mobile menu, and the testimonial carousel. Motion is reduced when the visitor's system asks for it.
- Four project case-study dialogs with filter buttons and keyboard access. Focus stays inside the dialog, `Escape` closes it, and focus returns to the project card.
- Responsive layout tested at desktop and phone widths, with no horizontal overflow.
- Accessible structure: "Skip to content" link, section landmarks, labelled controls, visible focus outlines, and text alternatives for icon-only buttons.
- Local font files, with only Latin subsets loaded.
- Production metadata from environment values: canonical link, Open Graph and Twitter tags, `robots.txt`, and `sitemap.xml`.
- Social sharing image at `public/og-image.png` (1200 × 630).
- Security and caching headers for Netlify and Cloudflare Pages in `public/_headers`.
- No backend, database, cookies, or analytics scripts.
- Contact form that opens the visitor's email app with the message ready to send. Nothing is stored by the site.

---

## Tech stack

| Part | Tool |
| --- | --- |
| Framework | React 19 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 4 through `@tailwindcss/vite` |
| Animation | Motion 15 (`motion/react`) |
| Icons | Lucide React, plus four inline brand icons in `src/components/SocialIcon.jsx` |
| Fonts | Instrument Serif, Manrope Variable, and JetBrains Mono Variable, bundled from Fontsource |

---

## Project structure

```text
portfolio/
├─ index.html                 # Page head: title, description, social tags, theme bootstrap
├─ package.json               # Scripts, dependencies, Node version
├─ vite.config.js             # Base path, SEO tags, robots.txt, sitemap.xml
├─ postcss.config.js          # Intentionally empty; isolates this project from parent configs
├─ .env.example               # Production environment variable template
├─ public/
│  ├─ favicon.svg
│  ├─ og-image.png            # 1200 × 630 social sharing image
│  └─ _headers                # Security and caching headers (Netlify / Cloudflare Pages)
├─ docs/
│  ├─ CONTENT.md              # How to change text, data, colours, and metadata
│  └─ DEPLOYMENT.md           # How to build and publish for production
├─ README.md
└─ src/
   ├─ main.jsx                # React entry point
   ├─ App.jsx                 # Section order, skip link, scroll progress, back-to-top
   ├─ index.css               # Fonts, theme colours, shared styles, animations
   ├─ data/
   │  └─ portfolio.js         # ← most site content is edited here
   ├─ hooks/
   │  ├─ useTheme.js
   │  └─ useLockBodyScroll.js
   └─ components/
      ├─ Navbar.jsx           # Sticky navigation, active section, mobile menu, theme button
      ├─ Hero.jsx             # Headline, code window, buttons, course line
      ├─ Marquee.jsx          # Scrolling skills strip
      ├─ Work.jsx             # Project filters, grid, dynamic project count
      ├─ ProjectCover.jsx     # Four CSS-only project cover styles
      ├─ ProjectModal.jsx     # Accessible case-study dialog
      ├─ About.jsx
      ├─ Education.jsx        # Degrees, coursework, and activities
      ├─ Experience.jsx
      ├─ Toolkit.jsx          # Skills and certifications (section id: skills)
      ├─ Testimonials.jsx
      ├─ Contact.jsx
      ├─ Footer.jsx
      ├─ SocialIcon.jsx
      ├─ Logo.jsx
      ├─ ThemeToggle.jsx
      ├─ ScrollProgress.jsx
      ├─ BackToTop.jsx
      └─ Reveal.jsx           # Shared scroll-reveal wrapper
```

Page order lives in `src/App.jsx`: Hero → Marquee → Work → About → Education → Experience → Toolkit → Testimonials → Contact.

---

## Before you publish

1. Replace all sample content in `src/data/portfolio.js`. Use the [content checklist](docs/CONTENT.md#12-content-checklist).
2. Replace the placeholder social URLs, email address, college and school names, and sample achievements and certifications.
3. Update the page title, description, and author in `index.html`. Replace `public/og-image.png` and the image description in `vite.config.js` with your own details.
4. Set `VITE_SITE_URL` (and `VITE_BASE_PATH` for subfolder hosting) in `.env` or in your hosting dashboard. Use the [deployment guide](docs/DEPLOYMENT.md).
5. Run `npm run build`, preview it, and go through the [post-launch checks](docs/DEPLOYMENT.md#7-post-launch-checks).
6. Upload the contents of `portfolio/dist/` to any static host.

No URL rewrites are needed. The site uses in-page anchors, not client-side routes.
