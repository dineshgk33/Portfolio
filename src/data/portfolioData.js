export const portfolioData = {
  personalInfo: {
    name: "Dinesh G K",
    role: "Full-Stack Developer | IT Student",
    tagline: "Full-Stack Developer | Spring Boot • React • REST APIs • Docker • CI/CD • AI Applications",
    about: "Full-Stack Developer with internship experience building scalable web applications using Java Spring Boot, React, PostgreSQL, and Docker. Delivered substantial responsiveness gains and query-time reductions in production. Skilled in REST API design, CI/CD, Agile workflows, Microservices, and AI integration (RAG). Passionate about clean architecture and solving real engineering challenges.",
    careerObjective: "Aspiring Full Stack Developer seeking opportunities to contribute to innovative development teams, enhance technical expertise, and create impactful software products using modern technologies.",
    email: "dinesh.gk.it.2023@snsct.org",
    github: "https://github.com/dineshgk33", // customized from resume github path
    linkedin: "https://linkedin.com/in/dinesh-g-k",
    resumePath: "/resume.pdf",
    typewriterRoles: [
      "Full-Stack Developer",
      "Spring Boot Engineer",
      "React.js Developer",
      "AI & RAG Developer"
    ]
  },
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" }
  ],
  aboutHighlights: [
    {
      title: "Full-Stack Intern at Haatza",
      description: "Boosted responsiveness and designed REST APIs using Spring Boot and MySQL."
    },
    {
      title: "ML Intern at PSG College",
      description: "Implemented ML algorithms and automated data preprocessing."
    },
    {
      title: "AI & RAG Developer",
      description: "Deployed production-grade RAG pipeline at internship level with high accuracy."
    }
  ],
  skills: [
    {
      category: "Languages",
      items: ["Java", "Python"]
    },
    {
      category: "Frontend",
      items: ["React.js", "HTML5", "CSS3", "Responsive Web Design"]
    },
    {
      category: "Backend",
      items: ["Spring Boot", "Express.js", "Node.js", "REST APIs", "JDBC", "JPA", "Hibernate", "Microservices"]
    },
    {
      category: "Databases",
      items: ["MySQL", "PostgreSQL"]
    },
    {
      category: "AI & Data",
      items: ["RAG", "Hadoop", "Big Data Pipelines", "Machine Learning"]
    },
    {
      category: "DevOps & Tools",
      items: ["Docker", "Git", "CI/CD", "Postman", "VS Code", "IntelliJ IDEA"]
    }
  ],
  projects: [
    {
      title: "TaskBrain – Smart Task Management",
      description: "Full-stack project management app supporting 50+ workflows with JWT auth, real-time notifications, and analytics. Features responsive React UI with sub-2s load times and RBAC.",
      tags: ["React", "Spring Boot", "PostgreSQL", "JWT", "Spring Security", "REST APIs"],
      githubUrl: "https://github.com/dineshgk33/taskbrain",
      demoUrl: "#"
    },
    {
      title: "Document Verification Workflow",
      description: "Smart India Hackathon automated document-verification prototype, reducing manual processing time by 70% and achieving 95%+ anomaly detection accuracy in real-time.",
      tags: ["Java", "Spring Boot", "REST APIs", "MySQL"],
      githubUrl: "https://github.com/dineshgk33/doc-verification",
      demoUrl: "#"
    }
  ],
  experience: [
    {
      role: "Full-Stack Developer Intern",
      organization: "Haatza",
      location: "Electronic City, Bengaluru",
      period: "Jun 2025 - Jul 2025",
      type: "Internship",
      details: "Engineered full-stack features with Spring Boot & React. Architected a real-time analytics dashboard, deployed 15+ RESTful APIs, containerized services using Docker (reducing environment setup by 60%), and optimized SQL queries to reduce execution time by 25%."
    },
    {
      role: "Machine Learning Intern",
      organization: "PSG College of Technology",
      location: "Coimbatore, Tamil Nadu",
      period: "Jul 2024 - Aug 2024",
      type: "Internship",
      details: "Implemented supervised and unsupervised ML algorithms achieving 85%+ model accuracy. Developed end-to-end ML pipelines with scikit-learn, pandas, and NumPy, cutting preprocessing time by 50% through automated feature engineering."
    },
    {
      role: "B.Tech – Information Technology",
      organization: "SNS College of Technology",
      location: "Coimbatore, Tamil Nadu",
      period: "Sep 2023 - May 2027",
      type: "Education",
      details: "Pursuing Bachelor of Technology in Information Technology. Focus on software engineering, database management systems, web development, and AI tools."
    },
    {
      role: "HSC & SSLC",
      organization: "Ashok Mission Matric Higher Secondary School",
      location: "Krishnagiri, India",
      period: "Jun 2020 - May 2023",
      type: "Education",
      details: "Completed secondary and higher secondary school education with focus on Computer Science and Mathematics."
    }
  ],
  achievements: [
    "Won 1st Prize at the DT 1000 Gamification Dashboard Hackathon by SNS Institutions, competing in Design Thinking & GenAI tracks.",
    "Smart India Hackathon – delivered document-verification prototype improving workflow efficiency.",
    "Independently deployed a production-grade RAG pipeline at internship level, enabling highly accurate context-aware AI responses."
  ]
};
