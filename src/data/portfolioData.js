export const profile = {
  name: 'Yogaazhaki S',
  shortName: 'Yogaa',
  roles: [
    'AI / ML Engineer',
    'GenAI & LLM Developer',
    'Full-Stack Software Developer',
    'FastAPI & Python Builder',
  ],
  location: 'Madurai, Tamil Nadu, India',
  phone: '+91 93610 30696',
  email: 'yogaazhaki@gmail.com',
  objective:
    'Final-year B.E. Computer Science and Engineering (AI & ML) student seeking AI/ML and AI Software Development roles. Skilled in Python, Machine Learning, Generative AI, LLMs, RAG, FastAPI, and full-stack development.',
  resumeUrl: '/resume.pdf',
  socials: {
    linkedin: 'https://linkedin.com/in/yogaazhaki-saravanan',
    github: 'https://github.com/YOGAAZHAKI',
    leetcode: 'https://leetcode.com/u/yogaazhakiS',
    hackerrank: 'https://hackerrank.com/profile/yogaazhaki',
  },
};

export const education = [
  {
    institution: 'KPR Institute of Engineering and Technology',
    period: '2023 – 2027',
    degree: 'B.E. Computer Science and Engineering (AI & ML)',
    score: 'CGPA: 9.13',
    extra: 'Honors in Full Stack Development — CGPA: 9.4',
  },
  {
    institution: 'O.C.P.M Girls Higher Secondary School',
    period: '2023',
    degree: 'Higher Secondary Certificate (HSC)',
    score: '93.3%',
    extra: null,
  },
];

export const skillCategories = [
  {
    title: 'AI / ML & GenAI',
    items: [
      'Machine Learning',
      'Deep Learning',
      'NLP',
      'Computer Vision',
      'Generative AI',
      'Agentic AI',
      'LLMs',
      'RAG',
      'Prompt Engineering',
      'Embeddings',
      'Semantic Search',
      'Vector Search',
      'Gemini',
      'CrewAI',
    ],
  },
  {
    title: 'Programming',
    items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL', 'C'],
  },
  {
    title: 'Frameworks & Libraries',
    items: ['React.js', 'FastAPI', 'Spring Boot', 'Hono', 'Deno', 'Flask', 'Streamlit', 'Scikit-learn', 'TensorFlow', 'OpenCV', 'Pandas', 'NumPy'],
  },
  {
    title: 'Databases & Vector Stores',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'ChromaDB'],
  },
  {
    title: 'Development & Tools',
    items: ['REST APIs', 'Backend Development', 'Full-Stack Development', 'OOP', 'DSA', 'Git', 'GitHub', 'Docker', 'Postman', 'VS Code'],
  },
];

export const publications = [
  {
    title: 'Generative AI for Personalized Energy Consumption Behavior Analysis',
    publisher: 'IGI Global',
    book: 'Book Chapter in Enhancing Renewable Energy Systems with Generative AI',
    date: 'Dec 2025',
  },
];

export const projects = [
  {
    id: 'videoctrl-f',
    title: 'VideoCtrl-F',
    subtitle: 'Semantic Video Retrieval System',
    period: 'Nov 2026',
    category: 'AI & GenAI',
    description:
      'Designed a semantic video search system using adaptive frame sampling, SigLIP-2 embeddings, and PostgreSQL vector search with HNSW indexing to find video moments from natural language queries.',
    highlights: [
      'Implemented adaptive frame sampling and SigLIP-2 multimodal embeddings for video indexing.',
      'Built fast natural-language moment retrieval using PostgreSQL vector search with HNSW indexing.',
    ],
    tech: ['Python', 'SigLIP-2', 'PostgreSQL', 'HNSW', 'Vector Search'],
    github: 'https://github.com/YOGAAZHAKI',
  },
  {
    id: 'codemate',
    title: 'CodeMate',
    subtitle: 'AI-Powered Codebase Onboarding Agent',
    period: 'Jun 2026 – Aug 2026',
    category: 'AI & GenAI',
    description:
      'Built an AI codebase assistant using Python, Gemini, RAG, and ChromaDB for intelligent code search and developer onboarding.',
    highlights: [
      'Implemented embeddings and semantic search for context-aware code retrieval and responses.',
      'Designed an interactive developer onboarding workflow over indexed repositories.',
    ],
    tech: ['Python', 'Gemini', 'RAG', 'ChromaDB', 'Embeddings'],
    github: 'https://github.com/YOGAAZHAKI',
  },
  {
    id: 'healthlens',
    title: 'HealthLens AI',
    subtitle: 'AI-Powered Medical Report Intelligence Platform',
    period: 'May 2026 – Jul 2026',
    category: 'AI & GenAI',
    description:
      'Developed an AI medical report analysis platform using Python, FastAPI, OCR, and LLMs for report extraction, summaries, and health trend analysis.',
    highlights: [
      'Automated structured data extraction from medical reports via OCR pipelines.',
      'Generated patient-friendly summaries and longitudinal health trend insights.',
    ],
    tech: ['Python', 'FastAPI', 'OCR', 'LLMs'],
    github: null,
  },
  {
    id: 'jobshield',
    title: 'JobShield',
    subtitle: 'AI-Based Fake Job Posting Detector',
    period: 'Mar 2026 – Apr 2026',
    category: 'AI & GenAI',
    description:
      'Developed an NLP and Machine Learning system with FastAPI and Chrome Extension for real-time fraudulent job detection and risk analysis.',
    highlights: [
      'Built a Chrome Extension for instant in-browser job posting risk scoring.',
      'Trained NLP classification models served via low-latency FastAPI endpoints.',
    ],
    tech: ['Python', 'NLP', 'Machine Learning', 'FastAPI', 'Chrome Extension'],
    github: 'https://github.com/YOGAAZHAKI',
  },
  {
    id: 'job-seeker',
    title: 'Job Seeker Web Application',
    subtitle: 'MERN Stack Portal with NLP Skill Extraction',
    period: 'Jan 2026 – Feb 2026',
    category: 'Full-Stack',
    description:
      'Built a MERN-based job portal with JWT authentication, resume-based NLP skill extraction, and Jooble API-driven recommendations.',
    highlights: [
      'Implemented secure JWT authentication and role-based user flows.',
      'Integrated resume parsing with NLP skill matching and live Jooble API job feeds.',
    ],
    tech: ['MongoDB', 'Express', 'React.js', 'Node.js', 'JWT', 'NLP', 'Jooble API'],
    github: 'https://github.com/YOGAAZHAKI',
  },
  {
    id: 'hostel-anomaly',
    title: 'Smart Hostel Anomaly Detection',
    subtitle: 'AI-Based Computer Vision Surveillance System',
    period: 'Dec 2025 – Jan 2026',
    category: 'Computer Vision',
    description:
      'Built a computer vision anomaly detection system using Python and OpenCV with automated evidence capture and alert generation.',
    highlights: [
      'Real-time video stream processing with automated frame capture on anomaly detection.',
      'Instant alert generation pipeline for campus/hostel safety monitoring.',
    ],
    tech: ['Python', 'OpenCV', 'Computer Vision'],
    github: 'https://github.com/YOGAAZHAKI',
  },
];

export const experiences = [
  {
    role: 'AI & Software Development Intern',
    company: 'Lingaasys Technologies Pvt. Ltd.',
    period: 'Sep 2026 – Oct 2026',
    bullets: [
      'Engineered 2 LLM-powered TimeChat features: actionable message detection and automated TODO suggestions.',
      'Built full-stack features using TypeScript, React, Deno, Hono, and Supabase.',
    ],
  },
  {
    role: 'Software Development Intern',
    company: 'Payoda Technologies',
    period: 'Feb 2026 – Jul 2026',
    bullets: [
      'Developed Python-based backend services and RESTful APIs using FastAPI for AI-powered applications.',
      'Built Generative AI features using LLMs, prompt engineering, and multi-agent workflows with CrewAI.',
      'Worked on API integration, debugging, and implementation of intelligent software solutions.',
    ],
  },
  {
    role: 'Java Associate Intern',
    company: 'Silicon Software Services, Madurai',
    period: 'Dec 2024 – Jan 2025',
    bullets: [
      'Developed REST APIs using Java and Spring Boot; performed API testing and database validation using Postman and MySQL.',
    ],
  },
];

export const certifications = [
  {
    title: 'Microsoft Applied Skills – Streamline Business Workflows with AI Chat',
    issuer: 'Microsoft',
    badge: 'Certified',
  },
  {
    title: 'Amazon ML Summer School 2026',
    issuer: 'Amazon',
    badge: 'Completed',
  },
  {
    title: 'Introduction to Large Language Models (LLMs)',
    issuer: 'NPTEL',
    badge: 'Certified',
  },
  {
    title: 'Data Analytics with Python',
    issuer: 'NPTEL',
    badge: 'Certified',
  },
  {
    title: 'Problem Solving (Basic)',
    issuer: 'HackerRank',
    badge: 'Certified',
  },
];
