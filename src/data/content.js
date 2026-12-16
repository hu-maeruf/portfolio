export const profile = {
  name: "Huzaifa Mohammedsalih Ligsu",
  logo: "<dev/>",
  title: "Aspiring Software Engineer | Backend Development Enthusiast",
  intro:
    "Second-year Computer Science student building backend systems and AI-powered applications with Node.js, FastAPI and PostgreSQL.",
  objective:
    "I am an aspiring Software Engineer with a strong interest in backend development and AI-powered applications. I enjoy building practical software, working with APIs and databases, and exploring how different technologies come together to solve real-world problems. My goal is to continuously improve my engineering skills and develop reliable, scalable applications.",
  email: "huzaifamaeruf@gmail.com",
  github: "https://github.com/hu-maeruf",
  linkedin: "https://www.linkedin.com/in/huzaifa-mohammedsalih-ligsu-7189ba42b",
  cv: "/cv.pdf",
};

export const about = [
  "I am a second-year Computer Science student from Ethiopia, currently studying in Malaysia.",
  "I started learning JavaScript about two years ago and have since explored frontend development, backend development, databases and AI integration. I want to become a Backend Software Engineer, while understanding full-stack development and how AI can be used in practical applications.",
  "I learn by building projects, solving problems and finding out how software works internally. My aim is to become an independent developer who can design, build, test and maintain applications.",
];

export const skillGroups = [
  {
    title: "Programming Languages",
    icon: "Code",
    items: [
      { name: "JavaScript" },
      { name: "Python" },
      { name: "Java" },
      { name: "C" },
    ],
  },
  {
    title: "Frontend Development",
    icon: "Layout",
    items: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "JavaScript" },
      { name: "React" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    title: "Backend Development",
    icon: "Server",
    items: [{ name: "Node.js" }, { name: "Express.js" }, { name: "FastAPI" }],
  },
  {
    title: "Databases",
    icon: "Database",
    items: [
      { name: "PostgreSQL" },
      { name: "SQL" },
      { name: "Relationships and joins" },
      { name: "Indexing" },
      { name: "Transactions" },
      { name: "Database design" },
    ],
  },
  {
    title: "Tools and Platforms",
    icon: "Wrench",
    items: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "GitHub REST API" },
    ],
  },
];

export const interests = [
  "Backend Engineering",
  "AI Integration",
  "Full-Stack Development",
  "Software Architecture",
  "Database Engineering",
];

export const projects = [
  {
    title: "GSoC Repository Explorer",
    badge: "Personal project",
    tags: ["React", "Tailwind CSS", "HTML", "GitHub REST API"],
    description:
      "A web application that helps Google Summer of Code contributors discover actively maintained repositories from GitHub organizations.",
    points: [
      "Integrated the GitHub REST API to retrieve organization details and repository information.",
      "Retrieved API rate-limit information.",
      "Built interactive, reusable React components.",
      "Designed an interface that makes repository discovery easier.",
    ],
    github: "https://github.com/hu-maeruf/Open-Source-Explorer",
    demo: "https://hu-maeruf.github.io/Open-Source-Explorer/",
    image: "/projects/gsoc-explorer.png",
  },
  {
    title: "LocalLink: AI-Powered Translation Chat",
    badge: "Team hackathon project",
    tags: [
      "Python",
      "FastAPI",
      "JavaScript",
      "HTML",
      "CSS",
      "AI Translation API",
    ],
    description:
      "Built with teammates at a hackathon: a chat application that lets two people talk across languages in a shared private conversation.",
    points: [
      "Private two-person conversations through invitation codes, links and QR codes.",
      "Supports 13 languages with context-aware translations.",
      "Offers translation explanations and suggested replies when available.",
      "FastAPI backend connected to the frontend through API calls; polling retrieves conversation updates.",
    ],
    experience:
      "My experience: collaborating in a team, working through the end-to-end workflow, and practising FastAPI, frontend/backend integration and AI API integration.",
    github: "https://github.com/hu-maeruf/LocalLink",
    demo: "https://local-link-maeruf.vercel.app/",
    image: "/projects/local-link.png",
  },
  {
    title: "Inventory Management System",
    badge: "In development",
    tags: ["JavaScript", "Node.js", "Express.js", "PostgreSQL"],
    description:
      "A personal project to strengthen my backend engineering skills by designing and implementing a full backend application.",
    points: [
      "RESTful API development and database design with relationships.",
      "Authentication and authorization.",
      "Product and category management.",
      "Stock-in and stock-out operations with inventory transaction history.",
      "Input validation, error handling, and database consistency through transactions.",
    ],
    github: "https://github.com/hu-maeruf/StockFlow-List",
  },
];

export const achievements = [
  {
    title: "ILMU AI Hackathon",
    points: [
      "Participated in a team-based AI hackathon.",
      "Collaborated with teammates to build LocalLink, an AI-powered translation chat application.",
      "Gained practical experience in AI integration and collaborative software development.",
    ],
  },
  {
    title: "SCI Code Arena & Expo 2026: 5th Place",
    points: [
      "University-organized programming competition hosted on HackerRank.",
      "Competed in a two-member team and placed 5th among participating teams.",
      "Applied programming, problem-solving and teamwork under time constraints.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Computer Science",
  institution: "Albukhary International University",
  location: "Malaysia",
  level: "Second-year student",
};
