import portrait from "../../fp alfin.png";

/** Public facts supplied by the owner in the completed portfolio intake. */
export const profile = {
  name: "Alfin Syawalan",
  title: "Software Engineer",
  location: "Bandung, Indonesia",
  tagline:
    "Building practical software, exploring intelligent systems, and turning data into useful solutions.",
  introduction:
    "I'm Alfin, a Telecommunications Systems undergraduate focused on software engineering. My projects span web applications, AI-assisted workflows, and machine learning. I currently work with the Netmonk team at Telkom Indonesia as a Project Manager Intern.",
  aboutLead:
    "I'm Alfin — an aspiring Software Engineer who enjoys building functional applications, experimenting with AI, and using data to solve real problems.",
  about: [
    "I study Telecommunications Systems at Universitas Pendidikan Indonesia. My interests bring together web development, machine learning, data analytics, and the networking and embedded systems behind them.",
    "At Telkom Indonesia's Netmonk team, I serve as a Project Manager Intern, contributing to product workflows, analytics features, dashboard testing, and technical issue investigation. Previously, at Perum Perhutani, I worked on Forsight, a media-monitoring and sentiment-analysis system, and a collection of news portal websites, alongside IT infrastructure support.",
    "I like following a problem through: understanding the requirements, investigating the code or data, building a solution, and checking how it behaves. I'm working toward a career in software engineering while developing my skills in AI-driven applications and data-informed systems.",
  ],
  focus: ["Software Engineering", "AI Engineering", "Data Analytics"],
  photo: portrait,
  photoAlt: "Alfin Syawalan wearing a navy blazer with his arms folded",
  email: "alfinsyawalan086@gmail.com",
  social: {
    linkedin: "https://www.linkedin.com/in/alfin-syawalan-9966a2294/",
    github: "https://github.com/alfinsya",
  },
  siteUrl: null as string | null,
};

export const seo = {
  title: "Alfin Syawalan — Software Engineer | AI & Data Analytics",
  shareTitle: "Alfin Syawalan | Software Engineer",
  description:
    "Explore the portfolio of Alfin Syawalan, an aspiring Software Engineer and Telecommunications Systems undergraduate with hands-on projects in web development, AI, machine learning, and data analytics. Discover projects, technical skills, and professional experience at Telkom Indonesia and Perum Perhutani.",
  keywords: [
    "Alfin Syawalan",
    "software engineer portfolio",
    "software developer",
    "web development",
    "JavaScript",
    "React",
    "Python",
    "AI engineering",
    "machine learning",
    "data analytics",
    "NLP",
    "Telkom Indonesia",
    "Netmonk",
    "Perum Perhutani",
    "Universitas Pendidikan Indonesia",
  ],
};

export const navigation = [
  { label: "Work", href: "/#work", index: "01" },
  { label: "About", href: "/#about", index: "02" },
  { label: "Expertise", href: "/#expertise", index: "03" },
  { label: "Experience", href: "/#experience", index: "04" },
  { label: "Recognition", href: "/#recognition", index: "05" },
  { label: "Contact", href: "/#contact", index: "06" },
];

export const expertise = [
  {
    number: "01",
    icon: "code",
    title: "Software Engineering & Web Development",
    description: "Build useful applications and investigate how they behave.",
    skills: [
      "JavaScript",
      "React.js",
      "HTML / CSS",
      "Python",
      "Java",
      "Arduino C/C++",
      "Full-Stack Web Development",
      "API / Data Integration",
      "Debugging & Testing",
    ],
  },
  {
    number: "02",
    icon: "workflow",
    title: "AI & Intelligent Applications",
    description:
      "Prototype machine-learning solutions and AI-assisted product workflows.",
    skills: [
      "AI-Assisted Analytics",
      "Analytical Workflow Design",
      "Sentiment Analysis / NLP",
      "InSet Lexicon",
      "Human-in-the-Loop Review",
    ],
  },
  {
    number: "03",
    icon: "chart",
    title: "Data Analytics & Machine Learning",
    description:
      "Explore data, evaluate models, and turn findings into practical insights.",
    skills: [
      "SQL",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Exploratory Data Analysis",
      "Data Profiling",
      "Classification & Regression",
      "Model Evaluation",
      "Data Visualization",
      "User Behavior Analysis",
      "Product Analytics",
      "Interactive Dashboards",
      "KPI Monitoring",
      "Business Intelligence",
      "Microsoft Excel",
    ],
  },
  {
    number: "04",
    icon: "database",
    title: "Databases, APIs & Data Sources",
    description:
      "Work with structured data, integrations, and query-driven applications.",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "BigQuery",
      "Google Analytics 4 (GA4)",
      "MongoDB Aggregation",
      "YouTube Data API",
    ],
  },
  {
    number: "05",
    icon: "terminal",
    title: "Development Tools & Workflow",
    description: "Write, test, debug, version, and collaborate on software.",
    skills: [
      "Git",
      "GitLab",
      "VS Code",
      "Codex",
      "Requirements Analysis",
      "Agile / Scrum Support",
      "Sprint Review",
      "Technical Documentation",
    ],
  },
  {
    number: "06",
    icon: "cloud",
    title: "Cloud & Infrastructure",
    description:
      "Hands-on labs and fundamentals; a developing part of my toolkit.",
    skills: [
      "Google Cloud Labs",
      "Cloud Shell",
      "gcloud CLI",
      "Compute Engine",
      "Load Balancing Labs",
      "AWS Fundamentals",
    ],
  },
  {
    number: "07",
    icon: "circuit",
    title: "Networking & IoT",
    description:
      "Connect software with networks, sensors, and physical systems.",
    skills: [
      "Cisco Packet Tracer",
      "LAN & Routing",
      "Fiber-Optic Splicing & Testing",
      "Arduino Uno",
      "ESP32",
      "Sensor Integration",
    ],
  },
] as const;

export const experiences = [
  {
    company: "PT Telkom Indonesia — Netmonk",
    role: "Project Manager Intern",
    period: "Aug 2026 — Present",
    current: true,
    description:
      "Support sprint planning, requirements discussions, progress tracking, and Sprint Review reporting for an analytics product team. Contribute to Web Analytics data-source and dashboard workflows, MONA monitoring, AI Insight Builder iteration, testing, and technical issue investigation.",
  },
  {
    company: "Perum Perhutani — West Java & Banten Regional Division",
    role: "IT Infrastructure & Digital Systems Intern",
    period: "Jan — Jun 2026",
    current: false,
    description:
      "Worked on Forsight, a media-monitoring and sentiment-analysis system, and contributed to 35 news portal websites. Supported network and computer troubleshooting, IT maintenance, and audiovisual equipment.",
  },
  {
    company: "Telkom Purwakarta / TETA",
    role: "Business Service Intern",
    period: "Jan 2026",
    current: false,
    description:
      "Validated and analyzed sales-related data in Microsoft Excel for reporting. Researched potential customers and market opportunities, maintained customer information, and supported business visits and operational reporting.",
  },
  {
    company:
      "SDIT Cendekia — Digital Literacy & Computational Thinking Program",
    role: "Community Service Program Facilitator",
    period: "Jul — Dec 2025",
    current: false,
    description:
      "Facilitated introductory digital literacy and computational thinking sessions for grade-5 students. Used Scratch activities and an Arduino robot-car demonstration to explain programming, and supported teaching materials and learning evaluation.",
  },
];
