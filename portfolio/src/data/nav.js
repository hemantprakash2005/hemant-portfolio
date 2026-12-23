import { navLinks } from "./portfolio";

// Sections rendered in App.jsx, in page order. The navbar and footer show
// only links whose section exists in App.jsx (About is commented out there),
// in the same order as the page.
export const APP_SECTIONS = [
  "#work",
  "#experience",
  "#skills",
  "#education",
  "#activities",
  "#testimonials",
  "#contact",
];

export const orderedNavLinks = APP_SECTIONS.map((href) =>
  navLinks.find((link) => link.href === href)
).filter(Boolean);
