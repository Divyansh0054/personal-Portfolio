// ──────────────────────────────────────────────────────────────────────────
// All editable content lives here. Update this file to update the site.
// ──────────────────────────────────────────────────────────────────────────

export const profile = {
  name: "Divyansh Sharma",
  roles: [
    "Software Development Engineer",
    "Full Stack Developer",
    "Backend Engineer",
  ],
  tagline:
    "Final-year CS student at VIT Vellore building scalable backend systems and full-stack applications — from REST APIs to cloud-deployed MERN apps on AWS.",
  location: "Vellore, Tamil Nadu, India",
  email: "sharma.divyansh2005@gmail.com",
  resumeUrl: "/resume.pdf", // replace public/resume.pdf with your actual resume
  socials: {
    github: "https://github.com/divyansh0054",
    linkedin: "https://www.linkedin.com/in/divyansh-sharma-6a9651290",
    instagram: "https://instagram.com/_divyansharma._",
  },
  // Used for GitHub stats embed — confirm this is correct.
  githubUsername: "divyansh0054",
  // Used for LeetCode stats embed — update to your real handle.
  leetcodeUsername: "divyansh0054",
};

export const education = {
  degree: "B.Tech, Computer Science & Engineering (Core)",
  school: "VIT Vellore",
  focus: "C++ · DSA · MERN · AWS",
  status: "Final Year Student",
  graduation: "2027",
};

export const experience = [
  {
    id: "smartbridge",
    role: "Machine Learning Intern",
    org: "SmartBridge",
    period: "2025",
    summary:
      "Worked on applied ML pipelines — data preprocessing, model training and evaluation — translating research notebooks into reusable, testable code.",
    points: [
      "Built and evaluated classification models on real-world structured data",
      "Engineered features and ran systematic experiments to improve model accuracy",
      "Collaborated in an agile team using Git for version control and code review",
    ],
    stack: ["Python", "Machine Learning", "Git"],
  },
  // {
  //   id: "iste",
  //   role: "Web Developer",
  //   org: "ISTE VIT",
  //   period: "2024 — 2025",
  //   summary:
  //     "Developed and maintained web interfaces for the VIT chapter of ISTE, shipping features used by the student community.",
  //   points: [
  //     "Built responsive front-end interfaces from design handoffs",
  //     "Worked across the stack to ship new pages and fix production bugs",
  //     "Collaborated with a design and content team to ship on tight timelines",
  //   ],
  //   stack: ["JavaScript", "React", "MERN Stack"],
  // },
];

export const skills = {
  "Programming Languages": ["C++", "JavaScript", "Python", "Java"],
  Frontend: ["React", "JavaScript", "HTML5", "CSS3"],
  Backend: ["Node.js", "Express", "Flask", "REST APIs"],
  Database: ["MySQL", "MongoDB"],
  "Machine Learning": ["Machine Learning", "NLP", "Scikit-learn", "Pandas"],
  Tools: ["Git", "GitHub", "VS Code", "AWS"],
};

export const projects = [
  {
    id: "portfolio",
    title: "Personal Developer Portfolio",
    impact:
      "Designed and built a premium full-stack portfolio website from scratch — the one you're looking at right now.",
    description:
      "A component-based portfolio built with React, Vite, Tailwind CSS, and Framer Motion. Features a live build terminal, animated hero, dark/light mode, scroll animations, and a fully responsive layout.",
    stack: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/divyansh0054",
    demo: null, // add your live URL here once deployed e.g. "https://divyansh.dev"
    accent: "next",
  },
  {
    id: "fraud-detection",
    title: "AI-Powered Online Payment Fraud Detection",
    impact:
      "Built a machine learning pipeline that flags fraudulent transactions in real time, reducing manual review load.",
    description:
      "An end-to-end fraud detection system trained on transaction data, using engineered features and a classification model to score transaction risk.",
    stack: ["Python", "Machine Learning", "Pandas", "Scikit-learn"],
    github: "https://github.com/divyansh0054",
    demo: null,
    accent: "fraud",
  },
  {
    id: "srs-ambiguity",
    title: "SRS Ambiguity Detection using NLP",
    impact:
      "Applied NLP techniques to automatically flag ambiguous requirements in Software Requirement Specification documents.",
    description:
      "A natural language processing tool that parses SRS documents and highlights vague or ambiguous statements before they reach development.",
    stack: ["Python", "NLP", "Machine Learning"],
    github: "https://github.com/divyansh0054",
    demo: null,
    accent: "nlp",
  },
  {
    id: "smart-door-lock",
    title: "Smart Door Lock System using ESP32",
    impact:
      "Designed an IoT-based access control system combining embedded hardware with a secure unlock mechanism.",
    description:
      "A microcontroller-driven smart lock built on ESP32, handling authentication logic and remote control over a connected network.",
    stack: ["ESP32", "C++", "IoT"],
    github: "https://github.com/divyansh0054",
    demo: null,
    accent: "iot",
  },
  {
    id: "hostel-management",
    title: "Hostel Leave & Visitor Management System",
    impact:
      "Digitized a manual leave/visitor approval process for hostel administration with role-based access.",
    description:
      "A full-stack web application that lets students raise leave requests and log visitors, with approval workflows for wardens.",
    stack: ["MERN Stack", "MongoDB", "Express", "React"],
    github: "https://github.com/divyansh0054",
    demo: null,
    accent: "hostel",
  },
  {
    id: "aws-static",
    title: "AWS-Hosted Static Gaming Website",
    impact:
      "Built and deployed a static gaming platform featuring a reward-based ecosystem where users can earn points through games and redeem them for coupons. Leveraged AWS S3 for hosting and CloudFront for fast, reliable content delivery.",
    description:
      "A static website deployed using AWS S3 and supporting services, set up with a focus on reliability and low-latency delivery.",
    stack: ["AWS", "S3", "HTML5", "CSS3"],
    github: "https://github.com/divyansh0054",
    demo: null,
    accent: "aws",
  },
  {
    id: "mern-next",
    title: "Future MERN Stack Builds",
    impact:
      "Actively building new full-stack products on the MERN stack — this slot is reserved for what's shipping next.",
    description:
      "An evolving set of MongoDB, Express, React and Node.js projects — check GitHub for the latest in progress.",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    github: "https://github.com/divyansh0054",
    demo: null,
    accent: "next",
  },
];

export const certifications = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2026",
  },
  {
    title: "MERN Stack Development",
    issuer: "Self-paced / Project-based",
    year: "2026",
  },
  {
    title: "Machine Learning Internship",
    issuer: "SmartBridge",
    year: "2025",
  },
  {
    title: "Python for Data Science & ML",
    issuer: "Self-paced / Project-based",
    year: "2024",
  },
];

export const achievements = [
  // {
  //   title: "Web Developer, ISTE VIT",
  //   detail: "Contributed to the chapter's web presence as part of the core development team.",
  // },
  {
    title: "Final Year B.Tech CSE",
    detail: "Final-year at VIT Vellore, shipping independent SDE, full-stack, and ML projects alongside coursework.",
  },
  {
    title: "ML Internship Conversion",
    detail: "Selected for a Machine Learning internship at SmartBridge, applying coursework to production-style pipelines.",
  },
];

export const terminalLines = [
  { type: "cmd", text: "whoami" },
  { type: "out", text: "divyansh-sharma — sde / backend engineer" },
  { type: "cmd", text: "cat stack.json" },
  { type: "out", text: '{ "core": ["c++", "react", "node", "aws"], "focus": "backend + fullstack" }' },
  { type: "cmd", text: "npm run build" },
  { type: "out", text: "compiling experience.tsx ... done" },
  { type: "out", text: "compiling projects.tsx ... done" },
  { type: "success", text: "✓ build ready — open to SDE roles, 2026" },
];

export const codeSnippets = [
  {
    lang: "server.js",
    body: ["app.get('/api/orders', async (req, res) => {", "  const data = await Order.find();", "  res.json(data);", "});"],
  },
  {
    lang: "App.jsx",
    body: ["const [state, setState] =", "  useState(initial);", "", "return <Dashboard {...state} />;"],
  },
  {
    lang: "deploy.yml",
    body: ["build:", "  runs-on: ubuntu-latest", "  steps:", "    - run: aws s3 sync ./dist s3://app"],
  },
];
