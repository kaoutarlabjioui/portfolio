export const personalInfo = {
  name: "Kaoutar Labjioui",
  title: "Full Stack Developer",
  tagline: "Building Scalable Backend Systems & Modern Frontends",
  email: "kalabjioui@gmail.com",
  phone: "+212 643186912",
  location: "Kenitra, Morocco",
  github: "https://github.com/kaoutarlabjioui",
  linkedin: "https://linkedin.com/in/kaoutar-labjioui",
};

export const about = `Passionate Full Stack Developer with a strong foundation in Applied Mathematics and a proven track record of building modern, scalable web solutions. I specialize in Java/Spring Boot for robust backend systems and Angular/React for dynamic frontends.

With expertise spanning REST APIs, complex business logic implementation, and CI/CD pipelines, I deliver end-to-end solutions that are reliable, maintainable, and performant. My analytical background in mathematics gives me a unique edge in problem-solving and algorithm design.

I thrive on turning complex business requirements into elegant, user-friendly applications.`;

export const skills = {
  backend: [
    { name: "Java", level: 95 },
    { name: "Spring Boot", level: 90 },
    { name: "REST APIs", level: 92 },
    { name: "JPA/Hibernate", level: 88 },
    { name: "Java EE", level: 85 },
    { name: "PHP/Laravel", level: 75 },
  ],
  frontend: [
    { name: "Angular", level: 88 },
    { name: "React", level: 82 },
    { name: "Next.js", level: 78 },
    { name: "JavaScript (ES6)", level: 90 },
    { name: "TailwindCSS", level: 85 },
    { name: "Vue.js", level: 72 },
  ],
  database: [
    { name: "MySQL", level: 88 },
    { name: "PostgreSQL", level: 85 },
    { name: "MongoDB", level: 80 },
  ],
  devops: [
    { name: "Docker", level: 82 },
    { name: "Jenkins", level: 80 },
    { name: "CI/CD", level: 85 },
    { name: "Maven", level: 78 },
    { name: "SonarQube", level: 75 },
  ],
  testing: [
    { name: "JUnit", level: 88 },
    { name: "Mockito", level: 85 },
    { name: "Integration Testing", level: 82 },
  ],
  tools: [
    "Git",
    "Postman",
    "Jira",
    "LucidChart",
    "Draw.io",
    "Power BI",
    "ngrok",
    "Scrum/Agile",
  ],
};

export const projects = [
  {
    title: "SmartSupply",
    subtitle: "Full-Stack Logistics Platform",
    description:
      "A comprehensive logistics solution built with Spring Boot REST API enabling management of products, inventory, orders, suppliers, and shipments. Implementation of advanced business rules (reservation, backorder, cut-off, TTL) in a multi-layer architecture ensuring traceability and reliability. Secure front-end integration with Angular for data visualization.",
    highlights: [
      "Advanced business logic: reservation, backorder, cut-off, TTL",
      "Multi-layer architecture with full traceability",
      "CI/CD pipeline with Jenkins and automated testing",
      "JaCoCo code coverage analysis",
      "Secure REST API consumption",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "JPA/Hibernate",
      "REST",
      "Angular",
      "JUnit",
      "Mockito",
      "JaCoCo",
      "Jenkins",
      "CI/CD",
      "ngrok",
    ],
    featured: true,
    year: "2025",
  },
  {
    title: "Stock Automation",
    subtitle: "VBA & Power BI Integration",
    description:
      "Automated inventory tracking system using Excel/VBA with Python and Power BI integration at OCP Group. Streamlined stock monitoring processes and improved data visualization for better decision-making.",
    highlights: [
      "Automated stock tracking and reporting",
      "Python integration for data processing",
      "Power BI dashboards for visualization",
    ],
    technologies: ["Excel VBA", "Python", "Power BI"],
    featured: false,
    year: "2025",
  },
  {
    title: "26+ Projects",
    subtitle: "Portfolio Highlights",
    description:
      "A diverse collection of full-stack projects demonstrating expertise across multiple technologies including web applications, APIs, and enterprise solutions built during the intensive YouCode program.",
    highlights: [
      "Full-stack web applications",
      "REST API development",
      "Database design & optimization",
      "Agile methodology implementation",
    ],
    technologies: ["Java", "Spring", "Angular", "React", "MySQL", "PostgreSQL"],
    featured: false,
    year: "2024-2025",
  },
];

export const experience = [
  {
    company: "OCP Group",
    location: "El Jadida, Morocco",
    role: "VBA Developer Intern",
    period: "June 2025 - July 2025",
    description:
      "Developed automated inventory tracking systems using Excel/VBA with Python and Power BI integration. Contributed to streamlining stock monitoring processes and improving operational efficiency.",
    technologies: ["Excel VBA", "Python", "Power BI"],
  },
];

export const education = [
  {
    institution: "YouCode Youssoufia - UM6P",
    degree: "Full-Stack Developer (Java / Spring / Angular / React)",
    period: "2024 - 2026",
  },
  {
    institution: "Ibn Tofail University",
    degree: "Master in Mathematical Analysis, Statistics, Geometry & Applications",
    period: "2019 - 2022",
  },
  {
    institution: "Ibn Tofail University",
    degree: "Bachelor in Applied Mathematics",
    period: "2018 - 2019",
  },
  {
    institution: "Ibn Tofail University",
    degree: "DEUG in Applied Mathematics",
    period: "2015 - 2018",
  },
];

export const certifications = [
  {
    name: "OCP - Oracle Certified Professional Java SE 17",
    issuer: "Oracle",
  },
  {
    name: "OCA - Oracle Certified Associate Java SE 8",
    issuer: "Oracle",
  },
];

export const languages = ["French", "English", "Arabic"];
