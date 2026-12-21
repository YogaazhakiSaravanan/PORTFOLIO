export const profile = {
  name: 'Yogaazhaki S',
  headline:
    'Final-year AI & ML engineering student. I build retrieval and LLM systems, from backend APIs to the model layer. Search this page to see what fits your question.',
  location: 'Based in Madurai, Tamil Nadu.',
  phone: '+91 93610 30696',
  email: 'yogaazhaki@gmail.com',
  resumeUrl: '/resume.pdf',
  quickQueries: ['AI Engineer', 'ML Engineer', 'Software Developer'],
  socials: {
    linkedin: 'https://linkedin.com/in/yogaazhaki-saravanan',
    github: 'https://github.com/YOGAAZHAKI',
    leetcode: 'https://leetcode.com/u/yogaazhakiS',
    hackerrank: 'https://hackerrank.com/profile/yogaazhaki',
  },
};

export const stats = [
  { value: '9.13', label: 'CGPA, B.E. AI & ML' },
  { value: '3', label: 'Industry internships' },
  { value: '1', label: 'Publication' },
];

export const experiences = [
  {
    id: 'lingaasys',
    period: 'Sep – Oct 2026',
    role: 'AI & Software Development Intern',
    company: 'Lingaasys Technologies',
    description:
      'Engineered 2 LLM-powered TimeChat features: actionable message detection and automated TODO suggestions. Built full-stack features with TypeScript, React, Deno, Hono and Supabase.',
  },
  {
    id: 'payoda',
    period: 'Feb – Jul 2026',
    role: 'Software Development Intern',
    company: 'Payoda Technologies',
    description:
      'Designed Python backend services and REST APIs with FastAPI for AI-powered applications over six months. Built generative AI features with LLMs and CrewAI agent workflows, and integrated APIs and debugged across the stack.',
  },
  {
    id: 'silicon',
    period: 'Dec 2024 – Jan 2025',
    role: 'Java Associate Intern',
    company: 'Silicon Software Services, Madurai',
    description:
      'Created REST APIs with Java and Spring Boot, tested endpoints in Postman and validated data in MySQL.',
  },
];

export const projects = [
  {
    id: 'acousticsense-ai',
    title: 'AcousticSense AI',
    subtitle: 'Industrial machine health monitoring',
    description:
      'Detects acoustic anomalies in fans, pumps, valves and slide rails using machine-specific models. The Streamlit dashboard lets users upload audio, inspect waveforms, review anomaly scores and compare an Isolation Forest trained on MFCCs with a CNN autoencoder trained on log-Mel spectrograms.',
    tech: ['Python', 'TensorFlow', 'Keras', 'Scikit-learn', 'Librosa', 'NumPy', 'Pandas', 'Streamlit'],
    github: 'https://github.com/YogaazhakiSaravanan/acousticsense-ai',
    demo: 'https://acousticsense-ai.streamlit.app/',
  },
  {
    id: 'videoctrl-f',
    title: 'VideoCtrl-F',
    period: 'Nov 2026',
    subtitle: 'Semantic video retrieval',
    description:
      'Find moments inside a video from a natural-language query. Adaptive frame sampling and SigLIP-2 embeddings feed PostgreSQL vector search with HNSW indexing.',
    tech: ['Python', 'SigLIP-2', 'PostgreSQL', 'HNSW'],
    github: 'https://github.com/YOGAAZHAKI/VIDEOCTRL-F',
  },
  {
    id: 'codemate',
    title: 'CodeMate',
    period: 'Jun – Aug 2026',
    subtitle: 'Codebase onboarding agent',
    description:
      'Chat with a codebase. It chunks Python by AST and JavaScript by brace matching, adds git history, and uses Gemini to normalize code-mixed comments (Hinglish, Tanglish) into English before embedding them in ChromaDB. Answers cite files, line ranges and commits, and warn about dependents before you change a function.',
    tech: ['Python', 'Gemini', 'RAG', 'ChromaDB', 'FastAPI', 'React'],
    github: 'https://github.com/YOGAAZHAKI/CodeMate',
  },
  {
    id: 'healthlens',
    title: 'HealthLens AI',
    period: 'May – Jul 2026',
    subtitle: 'Medical report intelligence',
    description:
      'Platform that reads medical reports with OCR and LLMs behind a FastAPI backend, then extracts values, writes summaries and tracks health trends.',
    tech: ['Python', 'FastAPI', 'OCR', 'LLMs'],
    github: 'https://github.com/YogaazhakiSaravanan/HealthLens_Ai',
  },
  {
    id: 'jobshield',
    title: 'JobShield',
    period: 'Mar – Apr 2026',
    subtitle: 'Fake job posting detector',
    description:
      'Scores job postings for fraud risk. A rule-based NLP engine (60%) and a TF-IDF Logistic Regression model trained on 18,000+ postings (40%) produce a risk score, warning flags and trust signals. FastAPI backend, React dashboard, and a Chrome extension that works on LinkedIn, Indeed, Naukri and more.',
    tech: ['NLP', 'Scikit-learn', 'FastAPI', 'React', 'Chrome MV3'],
    github: 'https://github.com/YOGAAZHAKI/Jobshield',
  },
  {
    id: 'job-seeker',
    title: 'Job Seeker Web App',
    period: 'Jan – Feb 2026',
    subtitle: 'Resume-driven job discovery',
    description:
      'Upload a resume and the app extracts and normalizes your skills, queries the Jooble job API with them, and shows matching openings on a dashboard. Built with React, TypeScript, Tailwind, Vite and ShadCN UI, with Supabase for backend services.',
    tech: ['React', 'TypeScript', 'Tailwind', 'Supabase', 'Jooble API'],
    github: 'https://github.com/YOGAAZHAKI/jobSeeker',
  },
  {
    id: 'hostel-anomaly',
    title: 'Smart Hostel Anomaly Detection',
    period: 'Dec 2025 – Jan 2026',
    subtitle: 'Computer vision monitoring',
    description:
      'Detects fighting and burglary from webcam, video and images using a ResNet50 classifier with CLIP zero-shot embeddings. Cleaning mislabeled training data with CLIP raised validation accuracy from 48% to 89.17%. Includes a Streamlit web app, a Tkinter desktop app, and email alerts with a screenshot above 70% confidence.',
    tech: ['PyTorch', 'CLIP', 'OpenCV', 'Streamlit'],
    github: 'https://github.com/YOGAAZHAKI/smart-hostel-anomaly-detection',
  },
];

export const skillCategories = [
  {
    title: 'Languages',
    items: 'TypeScript, JavaScript, Python, Java, SQL, C',
  },
  {
    title: 'Applied AI',
    items: 'LLMs, RAG, agentic AI, prompt engineering, Gemini, CrewAI, embeddings, semantic and vector search',
  },
  {
    title: 'Machine learning',
    items: 'Machine learning, deep learning, NLP, computer vision, TensorFlow, PyTorch, Scikit-learn, OpenCV',
  },
  {
    title: 'Web development',
    items: 'React, Tailwind CSS, FastAPI, Spring Boot, Hono, Deno, Flask, REST APIs, Streamlit',
  },
  {
    title: 'Data & databases',
    items: 'PostgreSQL, MySQL, MongoDB, Supabase, ChromaDB, Pandas, NumPy',
  },
  {
    title: 'Tools',
    items: 'Git, GitHub, Docker, Postman, VS Code, Jupyter, Google Colab, data structures and algorithms, OOP',
  },
];

export const credentials = [
  {
    period: '2023 – 2027',
    title: 'B.E. Computer Science and Engineering (AI & ML)',
    detail: 'KPR Institute of Engineering and Technology. CGPA 9.13, with Honors in Full Stack Development (CGPA 9.4).',
  },
  {
    period: '2023',
    title: 'Higher Secondary Certificate (HSC)',
    detail: 'O.C.P.M Girls Higher Secondary School. Scored 93.3%.',
  },
  {
    period: 'Dec 2025',
    title: 'Generative AI for Personalized Energy Consumption Behavior Analysis',
    detail: 'Book chapter in Enhancing Renewable Energy Systems with Generative AI, published by IGI Global.',
  },
];

export const certifications = [
  {
    title: 'Introduction to Large Language Models (LLMs)',
    issuer: 'NPTEL',
    url: 'https://www.linkedin.com/posts/yogaazhaki-saravanan_nptel-llm-generativeai-share-7460691341891719168-lyLv/',
  },
  {
    title: 'Data Analytics with Python',
    issuer: 'NPTEL',
    url: 'https://www.linkedin.com/posts/share-7197896390964895744-jMXz/',
  },
  {
    title: 'Problem Solving (Basic)',
    issuer: 'HackerRank',
    url: 'https://www.linkedin.com/posts/yogaazhaki-saravanan_hiring-opentowork-fresher-share-7422518232122617856-3YV2/',
  },
  {
    title: 'Industry 4.0 & IIoT',
    issuer: 'NPTEL',
    url: 'https://www.linkedin.com/posts/yogaazhaki-saravanan_industry-40-nptel-ugcPost-7397307845676978176-Swz9/',
  },
  {
    title: 'JavaScript Essentials',
    issuer: 'Cisco Networking Academy',
    url: 'https://www.linkedin.com/posts/yogaazhaki-saravanan_javascript-cisconetworkingacademy-webdevelopment-ugcPost-7407838137055551488-D5ew/',
  },
  {
    title: 'Amazon ML Summer School 2026',
    issuer: 'Amazon',
    url: 'https://www.linkedin.com/posts/yogaazhaki-saravanan_amazonmlsummerschool-mlss2026-amazon-share-7478852261377638400-_4mA/',
  },
  {
    title: 'Streamline Business Workflows with AI Chat',
    issuer: 'Microsoft Applied Skills',
    url: 'https://www.linkedin.com/posts/yogaazhaki-saravanan_microsoftappliedskills-microsoft-artificialintelligence-share-7523264441799467008-05rM/',
  },
  {
    title: 'GEN AI Camp (Generative AI & Multimodal AI)',
    issuer: 'AlgoUniversity',
    url: 'https://www.linkedin.com/posts/yogaazhaki-saravanan_generativeai-genai-multimodalai-share-7487533440343617536-uy55/',
  },
];
