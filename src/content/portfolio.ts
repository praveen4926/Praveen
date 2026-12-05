import profilePhoto from "@/assets/profile.webp.asset.json";
import resumeFile from "@/assets/resume.pdf.asset.json";

// Single source of truth for every piece of portfolio content.
// A link left as null is shown switched off instead of as a broken link.

export const profile = {
  name: "Paturi Praveen Kumar",
  logo: "PK.dev",
  initials: "PK",
  title: "Aspiring Software Developer",
  specialization: "Backend Development | Java Full Stack Development",
  education: "B.Tech in Information Technology",
  college: "Usha Rama College of Engineering and Technology",
  graduationYear: 2027,
  email: "pathuripraveen50@gmail.com",
  phone: "+91 9032325926",
  phoneHref: "tel:+919032325926",
  linkedinUrl: "https://www.linkedin.com/in/praveen-kumar-paturi-4730733b7/" as string | null,
  githubUrl: "https://github.com/praveen4926" as string | null,
  resumeUrl: resumeFile.url as string | null,
  photoUrl: profilePhoto.url as string | null,
  tagline: "Building reliable backends, efficient APIs, and meaningful software solutions.",
  intro:
    "I'm an Information Technology undergraduate passionate about software development, backend engineering, and solving real-world problems through Java, Python, and modern technologies.",
  roles: [
    "Aspiring Software Developer",
    "Backend Development Enthusiast",
    "Java Full Stack Developer Intern",
    "Python Developer",
    "Information Technology Student",
  ],
};

export const seo = {
  title: "Paturi Praveen Kumar | Aspiring Software Developer & IT Student",
  description:
    "Explore the portfolio of Paturi Praveen Kumar, an Information Technology student with hands-on experience in Java, Python, Spring Boot, REST APIs, backend development, and database management.",
  keywords:
    "Paturi Praveen Kumar, Software Developer Portfolio, Java Developer, Python Developer, Backend Developer, Spring Boot Developer, Information Technology Student, Entry-Level Software Developer, APIWatch",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export const heroTech = ["Java", "Python", "Spring Boot", "MySQL", "GitHub"];

export const stats = [
  { value: 2, label: "Internships" },
  { value: 2, label: "Technical Projects" },
  { value: 4, label: "Certification & Training Entries" },
  { value: 2027, label: "Expected Graduation" },
];

export const aboutParagraphs = [
  "I am a B.Tech Information Technology student at Usha Rama College of Engineering and Technology with hands-on experience in Java, Python, Spring Boot, REST APIs, and SQL.",
  "My interests lie in backend development, database management, and software engineering. Through virtual internships and academic projects, I have developed practical experience in building applications, implementing CRUD operations, working with databases, and exploring full stack development.",
  "I also possess foundational knowledge of cloud computing, artificial intelligence, machine learning, and data engineering. I enjoy learning new technologies, solving technical challenges, and collaborating with others.",
  "I am currently seeking an entry-level software development opportunity where I can apply my technical knowledge, contribute to meaningful projects, and continue growing as a software developer.",
];

export const highlights = [
  {
    icon: "server",
    title: "Backend Development",
    text: "Building backend functionality using Java, Python, Spring Boot, and Flask.",
  },
  {
    icon: "database",
    title: "Database Management",
    text: "Working with MySQL, SQLite, SQL, and persistent data storage.",
  },
  {
    icon: "puzzle",
    title: "Problem Solving",
    text: "Applying data structures, object-oriented programming, and logical thinking.",
  },
  {
    icon: "rocket",
    title: "Continuous Learning",
    text: "Exploring cloud computing, data engineering, AI, and machine learning.",
  },
] as const;

export const education = [
  {
    degree: "B.Tech – Information Technology",
    institution: "Usha Rama College of Engineering and Technology",
    duration: "2023–2027" as string | null,
    performance: "68% (Current)",
    status: "Pursuing",
    description:
      "Developing knowledge of software engineering, programming, data structures, database management, and information technology fundamentals." as
        | string
        | null,
  },
  {
    degree: "Intermediate – Class XII",
    institution: "Navapraharsha College",
    duration: null,
    performance: "85%",
    status: "Completed",
    description: null,
  },
  {
    degree: "SSC – Class X",
    institution: "FR. Bianchi EM High School",
    duration: null,
    performance: "78%",
    status: "Completed",
    description: null,
  },
];

export const experience = [
  {
    role: "Java Full Stack Developer Intern",
    organization: "Virtual Internship",
    duration: "October 2025 – December 2025",
    length: "3 Months",
    points: [
      "Applied Java, object-oriented programming, Collections, and exception handling concepts.",
      "Gained hands-on experience with Spring Boot, Hibernate, REST APIs, and database connectivity.",
      "Practiced CRUD operations and frontend development.",
      "Worked with application validation and debugging.",
      "Practiced Git and GitHub development workflows.",
    ],
    tech: ["Java", "Spring Boot", "Hibernate", "REST APIs", "CRUD", "Git", "GitHub"],
  },
  {
    role: "AI/ML Virtual Intern",
    organization: "AICTE EduSkills",
    duration: "April 2025 – June 2025",
    length: "3 Months",
    points: [
      "Completed structured training in Artificial Intelligence and Machine Learning.",
      "Used Python-based tools to explore machine learning workflows.",
      "Explored data-driven problem-solving approaches.",
      "Developed foundational understanding of AI and ML concepts.",
    ],
    tech: ["Python", "Artificial Intelligence", "Machine Learning"],
  },
];

export const skillCategories = [
  { id: "languages", name: "Programming Languages", items: ["Java", "Python"] },
  { id: "web", name: "Web Technologies", items: ["HTML", "CSS", "JavaScript"] },
  { id: "frameworks", name: "Frameworks", items: ["Spring Boot", "Spring", "Hibernate", "Flask"] },
  { id: "databases", name: "Databases", items: ["MySQL", "SQLite", "SQL"] },
  {
    id: "fundamentals",
    name: "Computer Science Fundamentals",
    items: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
      "REST APIs",
      "CRUD Operations",
    ],
  },
  { id: "tools", name: "Development Tools", items: ["Git", "GitHub", "Visual Studio Code", "MS Office"] },
  {
    id: "foundational",
    name: "Foundational Knowledge",
    items: ["Cloud Computing", "Data Engineering", "Artificial Intelligence", "Machine Learning"],
  },
  { id: "soft", name: "Soft Skills", items: ["Communication", "Teamwork", "Problem Solving"] },
];

export type Project = {
  id: "apiwatch" | "student-results";
  number: string;
  title: string;
  category: string;
  tech: string[];
  description: string;
  features: string[];
  outcome: string;
  previewNote: string;
  repoUrl: string | null;
  demoUrl: string | null;
  hasDemo: boolean;
  screenshotUrl: string | null;
};

export const projects: Project[] = [
  {
    id: "apiwatch",
    number: "01",
    title: "APIWatch – API Monitoring Dashboard",
    category: "Backend Development / Web Application",
    tech: ["Python", "Flask", "SQLite"],
    description:
      "APIWatch is an API monitoring dashboard developed to track API health, status, and response time. The application uses Flask for backend functionality and SQLite for data storage, providing a centralized approach to monitoring key API indicators.",
    features: [
      "API health monitoring",
      "API status tracking",
      "Response time monitoring",
      "Flask-based backend functionality",
      "SQLite database integration",
      "Centralized dashboard interface",
    ],
    outcome:
      "Developed a functional dashboard for monitoring three important API indicators while applying backend development and database management concepts.",
    previewNote: "Concept preview — not an actual screenshot",
    repoUrl: null,
    demoUrl: null,
    hasDemo: true,
    screenshotUrl: null,
  },
  {
    id: "student-results",
    number: "02",
    title: "Student Result Management System",
    category: "Python Application",
    tech: ["Python", "File Handling"],
    description:
      "A Python-based application designed to manage student records and calculate academic grades. The system uses file handling to support persistent storage and retrieval of student information.",
    features: [
      "Student record management",
      "Academic grade calculation",
      "File-based data storage",
      "Retrieval of saved student records",
      "Python-based application logic",
    ],
    outcome:
      "Implemented a student result management application while strengthening Python programming and persistent data handling skills.",
    previewNote: "Illustration only — the application has no graphical interface shown here",
    repoUrl: null,
    demoUrl: null,
    hasDemo: false,
    screenshotUrl: null,
  },
];

export const certifications = [
  {
    organization: "Databricks",
    kind: "Credential",
    title: "Databricks Fundamentals Certification",
    category: "Data Engineering Fundamentals",
    topics: [] as string[],
    credentialUrl: null as string | null,
  },
  {
    organization: "Snowflake",
    kind: "Credential",
    title: "Snowflake Hands-On Essentials – Data Warehousing Workshop",
    category: "Data Warehousing",
    topics: [],
    credentialUrl: null,
  },
  {
    organization: "Amazon Web Services",
    kind: "Training",
    title: "AWS Cloud Practitioner Essentials",
    category: "Cloud Computing Fundamentals",
    topics: [],
    credentialUrl: null,
  },
  {
    organization: "Microsoft Learn",
    kind: "Training",
    title: "Three Microsoft Learn training modules",
    category: "Data Analytics and Database Technologies",
    topics: ["Microsoft Fabric semantic models", "SQL programmability", "Database objects"],
    credentialUrl: null,
  },
];

export const achievements = [
  {
    icon: "trophy",
    title: "Poster Presentation Award",
    text: "Received an award for excellence in a college-level Poster Presentation competition.",
  },
  {
    icon: "code",
    title: "Hackathon Participation",
    text: "Participated in hackathons, exploring technical challenges and collaborative problem-solving.",
  },
  {
    icon: "presentation",
    title: "Coding Tests",
    text: "Participated in coding tests to develop and apply programming and problem-solving skills.",
  },
] as const;

export const contactMessage =
  "I'm currently seeking entry-level software development opportunities and am interested in connecting with recruiters, developers, and technology professionals. Feel free to reach out regarding career opportunities, technical collaborations, or professional networking.";
