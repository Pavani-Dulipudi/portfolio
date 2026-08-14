// ============================================================
// portfolioData.js — Centralized configuration for Pavani Dulipudi's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

export const personalInfo = {
  name: "Pavani Dulipudi",
  firstName: "Pavani",
  brandName: "Pavani",
  title: "Python Full Stack Developer",
  location: "Kakinada, Andhra Pradesh",
  phone: "+91-7702756569",
  emails: {
    primary: "Pavani.d.2504@gmail.com",
  },
  summary:
    "Motivated and analytical Python Full Stack Developer and Data Analytics aspirant. Experienced in building responsive full-stack web applications, AI-based traffic intelligence systems, and data-driven insights using Python, React, Flask, and SQL.",
  resumeUrl: "/Pavani_Dulipudi_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/Pavani-Dulipudi",
  linkedin: "https://www.linkedin.com/in/contactpavanidulipudi",
  instagram: "https://www.instagram.com/pavani.d.2504/",
};

export const heroContent = {
  greeting: "Hi, I'm Pavani Dulipudi",
  titleHighlight: "Python Full Stack Developer",
  subtitle:
    "I build responsive full-stack web applications and data-driven solutions using Python, Flask, React, and SQL.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:Pavani.d.2504@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Pavani,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Pavani_Dulipudi_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Pavani Dulipudi</span>, a Python Full Stack Developer based in Kakinada, Andhra Pradesh, dedicated to engineering robust web applications, data intelligence tools, and machine learning projects.`,
  techStack: ["Python", "SQL", "React.js"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world applications",
  description:
    "I follow a structured, creative, and highly technical approach to turn ideas into robust full-stack applications.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "I start by understanding goals, user requirements, and technical constraints to lay a rock-solid foundation for the project.",
    },
    {
      number: "02",
      title: "Design",
      text: "Crafting clean architecture, intuitive interfaces, and pixel-perfect wireframes that guarantee an engaging and accessible user experience.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Building scalable backends and responsive frontends using modern tech stacks and best practices.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Rigorous testing, performance optimization, and seamless deployment to cloud infrastructure, followed by ongoing support.",
    },
  ],
  endText: "Ready to ship!",
};

// Technical Skills Data
export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: [
        { name: "Python", level: 90 },
        { name: "C Programming", level: 85 },
        { name: "Java (Basics)", level: 70 }
      ]
    },
    {
      title: "Web & Full Stack",
      skills: [
        { name: "React.js", level: 85 },
        { name: "JavaScript", level: 80 },
        { name: "HTML5 & CSS3", level: 90 }
      ]
    },
    {
      title: "Backend & Databases",
      skills: [
        { name: "Flask", level: 80 },
        { name: "SQL & MySQL", level: 85 },
        { name: "REST APIs", level: 85 }
      ]
    },
    {
      title: "Core Skills",
      skills: [
        { name: "Data Visualization", level: 85 },
        { name: "Data Cleaning", level: 82 },
        { name: "Data Validation", level: 80 }
      ]
    },
    {
      title: "Tools & Software",
      skills: [
        { name: "VS Code", level: 90 },
        { name: "Git & GitHub", level: 85 },
        { name: "Jupyter Notebook", level: 85 },
        { name: "Microsoft Excel", level: 85 }
      ]
    }
  ]
};

// Content Creation Data (Left empty and disabled)
export const contentCreation = {
  badge: "Cinematic Content",
  heading: "Creative Direction & Cinematic Edits",
  description: "Beyond coding, I craft visual stories with premium editing, color grading, and creative pacing.",
  categories: []
};

// Leadership Data
export const leadershipList = [
  {
    title: "Team Lead – Community Voice Development",
    description: "Led and managed a team in developing the Community Voice platform, aligning React-based frontend, Flask backend, and MySQL database for seamless civic issue reporting and resolution within timelines.",
    role: "Team Lead",
    badge: "Leadership"
  },
  {
    title: "Event Coordinator – TARANG",
    description: "Served as the coordinator for the TARANG college event, managing logistics, scheduling, team tasks, and general event operations.",
    role: "Coordinator",
    badge: "Co-Curricular"
  }
];

// Internships & Experience Data
export const internshipsList = [
  {
    organization: "Smart Minds",
    role: "Python Full Stack Trainee",
    duration: "Training Period",
    skills: ["Full Stack Development", "Backend Logic", "Database Operations", "Hands-on Experience"],
    tech: ["Python", "HTML", "CSS", "JavaScript"]
  },
  {
    organization: "Smart Bridge",
    role: "Artificial Intelligence Intern",
    duration: "Internship",
    skills: ["AI vehicle detection", "Traffic Flow Analysis", "Machine Learning Algorithms", "Data-driven Insights"],
    tech: ["Python", "AI/ML", "Computer Vision"]
  },
  {
    organization: "Talent Shine Private Limited",
    role: "Data Analytics Intern",
    duration: "Internship",
    skills: ["Data Analytics Concepts", "Data Handling", "Analytical Thinking", "Problem Solving"],
    tech: ["Excel", "SQL", "Python"]
  }
];

// Soft Skills Data
export const softSkillsList = [
  { name: "Clear Communication", icon: "💬", desc: "Expressing ideas articulately and professionally in team environments." },
  { name: "Problem Solving", icon: "🧩", desc: "Breaking down complex engineering tasks into logical, manageable pieces." },
  { name: "Adaptability", icon: "🌟", desc: "Quickly learning new technologies, tools, and methodologies." }
];

export const projects = [
  {
    id: "community-voice",
    number: "01",
    badge: "🚀 Flagship Project",
    title: "Community Voice",
    description:
      "A smart community problem reporting system developed as a full-stack web application for reporting and managing civic issues across urban and rural areas. Built using React.js, Flask, and MySQL. It features role-based access control for citizens and administrators (allowing secure complaint submission, tracking, and assignment workflows) and an interactive Admin Dashboard with full CRUD operations to monitor issue resolution progress.",
    techTags: [
      "React.js",
      "Flask",
      "MySQL",
      "RESTful API",
      "Role-Based Access",
      "Admin Dashboard",
      "CRUD Operations"
    ],
    links: {
      github: "https://github.com/Pavani-Dulipudi/Community-Voice",
      demo: null,
    },
    isFlagship: true,
    screenshots: [
      { name: "Home Page", path: "home-page.png" },
      { name: "Services Page", path: "services.png" },
      { name: "Complaint Form", path: "complaint-form.png" },
      { name: "Admin Dashboard", path: "dashboard.png" }
    ]
  },
  {
    id: "portfolio-website",
    number: "02",
    badge: "Personal Project",
    title: "Personal Portfolio Website",
    description:
      "Designed and developed a personal portfolio website to showcase academic projects, technical skills, and resume details. Implemented a responsive design using HTML and CSS for cross-device compatibility, featuring a clean, modern, and user-friendly interface.",
    techTags: ["HTML", "CSS", "Responsive Design", "UI/UX Design"],
    links: {
      github: "https://github.com/Pavani-Dulipudi",
      demo: null
    },
    isFlagship: false,
    screenshots: []
  }
];

export const certificates = {
  featured: [
    {
      name: "Data Analytics Internship",
      issuer: "Talent Shine India Pvt. Ltd.",
      icon: "📊",
    },
    {
      name: "Deloitte Data Analytics Job Simulation",
      issuer: "Forage",
      icon: "💼",
    },
    {
      name: "Programming with Python 3.X",
      issuer: "Simplilearn",
      icon: "🐍",
    },
  ],
  viewAllUrl: "/Certificate.pdf",
};

export const education = {
  degree: "B.E. – Electronics & Communication Engineering",
  institution: "Bonam Venkata Chalamayya Engineering College",
  cgpa: "8.85",
  graduation: "2026",
  twelfth: "Intermediate MPC – 72%",
  tenth: "10th Board (BSE) – 99%",
};

export const footerContent = {
  taglines: [
    "Python Full Stack Development",
    "Data Analytics & AI",
    "Responsive Web Applications",
  ],
  credential: "B.E. ECE · CGPA 8.85",
  copyright: `© \${new Date().getFullYear()} Pavani Dulipudi | Built with React`,
};

// EmailJS Configuration
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
