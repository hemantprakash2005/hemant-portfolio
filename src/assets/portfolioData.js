//education data
export const educationData = 
[
  {
    institute: "Central University of Jharkhand",
    logo: "/images/cuj_logo.png",
    degree: "Integrated B.Tech-M.Tech in Computer Science & Engineering",
    duration: "2023 - 2028",
    grades: "CGPA: 9.31 / 10 (till 4th semenster)",
    keyConcepts: ["Data Structures", "Algorithms", "DBMS", "Operating Systems"],
    skills: ["C++", "Java", "Python", "Git", "Problem Solving"],
    cocurricular: ["Hackathon Participation","Technical Quiz Winner","Workshop on Cloud Computing",],
    responsibilities: [
        "Team Leader - Hackathon",
        "Member - Coding Club",
      ],
    link: "https://www.cuj.ac.in/",
  },
    {
      institute: "XYZ Senior Secondary School",
      logo: "/images/school_logo.png",
      degree: "Senior Secondary (Science)",
      duration: "2021 - 2023",
      grades: "Percentage: 92%",
      keyConcepts: ["Physics", "Chemistry", "Mathematics"],
      skills: ["Analytical Thinking", "Time Management", "Research Skills"],
      cocurricular: [
        "State-level Science Exhibition",
        "Math Olympiad Winner",
      ],
      responsibilities: [
        "School Prefect",
        "Science Club Secretary",
      ],
      link: "https://www.example-school.com",
    },
  ];

//experience data
export const experiences = [
  {
    startDate: '2021-06-01',
    endDate: '2021-08-15',
    title: 'Frontend Developer Intern',
    company: 'XYZ Corp',
    companyUrl: 'https://xyzcorp.com',
    companyLogo: '/images/xyz-logo.png',
    description: 'Worked on React components and enhanced website performance by optimizing lazy loading, reducing bundle size.',
    workImages: [
      { src: '/images/xyz-work1.jpg', caption: 'Dashboard UI' },
      { src: '/images/xyz-work2.jpg', caption: 'Login Screen Redesign' },
      { src: '/images/xyz-work3.jpg', caption: 'Component Library' },
    ],
    location: 'Remote',
    type: 'Internship',
    skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Performance Optimization'],
    textAlign: 'right',
  },
  {
    startDate: '2022-09-01',
    endDate: '2023-06-01',
    title: 'CSI CUJ Lead',
    company: 'Computer Society of India, CUJ',
    companyUrl: 'https://csi-india.org',
    companyLogo: '/images/csi-logo.png',
    description: 'Organized workshops, led student tech teams, and built platforms for student developer communities.',
    workImages: [
      { src: '/images/csi-event.jpg', caption: 'CSI Annual Event' },
      { src: '/images/csi-meet.jpg', caption: 'Team Meet' },
    ],
    location: 'On-site',
    type: 'Part-time',
    skills: ['Team Leadership', 'Event Management', 'Web Development'],
    textAlign: 'left',
  },
  {
    startDate: '2023-12-01',
    endDate: '2024-06-30',
    title: 'Data Analyst Intern',
    company: 'Central University of Jammu',
    companyUrl: 'https://cujammu.ac.in',
    companyLogo: '/images/university-logo.png',
    description: 'Contributed to an AI research paper and managed large-scale dataset preprocessing and model evaluation.',
    workImages: [
      { src: '/images/research-ml.jpg', caption: 'AI Research Experimentation' },
    ],
    location: 'On-site',
    type: 'Internship',
    skills: ['Python', 'Pandas', 'Data Analysis', 'Machine Learning'],
    textAlign: 'right',
  },
];
//Projects data
export const projects = [
  // ... your projects array remains the same
  {
    title: "AI Text Detector",
    startDate: "2025-02-01",
    endDate: "2025-03-10",
    description: "Built a system to differentiate AI-generated and human-written text using transformer models.",
    githubLink: "https://github.com/hemantprakash01/AI-Text-Detector",
    images: ["/images/ai1.png", "/images/ai2.png", "/images/ai3.png"],
    skills: ["React", "Python", "Transformers", "HuggingFace"]
  },
  {
    title: "Portfolio Website",
    startDate: "2025-07-01",
    endDate: "2025-08-05",
    description: "Developed a responsive personal portfolio using React, Vite, and Tailwind CSS.",
    githubLink: "https://github.com/hemantprakash01/portfolio",
    images: ["/images/portfolio1.png", "/images/portfolio2.png"],
    skills: ["React", "Tailwind CSS", "Vite", "GitHub"]
  },
  {
    title: "CSI Member Portal",
    startDate: "2025-03-01",
    endDate: "2025-03-28",
    description: "Built a dashboard to visualize CSI student data using React and CSV parsing.",
    githubLink: "https://github.com/hemantprakash01/csi-dashboard",
    images: ["/images/csi1.png", "/images/csi2.png"],
    skills: ["React", "JavaScript", "CSV", "Data Visualization"]
  },
  {
    title: "Student Result Analyzer",
    startDate: "2025-04-10",
    endDate: "2025-04-30",
    description: "Created a tool to analyze student results and display statistics.",
    githubLink: "https://github.com/hemantprakash01/result-analyzer",
    images: ["/images/result1.png", "/images/result2.png"],
    skills: ["React", "Charts.js", "CSV"]
  },
  {
    title: "Library Management System",
    startDate: "2024-11-01",
    endDate: "2024-12-01",
    description: "Designed a simple library management system using Java and MySQL.",
    githubLink: "https://github.com/hemantprakash01/library-system",
    images: ["/images/library1.png", "/images/library2.png"],
    skills: ["Java", "MySQL", "JDBC"]
  },
];

//skills data
export const skillsData = [
  {
    name: 'Frontend Development',
    percentage: 85,
    icon: '/images/frontend-icon.png',
    category: 'Frameworks',
    uses: [
      'Portfolio Website (Project)',
      'Student Community Platform (Project)',
      'Event Management Dashboard (Project)',
      'Landing Pages (Project)',
      'Admin Panel (Project)'
    ]
  },
  {
    name: 'Backend Development',
    percentage: 75,
    icon: '/images/backend-icon.png',
    category: 'Frameworks',
    uses: [
      'REST API Development (Project)',
      'User Authentication System (Project)',
      'Event Booking Backend (Project)',
      'Database Management (Experience)'
    ]
  },
  {
    name: 'Data Analysis',
    percentage: 80,
    icon: '/images/data-icon.png',
    category: 'Other Skills',
    uses: [
      'AI Research Dataset Preprocessing (Experience)',
      'Data Cleaning (Experience)',
      'Model Evaluation (Project)',
      'Visualization Dashboards (Project)'
    ]
  },
  {
    name: 'C++',
    percentage: 90,
    icon: '/images/programming-icon.png',
    category: 'Programming Languages',
    uses: [
      'Problem Solving (Experience)',
      'Competitive Coding (Experience)'
    ]
  },
  {
    name: 'Python',
    percentage: 85,
    icon: '/images/programming-icon.png',
    category: 'Programming Languages',
    uses: [
      'Scripting (Experience)',
      'Data Automation (Project)',
      'Machine Learning (Project)'
    ]
  },
  {
    name: 'Tools & Platforms',
    percentage: 70,
    icon: '/images/tools-icon.png',
    category: 'Tools',
    uses: [
      'GitHub Collaboration (Experience)',
      'VS Code Development (Experience)',
      'Postman API Testing (Experience)',
      'MySQL Database Work (Experience)'
    ]
  }
];