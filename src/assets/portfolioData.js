// education imports
import cujLogo from '../assets/Education/Central_University_of_Jharkhand_logo.png';
import aamcaLogo from '../assets/Education/AAMCAlogo.png'
import dbskLogo from '../assets/Education/dbskLogo.png'

//experience imports
import csiLogo from '../assets/Experience/csi_logo.png';
import Up2skillsLogo from '../assets/Experience/Up2skills/Up2skillsLogo.png'
import nitpLogo from '../assets/Experience/NITP/nitpLogo.png'

//nitp internship imports
import nitpCompletionCertificate from "./Experience/NITP/CompletionCertificate.jpg"
import nitpReport1stPage from "./Experience/NITP/Report1stPage.jpg"
import nitpLastDay from "./Experience/NITP/20250630_181250.jpg"



//education data
export const educationData = 
[
  {
    institute: "Central University of Jharkhand, Ranchi",
    logo: cujLogo,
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
    institute: "A.A.M. Childrens' Academy",
    logo: aamcaLogo,
    degree: "Intermmediate of Science",
    duration: "2021 - 2023",
    grades: "Percentage: 90.40%",
    keyConcepts: ["Physics", "Chemistry", "Mathematics","Computer Science"],
    skills: ["Python Programming","SQL"],
    cocurricular: [
      "2nd Rank in school CBSE 12th Examination",
    ],
    responsibilities: [
      "House Captain",
    ],
    link: "https://www.example-school.com",
  },
  {
    institute: "Don Bosco School, Katihar",
    logo: dbskLogo,
    degree: "Matriculation",
    duration: "2011 - 2021",
    grades: "Percentage: 97.40%",
    keyConcepts: ["Physics", "Chemistry", "Mathematics","Computer Science"],
    skills: ["Java Programming","SQL"],
    cocurricular: [
      "2nd Rank in school ICSE 10th Examination",
    ],
    responsibilities: [
      "House Captain",
    ],
    link: "https://www.example-school.com",
  },
];


//experience data
export const experiences = [
  {
    startDate: '2024-10-01',
    endDate: 'Present',
    title: 'Co-Technical Secretary',
    company: 'Computer Society of India, Stu. Branch, CSI-CUJ',
    companyUrl: '',
    companyLogo: csiLogo,
    description: <p>
                    • Two-days National Seminar on Cyber Security in the age of AI and ML, the event was organised by CSI-CUJ Student Branch
                    <br/>• Created and manitained CSI-CUJ website.
                </p>,
    workImages: [
      { src: '/images/research-ml.jpg', caption: 'AI Research Experimentation' },
      { src: '/images/research-ml.jpg', caption: 'AI Research Experimentation' },
      { src: '/images/research-ml.jpg', caption: 'AI Research Experimentation' },
      { src: '/images/research-ml.jpg', caption: 'AI Research Experimentation' }
      ],
    location: 'On-site',
    type: 'Part-time',
    skills: ['Python', 'Pandas', 'Data Analysis', 'Machine Learning'],
    textAlign: 'left',
  },
  {
    startDate: '2025-05-15',
    endDate: '2025-06-30',
    title: 'Summer Research Intern',
    company: 'National Institute of Technology, Patna',
    companyUrl: 'https://csi-india.org',
    companyLogo: nitpLogo,
    description: <p>
                    <b>Domain : </b> Machine Learning<br/>
                    <br/><b>Major Project : </b> Detection of Human vs. AI Generated Texts<br/>
                    <br/><b>Other Projects : </b>
                    <br/>&emsp;• Automated Generation of News Articles using LLMs based on its headline
                    <br/>&emsp;• Mapping the Code-Mixed English-Bengali sentences
                </p>,
    workImages: [
      { src: nitpCompletionCertificate, caption: 'Internship Completion Certificate' },
      { src: nitpReport1stPage, caption: 'First Page of the Report' },
      { src:nitpLastDay, caption:"Last day in NITP" },
      { src: '/images/research-ml.jpg', caption: 'AI Research Experimentation' }
      ],
    location: 'On-site',
    type: 'Internship',
    skills: ["Python","Pandas","Matplotlib","NumPy","Data Collection"],
    textAlign: 'left',
  },
  {
    startDate: '2025-01-14',
    endDate: '2025-04-14',
    title: 'Data Analyst',
    company: 'UptoSkills',
    companyUrl: 'https://xyzcorp.com',
    companyLogo: Up2skillsLogo,
    description: <p>
                    • Collected data of colleges and educational institutes of various locations
                    <br/>• Created Dashboard of the colleges
                    <br/>• Cleaned the raw data and performed analysis and made it usable
                </p>,
    workImages: [
      { src: '/images/xyz-work1.jpg', caption: 'Dashboard UI' },
      { src: '/images/xyz-work2.jpg', caption: 'Login Screen Redesign' },
      { src: '/images/xyz-work3.jpg', caption: 'Component Library' },
    ],
    location: 'Work Frome Home(WFH)',
    type: 'Internship',
    skills: ["Microsoft Excel","Power BI","Data Collection","Data Cleaning"],
    textAlign: 'left',
  },
];



//Projects data
export const projects = [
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