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
    link: "",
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
    title: "Grand Central Resturant",
    startDate: "2024-07-25",
    endDate: "2024-07-31",
    description: "This is a CLI-based project. It is project is about the food ordering and billing system of a resturant. This project allows the customer to first select the section to order and then select the dish from that section. After selecting the dishes, the customer gets a bill including the details of customer, the total amount, the GST incured and the net amount to be paid.",
    githubLink: "https://github.com/hemantprakash2005/Food_Ordering_and_Billing_System_2.0.git",
    images: ["", "/images/ai2.png", "/images/ai3.png"],
    skills: ["Java", "Git & GitHub",]
  },
  {
    title: "Crypto Trading System",
    startDate: "2024-09-02",
    endDate: "2024-09-30",
    description: "This is a CLI-based project. In this project there is a CSV file which has been used as a transaction history of exchange from one crypto-currency to the other. This project allows the user to choose among the different options to make a bid, ask or go to other time frame.",
    githubLink: "https://github.com/hemantprakash01/portfolio",
    images: ["/images/portfolio1.png", "/images/portfolio2.png"],
    skills: ["C++", "OOPs", "Git & GitHub", "File Handling"]
  },
  
];


//skills data
export const skillsData = [
  // Programming Languages
  {
    name: "Java",
    category: "Programming Language",
    percentage: 85,
    description: "",
    uses: [
      { text: "Central University of Jharkhand", category: "Education" },
      {text: "Grand Central Resturant",category:"Project"},
      { text: "AAM Childrens Academy", category: "Education" },
      {text: "Don Bosco School", category: "Education"},
    ],
  },
  {
    name: "C/C++",
    category: "Programming Language",
    percentage: 85,
    description: "",
    uses: [
      { text: "Central university of Jharkhand", category: "Education" },
    ],
  },
  {
    name: "Python",
    category: "Programming Language",
    percentage: 75,
    uses: [
      { text: "Central University of Jharkhand", category: "Education" },
      { text: "AAM Childrens Academy", category: "Education" },
    ],
  },
  {
    name: "SQL",
    category: "Programming Language",
    percentage: 75,
    uses: [
      { text: "Central University of Jharkhand", category: "Education" },
      { text: "AAM Childrens Academy", category: "Education" },
      { text: "Don Bosco School", category: "Education" },
    ],
  },
  // Concepts
  {
    name: "Data Structures & Algorithms",
    category: "Concept",
    percentage: 75,
    uses: [
      { text: "Central University of Jharkhand", category: "Education" },      
    ],
  },
  {
    name: "Object Oriented Programming (OOP)",
    category: "Concept",
    percentage: 75,
    uses: [
      { text: "Central University of Jharkhand", category: "Education" },
      { text: "OOP Specialization", category: "Certificate" },
      
    ],
  },
  // Library
  {
    name: "NumPy",
    category: "Library",
    percentage: 75,
    uses: [
      { text: "Summer Research Intern, NITP", category: "Experinece" },
    ],
  },
  {
    name: "Matplotlib",
    category: "Library",
    percentage: 75,
    uses: [
      { text: "Summer Research Intern, NITP", category: "Experinece" },
    ],
  },
  {
    name: "Pandas",
    category: "Library",
    percentage: 75,
    uses: [
      { text: "Summer Research Intern, NITP", category: "Experinece" },
    ],
  },
  // Frameworks
  // Tools
  {
    name: "PowewrBI",
    category: "Tools",
    uses: [
      { text: "Data Analyst Intern", category: "Experience" },
    ],
  },
  {
    name: "Microsoft Excel",
    category: "Tools",
    uses: [
      { text: "Data Analyst Intern", category: "Experience" },
    ],
  },
  {
    name: "Git & GitHub",
    category: "Tools",
    uses: [
      { text: "Central University of Jharkhand", category: "Education" },
    ],
  },
  // Soft Skills
  {
    name: "Leadership",
    category: "Soft Skills",
    uses: [
      { text: "Central University of Jharkhand", category: "Education" },
      { text: "AAM Childrens Academy", category: "Education" },
      { text: "Don Bosco School", category: "Education" },
    ],
  },
  
  // Other Skills
  {
    name: "Data Collection",
    category: "Other Skills",
    uses: [
      { text: "Summer Research Intern, NITP", category: "Experinece" },
      { text: "Data Analyst Intern", category: "Experience" },
    ],
  },
  {
    name: "Data Cleaning",
    category: "Other Skills",
    uses: [
      { text: "Summer Research Intern, NITP", category: "Experinece" },
      { text: "Data Analyst Intern", category: "Experience" },
    ],
  },
  {
    name: "Data Analytics",
    category: "Other Skills",
    uses: [
      { text: "Data Analytics Workshop", category: "Certificate" },
    ],
  },
  {
    name: "Dialouge Writing",
    category: "Other Skills",
    uses: [
      { text: "Central Univeristy of Jharkhand", category: "Education" },
    ],
  },
];