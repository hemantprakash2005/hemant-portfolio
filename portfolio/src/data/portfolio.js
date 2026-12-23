// ════════════════════════════════════════════════════════════════════════
//  PORTFOLIO DATA — EDIT THIS FILE
// ════════════════════════════════════════════════════════════════════════
//  This site is set up for a student. Every sample value below is a
//  placeholder. Replace it with own details.
//
//  HOW TO EDIT SAFELY:
//  1. Change only the text between the quotes "like this".
//  2. Keep the quotes, commas, brackets [ ], and braces { } in place.
//  3. Keep the same field names (the words before the colon).
//  4. Lists look like [ "item 1", "item 2" ]. Add or remove items as needed.
//  5. Save the file. The page updates by itself while `npm run dev` is on.
//
//  TIP: Use your editor's search (Ctrl + F) and search for words like
//  "Your", "Sample", or "Project" to find placeholders quickly.
// ════════════════════════════════════════════════════════════════════════

// ────────────────────────────────────────────────────────────────────────
// 1. PROFILE — name, role, email, links, and intro text
// ────────────────────────────────────────────────────────────────────────
export const profile = {
  //full name
  name: "Hemant Prakash",
  // One or two letters for the round logo.
  initials: "HP",
  // Your photo in the hero section. Put the file in the `public` folder
  // and write its path here, starting with a slash. Example: "/portrait.jpg".
  // If the file is missing, the hero shows your initials instead.
  photo: "/portrait.jpg",
  // Short description of the photo for screen readers.
  photoAlt: "Portrait of Hemant Prakash",
  //main line.
  role: "Computer Science Student & Aspiring Developer",
  // location (shown on the contact card).
  location: "Katihar, Bihar, India",
  // timezone (shown on the contact card).
  timezone: "Delhi/Kolkata · e.g. IST (UTC+5:30)",
  // email address. It is used for the email link, Copy button, and form.
  email: "hemantprakash2005@gmail.com",
  // Small status text shown near the top of the page.
  availability: "Open to internships & collaborations",
  // Extra detail for the contact card.
  availabilityNote: "Available for summer 2027 internships",
  // current course and batch. Shown under the hero buttons.
  educationLine: "B.Tech in Computer Science · Class of 2027",

  // Short introduction in the hero section.
  heroIntro:
    "I’m a Computer Science student who enjoys turning ideas into working websites and apps. I’m looking for an internship where I can learn from a strong team and contribute to real projects.",

  // Big headline at the top of the page. Three lines work best.
  // `italic: true` makes a word italic. `accent: true` makes it orange.
  // `underline: true` draws the hand-drawn line under a word.
  heroHeadline: {
    lines: [
      [{ text: "Ideas into" }],
      [{ text: "working", italic: true, accent: true }, { text: " products," }],
      [{ text: "line by line.", italic: true, underline: true }],
    ],
  },

  // Text for the small code window in the hero section.
  codeCard: {
    name: "student",
    comment: "// learning by building",
    lines: [
      { key: "degree", value: "B.Tech CSE" },
      { key: "year", value: "4th Year" },
      { key: "focus", value: "Web + AI/ML" },
      { key: "stack", value: ["React", "Python", "Java"] },
      { key: "status", value: "Open to internships" },
    ],
  },

  // About section text.
  aboutLead:
    "I learn best by building. Every project on this site started with a small question: “Can I make this work?”",
  aboutBody: [
    "I am currently in my 4th year of a B.Tech in Computer Science. Alongside coursework, I build small web apps, learn machine learning, join hackathons, and practise data structures and algorithms.",
    "I am looking for an internship where I can work on real products, write clean code, and learn from experienced engineers. I am also happy to collaborate on open-source projects and student startups.",
  ],

  // socials
  socials: [
    {
      label: "GitHub",
      icon: "github",
      url: "https://github.com/hemantprakash2005",
    },
    {
      label: "LinkedIn",
      icon: "linkedin",
      url: "https://www.linkedin.com/in/hemant-prakash-74381929b/",
    },
    { label: "Email", icon: "mail", url: "mailto:hemantprakash2005@gmail.com" },
  ],
};

// ────────────────────────────────────────────────────────────────────────
// 2. NAVIGATION — menu labels and the section each one opens
// ────────────────────────────────────────────────────────────────────────
// Each `href` must match a section id on the page:
// #home, #work, #about, #education, #experience, #activities, #skills, #contact.
export const navLinks = [
  { label: "Projects", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Activities", href: "#activities" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

// ────────────────────────────────────────────────────────────────────────
// 3. SCROLLING STRIP — short words shown under the hero
// ────────────────────────────────────────────────────────────────────────
export const marqueeItems = [
  "C++",
  "Python",
  "JavaScript",
  "React",
  "Data structures",
  "Problem solving",
  "Hackathons",
  "Tailwind CSS",
  "Git & GitHub",
  "Always learning",
];

// ────────────────────────────────────────────────────────────────────────
// 4. ABOUT — quick numbers, how you learn, and what you enjoy working on
// ────────────────────────────────────────────────────────────────────────
// Four cards work best. Change the numbers  real ones.
// The first card is lime green. Add `suffix: "/10"` to show a smaller unit.
export const stats = [
  { value: "9.17", suffix: "/10", label: "Current CGPA" },
  { value: "10+", label: "Projects built for class and fun" },
  { value: "3", label: "Hackathons and coding events" },
  { value: "2027", label: "Expected graduation year" },
];

// Three short points about how you learn or work. Keep each text to 1–2 lines.
export const principles = [
  {
    number: "01",
    title: "Ask questions",
    text: "If I do not understand something, I write it down and ask until it makes sense.",
  },
  {
    number: "02",
    title: "Build small, then bigger",
    text: "I start with a tiny working version and improve it one feature at a time.",
  },
  {
    number: "03",
    title: "Share and review",
    text: "I show my work early, listen to feedback, and use it to make the next version better.",
  },
];

// What you enjoy working on. Three cards fill the row.
// Supported icons: "MonitorSmartphone", "Code2", "Palette", "Sparkles".
export const services = [
  {
    icon: "MonitorSmartphone",
    title: "Web development",
    text: "Responsive pages and small web apps built with React, JavaScript, and Tailwind CSS. Clean layouts, simple state, and mobile-friendly design.",
  },
  {
    icon: "Code2",
    title: "Problem solving",
    text: "Data structures, algorithms, and debugging. I enjoy breaking a big problem into small steps and writing code that is easy to read.",
  },
  {
    icon: "Sparkles",
    title: "Learning by building",
    text: "Class projects, hackathon prototypes, and self-taught tools. I like trying new ideas, seeing what works, and improving the next version.",
  },
];

// ────────────────────────────────────────────────────────────────────────
// 5. PROJECTS — best class projects, hackathons, or side projects
// ────────────────────────────────────────────────────────────────────────
// Filter buttons above the project grid. They must match the `category`
// values used in the projects below. "All" is added automatically by the page.
export const filters = ["All", "Web App", "Website", "Automation"];

// Copy one project block to add another project. Keep every field.
// `cover` chooses the artwork style. Options:
//   "dashboard" — lime dashboard window
//   "analytics" — blue chart window
//   "editorial" — coral layout with two photos
//   "kanban"    — dark three-column task board
// `link` is optional. Leave it as "" to hide the "Visit project" link.
export const projects = [
  {
    id: "campus-connect", // must be unique, short, and have no spaces
    title: "Campus Connect",
    category: "Web App",
    year: "2026",
    tagline: "One place for college events, notices, and club updates.",
    summary:
      "Students often miss workshops and exam notices that are spread across notice boards and chat groups. Campus Connect brings them into one simple feed.",
    cover: "dashboard",
    role: "Front-end developer & UI designer",
    timeline: "4 weeks",
    team: "Team of 3 for a Web Technologies course",
    tech: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
    challenge:
      "Event details were scattered across chat groups, PDF notices, and notice boards. Students had no single place to check what was happening that week.",
    approach:
      "I designed the event feed and built the responsive front end. My teammates and I added filters for club and category, plus a small admin form so club members could post events without editing code.",
    results: [
      {
        value: "3 pages",
        label: "Home feed, event details, and an admin form",
      },
      { value: "Filters", label: "Browse events by club, category, and date" },
      { value: "Mobile-first", label: "Designed for phones before desktops" },
    ],
    link: "",
  },
  {
    id: "studysync",
    title: "StudySync",
    category: "Web App",
    year: "2025",
    tagline: "A study planner that turns a syllabus into a weekly plan.",
    summary:
      "A personal project to make exam preparation less stressful. StudySync breaks a syllabus into small tasks and shows where the week’s study time is going.",
    cover: "analytics",
    role: "Solo project — design and development",
    timeline: "3 weeks",
    team: "Solo project",
    tech: ["React", "JavaScript", "Chart.js", "localStorage"],
    challenge:
      "I kept making long to-do lists before exams and then losing track of what I had actually finished. I wanted a simple planner that showed my week at a glance.",
    approach:
      "I built a planner that splits subjects into topics, lets me move tasks across the week, and records focus sessions. A small dashboard shows total study time and the next deadline without adding pressure.",
    results: [
      {
        value: "Weekly view",
        label: "Plan tasks across all subjects in one grid",
      },
      { value: "Focus log", label: "Track study minutes and a daily streak" },
      {
        value: "Offline-first",
        label: "Saves data in the browser with localStorage",
      },
    ],
    link: "",
  },
  {
    id: "campus-fest",
    title: "Campus Fest Website",
    category: "Website",
    year: "2025",
    tagline: "A bold event site for our annual college cultural fest.",
    summary:
      "Our fest needed a site that worked on a phone and looked good in posters and stories. I designed the visual style and built the site with a small team from the design club.",
    cover: "editorial",
    role: "Design lead & front-end developer",
    timeline: "3 weeks",
    team: "Design club team of 5",
    tech: ["HTML", "CSS", "JavaScript", "Figma"],
    challenge:
      "Last year’s fest details lived only in social media posts. Students could not find the schedule, event rules, or registration links in one place.",
    approach:
      "I created a warm, poster-like look with big serif type and strong colours. The site groups events by day, links each event to its rules, and includes a simple registration button that the team could update between events.",
    results: [
      {
        value: "3 days",
        label: "Event schedule, rules, and venues in one place",
      },
      { value: "8 events", label: "Listed with descriptions and rules" },
      {
        value: "Responsive",
        label: "Layout checked from small phones to projectors",
      },
    ],
    link: "",
  },
  {
    id: "taskflow",
    title: "TaskFlow",
    category: "Open Source",
    year: "2024",
    tagline: "A simple kanban board for student project teams.",
    summary:
      "A small, keyboard-friendly task board I built to learn how drag-and-drop and local storage work. It is open source and still getting small improvements each semester.",
    cover: "kanban",
    role: "Creator & maintainer",
    timeline: "Ongoing",
    team: "Open-source contributors",
    tech: ["JavaScript", "React", "Vite", "localStorage"],
    challenge:
      "Group projects often get planned in long chat threads, so it is hard to see who is doing what. Existing tools felt heavy for a two-week class assignment.",
    approach:
      "I kept the board small: three columns, short cards, labels for subjects or deadlines, and a command menu for quick actions. Everything saves in the browser first, so it works offline during class.",
    results: [
      { value: "3 columns", label: "Backlog, in progress, and done" },
      { value: "Keyboard-first", label: "Quick actions from the command menu" },
      {
        value: "Open source",
        label: "Code and setup notes are public on GitHub",
      },
    ],
    link: "https://github.com/",
  },
];

// ────────────────────────────────────────────────────────────────────────
// 6. EDUCATION — your degrees, schools, scores, and subjects
// ────────────────────────────────────────────────────────────────────────
// Newest course first. Copy one block to add another degree or diploma.
// `coursework` is a list of subjects. Add or remove items freely.
export const education = [
  {
    period: "2023 — 2027",
    degree: "B.Tech in Computer Science & Engineering",
    school: "Central University of Jharkhand",
    location: "Ranchi, JH, India",
    score: "CGPA: 9.1 / 10",
    details:
      "Relevant coursework in data structures, algorithms, databases, operating systems, computer networks, and web development.",
    coursework: [
      "Data Structures",
      "Algorithms",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "Web Development",
      "Software Engineering",
      "Machine Learning",
      "Data Analytics",
    ],
  },
  {
    period: "2021 — 2023",
    degree: "Higher Secondary (Class XII) — Science",
    school: "AAM Childrens Academy",
    location: "Katihar, BR, India",
    score: "Percentage: 90%",
    details: "Physics, Chemistry, Mathematics, and Computer Science.",
    coursework: ["Physics", "Chemistry", "Mathematics", "Computer Science"],
  },
];

// ────────────────────────────────────────────────────────────────────────
// 6b. ACTIVITIES — co-curricular activities and positions of responsibility
// ────────────────────────────────────────────────────────────────────────
// Positions of responsibility. Copy one block to add another position.
export const responsibilities = [
  {
    period: "October 2024 — December 2025",
    role: "Co-Technical Secretary",
    organisation: "Computer Society of India (CSI) - CUJ Chapter",
    location: "Ranchi, JH, India",
    summary: "Led technical activities for the student chapter and coordinated events.",
    highlights: [
      "Organised a two-day national seminar on Cyber Security in the Age of AI and ML",
      "Coordinated technical workshops and sessions for members",
    ],
  },
  {
    period: "October 2024 — Present",
    role: "Member",
    organisation: "Computer Society of India (CSI) - CUJ Chapter",
    location: "Ranchi, JH, India",
    summary: "Active member of the student chapter and participant in its events.",
    highlights: [],
  },
];

// Co-curricular activities outside the classroom. Copy one block to add another.
export const coCurricular = [
  {
    period: "2026",
    title: "Runner-up, HackQubit-2026",
    organisation: "RVS College of Engineering & Technology, Jamshedpur",
    location: "JH",
    summary: "Secured 2nd place in a 24-hour hackathon with a working team demo.",
  },
  {
    period: "2025",
    title: "Workshop on Data Analytics & Machine Learning",
    organisation: "IIT Kharagpur",
    location: "",
    summary: "Attended a hands-on workshop on data analytics and machine learning.",
  },
  {
    period: "2024 — Present",
    title: "Campus hackathons and coding events",
    organisation: "Central University of Jharkhand",
    location: "",
    summary: "Participated in hackathons, coding contests, and club sessions.",
  },
  {
    period: "2023",
    title: "2nd position in school, CBSE Class XII",
    organisation: "AAM Childrens Academy, Katihar",
    location: "BR",
    summary: "Ranked 2nd in the school in the CBSE board examination.",
  },
];

// Short achievements, activities, or responsibilities in the lime card
// beside the education cards. Replace these with real ones.
export const achievements = [
  "Runner-up at HackQubit-2026, a 24-hour hackathon at RVS College of Engineering & Technology, Jamshedpur, JH",
  "2nd position in School in CBSE-2023 Board Examination",
  "Attended a workshop on Data Analytics and Machine Learning at IIT Kharagpur",
];

// ────────────────────────────────────────────────────────────────────────
// 7. EXPERIENCE & ACTIVITIES — internships, clubs, hackathons, volunteering
// ────────────────────────────────────────────────────────────────────────
// No internship yet? That is normal. Delete that block and keep clubs,
// hackathons, volunteering, or class projects as experience.
// Newest item first. Three or four items work best.
export const experience = [
  {
    period: "October 2024 — Present",
    role: "Member",
    company: "Computer Society of India (CSI) - CUJ Chapter",
    location: "On-site",
    type: "Activity",
    summary: "Been a member and Co-technical Secretary of the society",
    highlights: [
      "Co-Technical Secretary : October 2024 - December 2025",
      "Organised a national-level seminar: Two-day National Seminar on Cyber Security in the Age of AI and ML",
    ],
    tech: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Git-GitHub",
      "FastAPI",
      "Python",
    ],
  },
  {
    period: "May 2026 — July 2026",
    role: "Summer Research Intern",
    company: "IISER Bhopal",
    location: "On-site",
    type: "Internship",
    summary:
      "Developed an LLM-powered web platform for semantic retrieval of Geospatial Datasets. Researched dataset discovery through semantic search using Large Language Models. ",
    highlights: [
      "Built a web-app for geospatial dataset searching using React and FastAPI",
      "Integrated the web-app to the geospatial dataset repositories like Google Earth Engine, NASA Earthdata, copernicus, and USGS Earth Explorer",
      "Implemented LLM-based dataset searching",
      "Fixed layout and accessibility bugs reported by mentor",
    ],
    tech: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Git-GitHub",
      "FastAPI",
      "Python",
    ],
  },
  {
    period: "May 2025 - June 2025",
    role: "Summer Research Intern",
    company: "NIT Patna",
    location: "On-site",
    type: "Internship",
    summary:
      "Developed a model to detect the Human and AI generated text using Machine Learning and Deep Learning techniques. Worked on various models and techniques to improve the accuracy of the model. worked on other small projects related to Natural Language Processing.",
    highlights: [
      "Automated the generation of new article using LLM",
      "Worked for the mapping of transliterated code-mixed information retrieval (CMIR-2025) of English-Bengali texts",
      "Data collection and Dataset creation",
    ],
    tech: [
      "Python",
      "Machine Learning",
      "Natural Language Processing",
      "Data Collection",
      "Data Cleaning",
      "Numpy",
      "Pandas",
      "Scikit-learn",
      "Matplotlib",
    ],
  },
  {
    period: "January 2025 — April 2025",
    role: "Data Analyst Intern",
    company: "Upskill India",
    location: "Remote",
    type: "Internship",
    summary:
      "Worked to collect, organise, clean, and analyse data of colleges from various websites. Built dashboards and reports to help the team make decisions.",
    highlights: [
      "Collected and cleaned data of colleges from multiple sources",
      "Built dashboards and reports to help the team make decisions",
    ],
    tech: ["MS Excel", "PowerBI", "Data Cleaning", "Data Collection"],
  },
];

// ────────────────────────────────────────────────────────────────────────
// 8. SKILLS — the languages, tools, and subjects you are learning
// ────────────────────────────────────────────────────────────────────────
// Keep it honest: list what you have used in a class, project, or course.
// Supported icons: "Code2", "MonitorSmartphone", "Database", "PenTool",
// "Server", "Wrench". Anything else shows a sparkle icon.
export const skillGroups = [
  {
    icon: "Code2",
    title: "Languages",
    items: ["C/C++", "Python", "Java", "JavaScript", "SQL"],
  },
  {
    icon: "MonitorSmartphone",
    title: "Web development",
    items: [
      "React",
      "Tailwind CSS",
      "FastAPI",
      "Responsive design",
      "React Native",
    ],
  },
  {
    icon: "Database",
    title: "CS fundamentals",
    items: [
      "Data structures & algorithms",
      "DBMS & SQL",
      "Operating systems",
      "Computer networks",
      "Problem solving",
      "Software Engineering",
    ],
  },
  {
    icon: "Wrench",
    title: "Tools & platforms",
    items: ["Git & GitHub", "VS Code", "PowerBI", "Vercel", "Expo"],
  },
];

// Courses and certificates. Add real course name, provider, and year.
// `link` is optional. Leave it as "" if you do not have a certificate link.
export const certifications = [
  {
    title: "Supervised Machine Learning: Regression",
    issuer: "Coursera - IBM",
    year: "2025",
    link: "https://www.coursera.org/account/accomplishments/verify/O3GHSTD2TSZF",
  },
  {
    title: "Exploratory Data Analysis for Machine Learning",
    issuer: "Coursera - IBM",
    year: "2025",
    link: "https://www.coursera.org/account/accomplishments/verify/D5GBS0HVGIBX",
  },
  {
    title: "Object-Oriented Programming Specialisation",
    issuer: "Coursera - Goldsmiths, University of London",
    year: "2024",
    link: "https://www.coursera.org/account/accomplishments/specialization/QET09MJHII6S",
  },
];

// Things you want to learn next. Shown as small tags.
export const exploring = [
  "Machine learning",
  "Generative AI",
  "Open source",
  "System design",
];

// ────────────────────────────────────────────────────────────────────────
// 9. TESTIMONIALS — optional kind words from teammates, mentors, or teachers
// ────────────────────────────────────────────────────────────────────────
// Only use real quotes, and ask the person before you publish their name.
// No quotes yet? You can delete this list, or keep this section hidden
// until you have one. See docs/CONTENT.md for how to hide it.
export const testimonials = [
  {
    quote:
      "We worked together on a 24-hour hackathon. They kept the team organised, solved the trickiest bugs, and made sure we submitted a working demo on time.",
    name: "Teammate Name",
    title: "Hackathon teammate",
    company: "College hackathon",
    initials: "TN",
  },
  {
    quote:
      "They pick up new tools quickly and always ask the right questions. For our class project, they built a clean front end and explained the code to the whole team.",
    name: "Project Partner Name",
    title: "Class project partner",
    company: "Web Technologies course",
    initials: "PP",
  },
  {
    quote:
      "Their curiosity stands out. They are not afraid to try a new approach and keep improving until it works.",
    name: "Mentor Name",
    title: "Project guide",
    company: "Your College",
    initials: "MN",
  },
];

// ────────────────────────────────────────────────────────────────────────
// 10. CONTACT FORM — choices in the "What is this about?" dropdown
// ────────────────────────────────────────────────────────────────────────
// The form opens the visitor's email app. It does not send data by itself.
export const projectTypes = [
  "Internship opportunity",
  "Freelance or project work",
  "Collaboration or open source",
  'Just saying "Hi" ',
];
