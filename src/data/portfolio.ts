// ===== Type Definitions =====
export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  category: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  gradient: string;
}

export interface Skill {
  name: string;
  icon: string;
  category: string;
  proficiency: number;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

// ===== Personal Info =====
export const personalInfo = {
  name: 'Rahul',
  lastName: 'Kumar',
  title: 'AI/ML Engineer & Full Stack Developer',
  roles: [
    'AI/ML Engineer',
    'Full Stack Developer',
    'Freelance Developer',
    'Automation Specialist',
    'LangChain Expert',
  ],
  bio: `I'm a passionate AI/ML Engineer and Full Stack Developer with 3+ years of experience building intelligent, scalable applications. I specialize in transforming complex problems into elegant solutions using cutting-edge technologies like LangChain, TensorFlow, and React.`,
  email: 'rahul@example.com',
  location: 'India',
  availableForFreelance: true,
};

// ===== Projects =====
export const projects: Project[] = [
  {
    id: 1,
    title: 'AI Chat Assistant',
    description:
      'A sophisticated conversational AI powered by LangChain and GPT-4, featuring memory persistence, document retrieval (RAG), and a sleek React-based interface.',
    image: '/projects/ai-chat.jpg',
    techStack: ['Python', 'LangChain', 'React', 'FastAPI', 'ChromaDB'],
    githubUrl: 'https://github.com/rahul',
    liveUrl: 'https://demo.example.com',
    category: 'AI/ML',
  },
  {
    id: 2,
    title: 'ML Analytics Dashboard',
    description:
      'Real-time machine learning model monitoring dashboard with interactive visualizations, A/B testing results, and automated alerting for model drift.',
    image: '/projects/ml-dashboard.jpg',
    techStack: ['React', 'D3.js', 'Python', 'TensorFlow', 'PostgreSQL'],
    githubUrl: 'https://github.com/rahul',
    liveUrl: 'https://demo.example.com',
    category: 'AI/ML',
  },
  {
    id: 3,
    title: 'E-Commerce Platform',
    description:
      'A full-featured e-commerce platform with AI-powered product recommendations, real-time inventory management, and Stripe payment integration.',
    image: '/projects/ecommerce.jpg',
    techStack: ['Next.js', 'Node.js', 'MongoDB', 'Stripe', 'Redis'],
    githubUrl: 'https://github.com/rahul',
    liveUrl: 'https://demo.example.com',
    category: 'Web Development',
  },
  {
    id: 4,
    title: 'Workflow Automation Engine',
    description:
      'Intelligent process automation tool that uses NLP to parse business requirements and auto-generates workflow pipelines with error handling and monitoring.',
    image: '/projects/automation.jpg',
    techStack: ['Python', 'Celery', 'React', 'Docker', 'RabbitMQ'],
    githubUrl: 'https://github.com/rahul',
    liveUrl: 'https://demo.example.com',
    category: 'Automation',
  },
  {
    id: 5,
    title: 'Real-Time Collaboration App',
    description:
      'A Notion-inspired collaborative workspace with real-time editing, AI-powered writing assistance, and team management features.',
    image: '/projects/collab-app.jpg',
    techStack: ['React', 'Socket.io', 'Node.js', 'PostgreSQL', 'AWS'],
    githubUrl: 'https://github.com/rahul',
    liveUrl: 'https://demo.example.com',
    category: 'Web Development',
  },
  {
    id: 6,
    title: 'Computer Vision Pipeline',
    description:
      'End-to-end computer vision pipeline for object detection and image segmentation, deployed as a scalable microservice with real-time inference.',
    image: '/projects/cv-pipeline.jpg',
    techStack: ['Python', 'PyTorch', 'OpenCV', 'FastAPI', 'Docker'],
    githubUrl: 'https://github.com/rahul',
    liveUrl: 'https://demo.example.com',
    category: 'AI/ML',
  },
];

// ===== Services =====
export const services: Service[] = [
  {
    id: 1,
    title: 'AI & ML Solutions',
    description:
      'Custom machine learning models, NLP systems, and AI-powered features. From RAG pipelines to computer vision — I bring intelligence to your applications.',
    icon: '🧠',
    gradient: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
  },
  {
    id: 2,
    title: 'Full Stack Development',
    description:
      'End-to-end web application development with React, Next.js, Node.js, and Python. Scalable, performant, and beautifully designed.',
    icon: '💻',
    gradient: 'linear-gradient(135deg, #3b82f6, #10b981)',
  },
  {
    id: 3,
    title: 'Process Automation',
    description:
      'Streamline your workflows with intelligent automation. Web scraping, data pipelines, CI/CD, and custom tooling to save hours of manual work.',
    icon: '⚡',
    gradient: 'linear-gradient(135deg, #f59e0b, #f43f5e)',
  },
];

// ===== Skills =====
export const skills: Skill[] = [
  // Languages
  { name: 'Python', icon: '🐍', category: 'Languages', proficiency: 95 },
  { name: 'JavaScript', icon: '⚡', category: 'Languages', proficiency: 90 },
  { name: 'TypeScript', icon: '📘', category: 'Languages', proficiency: 88 },
  { name: 'SQL', icon: '🗃️', category: 'Languages', proficiency: 85 },

  // Frameworks
  { name: 'React', icon: '⚛️', category: 'Frameworks', proficiency: 92 },
  { name: 'Next.js', icon: '▲', category: 'Frameworks', proficiency: 85 },
  { name: 'Node.js', icon: '🟢', category: 'Frameworks', proficiency: 88 },
  { name: 'FastAPI', icon: '🚀', category: 'Frameworks', proficiency: 90 },

  // AI/ML
  { name: 'TensorFlow', icon: '🔶', category: 'AI/ML', proficiency: 88 },
  { name: 'PyTorch', icon: '🔥', category: 'AI/ML', proficiency: 85 },
  { name: 'LangChain', icon: '🦜', category: 'AI/ML', proficiency: 92 },
  { name: 'OpenCV', icon: '👁️', category: 'AI/ML', proficiency: 80 },

  // Tools
  { name: 'Docker', icon: '🐳', category: 'Tools', proficiency: 85 },
  { name: 'Git', icon: '📦', category: 'Tools', proficiency: 92 },
  { name: 'AWS', icon: '☁️', category: 'Tools', proficiency: 80 },
  { name: 'MongoDB', icon: '🍃', category: 'Tools', proficiency: 85 },
];

// ===== Social Links =====
export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/rahul',
    icon: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/rahul',
    icon: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    name: 'Twitter',
    url: 'https://twitter.com/rahul',
    icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
  {
    name: 'Email',
    url: 'mailto:rahul@example.com',
    icon: 'M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z',
  },
];

// ===== Navigation Links =====
export const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Services', href: '#services' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];
