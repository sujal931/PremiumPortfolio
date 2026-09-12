export interface Project {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  highlights: string[];
  image: string;
  link: string;
  github: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  techStack: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  location: string;
}

export interface Skill {
  name: string;
  category: 'Languages' | 'Frameworks' | 'Developer Tools' | 'DevOps & Cloud' | 'GenAI';
  level: number; // percentage skill level for visual bars
}

export const PROFILE = {
  name: 'Sujal Gupta',
  role: 'Full-Stack & DevOps Engineer',
  tagline: 'Building Scalable, Intelligent & High-Performance Applications',
  about: 'I am a passionate Full-Stack & DevOps Engineer specializing in the MERN stack, Next.js, Spring Boot, and GenAI. With experience at Aurora Forge, Baudhika, Infosys, and OpenBlockAI, I have built enterprise-grade microservices, orchestrated Kubernetes deployments, integrated GenAI features, and automated CI/CD pipelines. I thrive on creating clean code, optimizing infrastructure, and solving complex architecture challenges.',
  email: 'guptasujal869@gmail.com',
  phone: '+977 9820907454',
  github: 'https://github.com/sujal931',
  linkedin: 'https://linkedin.com/in/sujalgupta31',
  resumeUrl: '/SujalResNep.pdf',
  avatar: '/profile.png',
  location: 'Kathmandu, Nepal\nOpen to Relocation (Delhi NCR, Noida, Gurugram)'
};

export const EXPERIENCE: Experience[] = [
  {
    company: 'Aurora Forge',
    role: 'Associate Software Engineer',
    period: 'Jul 2026 – Present',
    location: 'Kathmandu, Nepal · On-site',
    highlights: [
      'Developed and maintained enterprise-grade microservices using Java Spring Boot, serving 15,000+ daily API requests with 99.9% uptime',
      'Orchestrated containerized deployments on Kubernetes clusters managed via Rancher, implementing ArgoCD for GitOps-based continuous delivery pipelines',
      'Configured Keycloak for centralized identity and access management (IAM), enabling SSO and OAuth2/OIDC authentication across 6+ internal services',
      'Set up MinIO for S3-compatible object storage and Nexus as a private artifact repository, streamlining build dependency management'
    ],
    techStack: ['Java', 'Spring Boot', 'Kubernetes', 'Rancher', 'ArgoCD', 'Keycloak', 'MinIO', 'Nexus']
  },
  {
    company: 'Baudhika',
    role: 'Full Stack AI Developer',
    period: 'May 2026 – Jul 2026',
    location: 'Remote',
    highlights: [
      'Architected and built responsive user interfaces using Next.js and integrated high-performance RESTful APIs, reducing client-side page load times by 20%',
      'Deployed secure user authentication and role-based access control (RBAC) to secure private endpoints and prevent unauthorized access',
      'Created Python-based interactive AI chatbots using LangChain and Gemini API, handling 500+ daily customer queries and improving support response speed by 40%'
    ],
    techStack: ['Next.js', 'Python', 'Node.js', 'Express', 'MongoDB', 'TailwindCSS', 'Gemini/OpenAI API']
  },
  {
    company: 'Infosys Springboard',
    role: 'Full Stack Developer | Intern',
    period: 'Feb 2026 – Apr 2026',
    location: 'Remote',
    highlights: [
      'Co-engineered a centralized inter-college event platform with Angular and Express, scaling registration capacity to support 2,000+ active student users across 5+ colleges',
      'Engineered streamlined event CRUD workflows and MongoDB query indexing, boosting data filtering speed by 35% and simplifying coordinator setup dashboards'
    ],
    techStack: ['MERN Stack', 'Angular', 'MongoDB']
  },
  {
    company: 'OpenBlockAI Private Limited',
    role: 'Full Stack Developer | Intern',
    period: 'Dec 2025 – Mar 2026',
    location: 'Remote',
    highlights: [
      'Architected high-performance microservices in Go (Golang) and NestJS, managing API integrations across 8+ internal microservices serving 10,000+ daily requests',
      'Performed database query tuning, established indexing strategies, and refined PostgreSQL schema storage, reducing query search latency by 40%',
      'Containerized application workflows using Docker and integrated CI/CD pipelines, reducing deployment cycle times by 25% and ensuring environment consistency'
    ],
    techStack: ['ReactJS', 'Go (Golang)', 'Node.js', 'Express', 'NestJS', 'PostgreSQL', 'MongoDB', 'Docker', 'OpenAI API']
  }
];

export const EDUCATION: Education[] = [
  {
    institution: 'Panipat Institute of Engineering and Technology',
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    period: 'Aug 2022 – May 2026',
    location: 'Patti Kalyana, Haryana'
  }
];

export const PROJECTS: Project[] = [
  {
    title: 'VoxVista',
    subtitle: 'Real-Time Chat & Translation',
    description: 'A real-time AI-powered chat application that removes language barriers with instant translation, generates group chat summaries, and features built-in toxicity detection.',
    tags: ['React', 'Next.js', 'Socket.io', 'TailwindCSS', 'Gemini API'],
    highlights: [
      'Removes language barriers by translating chat messages instantly in real-time.',
      'Generates summaries of group conversations to help users catch up on missed discussions quickly.',
      'Integrates a toxicity checker feature to detect and flag offensive content, ensuring a safe chat environment.'
    ],
    image: '/voxvista_logo.png',
    link: 'https://vox-vista.vercel.app/',
    github: '#'
  },
  {
    title: 'Baudhika',
    subtitle: 'E-Learning Platform',
    description: 'An interactive, scalable e-learning platform featuring course management, secure authentication (JWT/OAuth), and progress tracking.',
    tags: ['Next.js', 'MERN Stack', 'TailwindCSS'],
    highlights: [
      'Designed and developed an interactive e-learning platform with a modern UI using Next.js.',
      'Implemented course management, authentication (JWT/OAuth), and progress tracking modules with a MERN stack backend.',
      'Deployed on cloud platforms for high availability, ensuring smooth access for multiple concurrent learners.'
    ],
    image: '/baudhika_logo.png',
    link: 'https://baudhika.com',
    github: '#'
  },
  {
    title: 'DeadGpt',
    subtitle: 'AI Chatbot',
    description: 'An intelligent AI chatbot capable of web search, memory caching, and contextual responses using the Gemini API.',
    tags: ['Node.js', 'Gemini API', 'Express'],
    highlights: [
      'Developed an intelligent AI chatbot capable of web search, memory caching, and contextual responses using Node.js and Gemini API.',
      'Implemented conversational logic, persistent memory storage, and API integrations for real-time information retrieval.',
      'Enhanced user experience with dynamic responses and efficient caching, reducing response latency by 25%.'
    ],
    image: '/deadgpt_logo.jpg',
    link: 'https://deadgpt.onrender.com',
    github: 'https://github.com/sujal931/deadgpt'
  },
  {
    title: 'ESG Platform',
    subtitle: 'Sustainability & Governance',
    description: 'A comprehensive ESG platform enabling organizations to monitor environmental impact, social responsibility, and governance compliance.',
    tags: ['Next.js', 'Node.js', 'MongoDB', 'TailwindCSS'],
    highlights: [
      'Developed an ESG Management Platform to track and analyze sustainability metrics through real-time visualization dashboards.',
      'Implemented secure authentication, role-based access control, automated report generation, and compliance tracking modules.',
      'Designed a responsive interface to help businesses make data-driven sustainability decisions and streamline ESG reporting.'
    ],
    image: '/esg_logo.png',
    link: 'https://esg-nine-amber.vercel.app/login',
    github: '#'
  },
  {
    title: 'GetCertX',
    subtitle: 'E-Learning & Certification',
    description: 'An e-learning and certification platform with smooth animations, course delivery, and a seamless user experience powered by Framer Motion.',
    tags: ['Next.js', 'Express.js', 'Framer Motion'],
    highlights: [
      'Developed an interactive course delivery and certification platform with custom transitions using Framer Motion.',
      'Built a high-performance Express.js backend managing user certification tracking, course status, and API routes.',
      'Ensured high accessibility and responsive layout optimization to deliver clean user interfaces across diverse devices.'
    ],
    image: '/getcertx_logo.png',
    link: 'https://www.getcertx.com/',
    github: '#'
  },
  {
    title: 'Tech Hub Cyber',
    subtitle: 'Printing & Online Utilities',
    description: 'A service-oriented platform for printing, ticket booking, digital money transfers, and local online utilities.',
    tags: ['Next.js', 'TailwindCSS', 'Firebase'],
    highlights: [
      'Developed a modern service portal for printing, flight/bus ticket booking, digital money transfers, and online utilities.',
      'Integrated Firebase services for secure real-time data storage, fast querying, and user workflow management.',
      'Designed a responsive, user-friendly interface with Tailwind CSS, improving load speeds and access for local utility services.'
    ],
    image: '/techhubcyber_logo.png',
    link: 'https://www.techhubcyber.com.np/',
    github: '#'
  },
  {
    title: 'WorkNet 360',
    subtitle: 'Employee Management System',
    description: 'A robust system for centralizing employee records, assignments, attendance tracking, and automated task alerts.',
    tags: ['Next.js', 'MERN Stack', 'TailwindCSS'],
    highlights: [
      'Built a scalable Employee Management System to centralize employee records, project assignments, and attendance tracking.',
      'Integrated automated notifications and alerts for pending tasks, birthdays, and important updates to improve internal communication.',
      'Implemented role-based dashboards for admins and employees, providing tailored insights and easy access to relevant data.',
      'Optimized database queries and backend APIs for fast retrieval of employee data, improving system performance by 30%.'
    ],
    image: '/worknet360_logo.png',
    link: '#',
    github: 'https://github.com/sujal931/WorkNet-360'
  }
];

export const SKILLS: Skill[] = [
  // Languages
  { name: 'JavaScript / TypeScript', category: 'Languages', level: 95 },
  { name: 'Java', category: 'Languages', level: 88 },
  { name: 'Python', category: 'Languages', level: 85 },
  { name: 'Go (Golang)', category: 'Languages', level: 78 },
  { name: 'C/C++', category: 'Languages', level: 80 },
  { name: 'SQL (MySQL, PostgreSQL)', category: 'Languages', level: 85 },
  { name: 'HTML/CSS', category: 'Languages', level: 95 },

  // Frameworks
  { name: 'Spring Boot', category: 'Frameworks', level: 85 },
  { name: 'Next.js', category: 'Frameworks', level: 90 },
  { name: 'React', category: 'Frameworks', level: 92 },
  { name: 'Node.js / Express.js', category: 'Frameworks', level: 88 },
  { name: 'NestJS', category: 'Frameworks', level: 80 },
  { name: 'Angular', category: 'Frameworks', level: 75 },
  { name: 'TailwindCSS / ShadCN', category: 'Frameworks', level: 95 },
  { name: 'Material-UI', category: 'Frameworks', level: 85 },
  { name: 'WordPress', category: 'Frameworks', level: 70 },

  // DevOps & Cloud
  { name: 'Docker', category: 'DevOps & Cloud', level: 85 },
  { name: 'Kubernetes', category: 'DevOps & Cloud', level: 80 },
  { name: 'ArgoCD (GitOps)', category: 'DevOps & Cloud', level: 78 },
  { name: 'Rancher', category: 'DevOps & Cloud', level: 75 },
  { name: 'Keycloak (IAM/SSO)', category: 'DevOps & Cloud', level: 78 },
  { name: 'CI/CD Pipelines', category: 'DevOps & Cloud', level: 82 },

  // GenAI
  { name: 'RAG (Retrieval-Augmented Gen)', category: 'GenAI', level: 85 },
  { name: 'LangChain', category: 'GenAI', level: 80 },
  { name: 'LangGraph', category: 'GenAI', level: 75 },
  { name: 'Vector DB (Pinecone)', category: 'GenAI', level: 80 },

  // Developer Tools
  { name: 'Git & GitHub', category: 'Developer Tools', level: 92 },
  { name: 'Postman', category: 'Developer Tools', level: 88 },
  { name: 'Jira', category: 'Developer Tools', level: 75 },
  { name: 'VS Code', category: 'Developer Tools', level: 95 },
  { name: 'Claude Code', category: 'Developer Tools', level: 85 },
  { name: 'GitHub Copilot', category: 'Developer Tools', level: 85 },
  { name: 'Antigravity IDE', category: 'Developer Tools', level: 85 }
];

export const DEPLOYMENT = ['Netlify', 'Vercel', 'Render', 'MinIO', 'Nexus'];
export const LIBRARIES = ['NumPy', 'Pandas', 'GSAP', 'Mongoose', 'Axios', 'bcrypt', 'JWT Auth'];

export const KEY_ACHIEVEMENTS = [
  {
    title: 'Hackathon – Hacked 3.0',
    organizer: 'BML Munjal University',
    description: 'Participated in a 24-hour national-level open source hackathon. Presented HealthSync, a healthcare web application aimed at centralizing appointment booking systems across hospitals in India, addressing fragmented booking systems with a unified nationwide platform.'
  },
  {
    title: 'Open Source Contribution',
    organizer: 'GirlScript Summer of Code (GSSoC)',
    description: 'Selected as a Contributor in GSSoC, contributing to open-source projects and collaborating with developers across India.'
  }
];

export const CERTIFICATIONS = [
  'Database Programming with SQL',
  'Java Programming',
  'JavaScript',
  'CSS',
  'HTML',
  'React'
];
