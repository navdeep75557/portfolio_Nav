/**
 * Single source of truth for everything shown on the site.
 * Edit this file to update content — components read from here.
 */

export const profile = {
  name: "Navdeep Singh",
  role: "AI Engineer",
  focus: ["Generative AI", "LLMs", "RAG", "Agentic AI"],
  company: "Ekam Apps",
  location: "Gurugram, Haryana",
  relocation: true,
  email: "navdeepsinghtadwal@gmail.com",
  phone: "+91 85308 76498",
  phoneHref: "tel:+918530876498",
  linkedin: "https://www.linkedin.com/in/singh-navdeep-",
  linkedinHandle: "singh-navdeep-",
  github: "https://github.com/navdeep75557",
  githubHandle: "navdeep75557",
  vercel: "https://vercel.com/navdeep75557s-projects",
  resume: "/Navdeep_Singh_AI_Engineer_CV.pdf",
  summary:
    "AI Engineer at Ekam Apps building LLM-powered products: an AI customer-support agent, a conversational assistant, and image-based product recognition. I've shipped retrieval systems with hybrid search, reranking, streaming and cited answers, plus a long list of full-stack apps that are live on the web.",
};

export type ProjectCategory = "ai" | "data" | "fullstack" | "frontend";

export const categoryLabels: Record<ProjectCategory, string> = {
  ai: "AI & LLM",
  data: "Data & Dashboards",
  fullstack: "Full-stack",
  frontend: "Frontend",
};

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  featured?: boolean;
  date: string;
  stack: string[];
  highlights: string[];
  github?: string;
  live?: string;
  /** Screenshot in /public/projects — omitted when none exists */
  image?: string;
}

const gh = (repo: string) => `https://github.com/navdeep75557/${repo}`;

export const projects: Project[] = [
  {
    slug: "neorag",
    title: "NeoRAG",
    tagline: "Multimodal RAG assistant with hybrid retrieval",
    description:
      "An end-to-end multimodal RAG system over PDFs — text, tables and figures — that answers with clickable citations. Extended an open-source engine with 10 retrieval strategies and rebuilt the UI as a ChatGPT-style assistant with a retrieval inspector.",
    category: "ai",
    featured: true,
    date: "Nov 2026",
    stack: ["Python", "FastAPI", "Google Gemini", "ChromaDB", "BM25", "React", "Docker", "Render"],
    highlights: [
      "10 retrieval strategies: vector, BM25, hybrid, RRF fusion, MMR, multi-query and Gemini LLM reranking",
      "Multimodal ingestion keeps document structure — headers, tables and Gemini Vision figure descriptions",
      "Answers carry numbered citation badges linked to the source passage and page",
      "Shipped as one Docker image on Render, profiled to fit a 512 MB instance",
    ],
    github: gh("neorag"),
    live: "https://neorag-vjfc.onrender.com",
    image: "/projects/neorag.webp",
  },
  {
    slug: "rag-chatbot",
    title: "RAG Video Chatbot",
    tagline: "Compare YouTube videos and Instagram Reels with cited answers",
    description:
      "A full-stack RAG chatbot that pulls transcripts from YouTube videos and Instagram Reels, indexes them, and lets you ask comparative questions with streamed, source-cited answers.",
    category: "ai",
    featured: true,
    date: "Jun – Jul 2026",
    stack: ["Python", "FastAPI", "LangChain", "GPT-4o-mini", "Whisper", "ChromaDB", "Next.js 15", "Docker"],
    highlights: [
      "LangChain retrieval over OpenAI embeddings in ChromaDB, top-5 semantic search",
      "Whisper speech-to-text fallback when no transcript is available",
      "Token-by-token streaming with clickable source citations and multi-turn memory",
      "Tuned 500-character chunking to cut cost to ~$0.16 per conversation, supporting 1,000+ analyses per day",
    ],
    github: gh("rag_chatbot"),
    live: "https://rag-chatbot-snowy-iota.vercel.app",
    image: "/projects/rag-chatbot.webp",
  },
  {
    slug: "wind-forecast-monitor",
    title: "Wind Forecast Monitor",
    tagline: "Day-ahead wind forecast accuracy for GB power buyers",
    description:
      "Shows the GB wind forecast that was actually available at decision time for every day-ahead purchase, compares it with real generation from Elexon BMRS, and reports how far the forecasts can be trusted.",
    category: "data",
    featured: true,
    date: "Oct 2026",
    stack: ["Python", "FastAPI", "pandas", "React 19", "TypeScript", "Recharts", "Playwright", "Vercel"],
    highlights: [
      "Decision-time logic picks the latest forecast published before the D-1 cutoff, correct across daylight-saving changes",
      "MAE, bias, worst-case misses and error-by-lead-time, with brush-zoom charts and CSV export",
      "47 backend tests and 13 Playwright end-to-end tests against the production bundle",
      "FastAPI and Vite served from one Vercel project; cached queries return in ~10 ms",
    ],
    github: gh("hjcgg"),
    live: "https://wind-forecast-monitor-eosin.vercel.app",
    image: "/projects/wind-forecast-monitor.webp",
  },
  {
    slug: "stackspend",
    title: "StackSpend",
    tagline: "AI spend audit platform for startups",
    description:
      "A B2B SaaS app that audits a startup's AI tool subscriptions and API bills, flags plan overkill and redundant tooling, and writes a personalised executive summary with OpenAI.",
    category: "ai",
    date: "May 2026",
    stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Supabase", "OpenAI", "Resend", "Vitest"],
    highlights: [
      "Deterministic audit engine across Cursor, Copilot, ChatGPT, Claude and raw model APIs",
      "Savings dashboard with monthly and annual baselines and per-tool playbooks",
      "LLM-written summary with a graceful fallback when the API is unavailable",
      "Anonymised public share links and an internal admin panel for leads",
    ],
    github: gh("stack_spend"),
    live: "https://stack-spend-six.vercel.app",
    image: "/projects/stackspend.webp",
  },
  {
    slug: "interview-ace",
    title: "InterviewAce AI",
    tagline: "LLM interview coach that scores your answers",
    description:
      "Practise technical interviews by role and experience level. Each answer is scored by an LLM and comes back with feedback, improvement tips and a sample answer, with history to track progress.",
    category: "ai",
    date: "Jul 2026",
    stack: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MongoDB", "OpenAI API"],
    highlights: [
      "Cut interview prep time by 40% with targeted, role-based question sets",
      "LLM scoring with written feedback and sample answers",
      "Interview history and progress tracking",
    ],
    github: gh("interview-ace"),
    live: "https://interview-ace-omega.vercel.app",
    image: "/projects/interview-ace.webp",
  },
  {
    slug: "traffic-congestion",
    title: "Predictive Traffic Dashboard",
    tagline: "Forecasts congestion hotspots 15–30 minutes ahead",
    description:
      "Simulates urban traffic, computes density, speed and congestion scores, detects anomalies, and predicts likely hotspots on an animated Leaflet map, with optional LLM-written explanations.",
    category: "data",
    date: "Apr 2026",
    stack: ["React", "Vite", "Tailwind CSS", "Leaflet", "Node.js", "Express", "MongoDB", "OpenAI"],
    highlights: [
      "Congestion scoring and anomaly detection over simulated live traffic",
      "Predictions with confidence and a plain-language reason for each location",
      "MongoDB-ready backend with a graceful in-memory fallback",
    ],
    github: gh("AI-Powered-Predictive-Traffic-Congestion-Dashboard"),
    live: "https://ai-powered-predictive-traffic-conge.vercel.app",
  },
  {
    slug: "intelligence-fusion",
    title: "Intelligence Fusion Dashboard",
    tagline: "Geospatial workspace for multi-source intelligence",
    description:
      "An analyst-style map workspace that fuses OSINT, HUMINT and IMINT feeds, with drag-and-drop ingestion of JSON, CSV and image evidence, filtering, timelines and rich popups.",
    category: "data",
    date: "Apr 2026",
    stack: ["React", "Vite", "Tailwind CSS", "Leaflet", "Framer Motion", "Papa Parse"],
    highlights: [
      "Colour-coded intelligence nodes by source type on a dark Leaflet map",
      "Drag-and-drop upload parsing for JSON, CSV and JPG evidence",
      "Searchable, filterable sidebar with a timeline filter",
    ],
    github: gh("Intelligence_Fusion_Dashboard"),
    live: "https://intelligence-fusion-dashboard.vercel.app",
    image: "/projects/intelligence-fusion.webp",
  },
  {
    slug: "codesync",
    title: "CodeSync",
    tagline: "Real-time code collaboration platform",
    description:
      "A real-time code collaboration platform where multiple people join a room and write code together, built to simulate pair programming and live interview sessions.",
    category: "fullstack",
    date: "Feb 2026",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "Socket.IO"],
    highlights: [
      "Multi-user editing synced over Socket.IO WebSockets with sub-150 ms latency",
      "Room-based sessions for interviews, pairing and teaching",
      "Live updates with no page refresh",
    ],
    github: gh("collab-code-studio"),
    live: "https://collab-code-studio.vercel.app",
    image: "/projects/codesync.webp",
  },
  {
    slug: "noteshare",
    title: "NoteShare",
    tagline: "Secure, expiring note sharing",
    description:
      "Share notes through one-time or time-limited links with optional password protection, owner-side revocation and race-safe access tracking.",
    category: "fullstack",
    date: "Jul 2026",
    stack: ["Next.js 14", "TypeScript", "PostgreSQL", "Prisma", "NextAuth.js", "Tailwind CSS"],
    highlights: [
      "One-time and time-limited links with optional passwords",
      "Race-safe view counting so a one-time link can't be read twice",
      "Owner dashboard to revoke links at any time",
    ],
    github: gh("NoteShare"),
    live: "https://note-share-jade.vercel.app",
  },
  {
    slug: "chess-tournaments",
    title: "Chess Tournament Manager",
    tagline: "Players, pairings and live standings",
    description:
      "Manage chess players and tournaments: enrol players, generate randomised round pairings with automatic byes, record results and view live win/loss standings.",
    category: "fullstack",
    date: "Jul 2026",
    stack: ["SvelteKit", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"],
    highlights: [
      "Capacity-limited, duplicate-safe enrolment",
      "Random pairing per round with automatic byes for odd player counts",
      "Rankings by wins with games played as the tiebreaker",
    ],
    github: gh("chesse_management_System"),
    live: "https://chesse-management-system.vercel.app",
    image: "/projects/chess-tournaments.webp",
  },
  {
    slug: "job-tracker-pro",
    title: "Job Tracker Pro",
    tagline: "Track every application in one place",
    description:
      "Tracks job applications, interviews and follow-ups in one dashboard — built to solve my own problem of juggling dozens of internship applications.",
    category: "fullstack",
    date: "Feb 2026",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    highlights: ["Application status pipeline", "Notes and follow-up reminders", "Responsive dashboard UI"],
    github: gh("job-connect-pro"),
    live: "https://job-connect-pro-weld.vercel.app",
    image: "/projects/job-tracker-pro.webp",
  },
  {
    slug: "team-task-manager",
    title: "Team Task Manager",
    tagline: "Role-based projects, tasks and deadlines for teams",
    description:
      "A team workspace where admins create projects, add members and assign tasks, and everyone tracks status, due dates and overdue work from a personal dashboard.",
    category: "fullstack",
    date: "Jul 2026",
    stack: ["React", "Vite", "REST APIs", "Auth"],
    highlights: [
      "Admin and member roles with per-project membership",
      "Task assignment with Todo, In Progress and Done statuses",
      "Due dates with overdue tracking and an assigned-to-me view",
    ],
    live: "https://team-task-manager-theta-liard.vercel.app",
  },
  {
    slug: "ai-resume-analyzer",
    title: "AI Resume Analyzer",
    tagline: "Matches a resume against a job description",
    description:
      "Extracts text from a PDF resume, pulls out skills with spaCy, scores the match against a job description with TF-IDF and cosine similarity, and highlights the missing skills.",
    category: "ai",
    date: "Mar 2026",
    stack: ["Python", "Flask", "spaCy", "scikit-learn", "PyPDF2", "Bootstrap"],
    highlights: [
      "NLP entity and skill extraction with spaCy",
      "Semantic match score with TF-IDF and cosine similarity",
      "Missing-skill highlighter and exportable report",
    ],
    github: gh("ai-resume-analyzer"),
  },
  {
    slug: "store-rating",
    title: "Store Rating Platform",
    tagline: "Role-based store ratings with three user types",
    description:
      "A full-stack platform where users rate stores from 1 to 5, with separate dashboards for system administrators, normal users and store owners.",
    category: "fullstack",
    date: "Jul 2026",
    stack: ["React", "Express", "PostgreSQL", "Sequelize", "JWT"],
    highlights: [
      "JWT auth with role guards for admin, user and store owner",
      "Validated REST endpoints per role",
      "Sequelize models with associations for users, stores and ratings",
    ],
    github: gh("store-rating-app"),
  },
  {
    slug: "app-graph-builder",
    title: "App Graph Builder",
    tagline: "Visual editor for application service graphs",
    description:
      "A dashboard for viewing and editing service graphs on a ReactFlow canvas, with an inspector panel, mock APIs and strict TypeScript.",
    category: "frontend",
    date: "Jun 2026",
    stack: ["React", "TypeScript", "ReactFlow", "TanStack Query", "Zustand", "MSW", "Tailwind CSS"],
    highlights: [
      "ReactFlow canvas with drag, select, delete, pan and zoom",
      "Server state in TanStack Query, UI state in a minimal Zustand store",
      "MSW-simulated API for realistic local development",
    ],
    github: gh("app_graph_builder"),
  },
  {
    slug: "office-dashboard",
    title: "Office Dashboard",
    tagline: "Admin dashboard UI built with Flutter Web",
    description:
      "A responsive admin dashboard built in Flutter and deployed to the web: project cards, top-creator rankings, a calendar, birthday and anniversary widgets and performance charts.",
    category: "frontend",
    date: "Jul 2026",
    stack: ["Flutter", "Dart", "Flutter Web"],
    highlights: [
      "Responsive sidebar navigation and dashboard grid",
      "Charts, rankings and calendar widgets",
      "Compiled to the web from one Flutter codebase",
    ],
    github: gh("office_dashboard"),
    live: "https://office-dashboard-rho.vercel.app",
    image: "/projects/office-dashboard.webp",
  },
  {
    slug: "bloombelle",
    title: "BloomBelle",
    tagline: "Premium flower e-commerce landing page",
    description:
      "A production-ready e-commerce landing page for an online florist, built with vanilla HTML, CSS and JavaScript and tuned for performance, accessibility and SEO.",
    category: "frontend",
    date: "May 2026",
    stack: ["HTML", "CSS", "JavaScript", "SEO", "Accessibility"],
    highlights: [
      "WCAG 2.1-minded semantic markup and ARIA labelling",
      "Open Graph, Twitter cards and JSON-LD structured data",
      "Security headers and long-lived asset caching",
    ],
    github: gh("BloomBelle"),
    live: "https://bloom-belle.vercel.app",
    image: "/projects/bloombelle.webp",
  },
];

export interface Role {
  title: string;
  company: string;
  location?: string;
  period: string;
  current?: boolean;
  points: string[];
  stack: string[];
}

export const experience: Role[] = [
  {
    title: "AI Engineer",
    company: "Ekam Apps",
    location: "Gurugram",
    period: "Sep 2026 – Present",
    current: true,
    points: [
      "Built an AI customer-support agent and an in-app conversational AI assistant for a Havells product-upgrade platform (fans, water heaters, ACs).",
      "Developing AI-powered product recognition: users photograph an old fan or AC, the model identifies it, and a manual picker serves as the fallback.",
      "Own architecture through deployment: Flutter SDK monorepo, REST APIs and an Admin Control Center, shipped on Railway with GitHub CI/CD.",
    ],
    stack: ["LLMs", "AI Agents", "Computer Vision", "REST APIs", "Flutter", "Railway", "CI/CD"],
  },
  {
    title: "AI/ML Intern (PG Robotics)",
    company: "Moonpreneur",
    location: "Jalandhar, Punjab",
    period: "Feb 2025 – May 2025",
    points: [
      "Integrated third-party REST APIs into React.js learning modules, delivering dynamic, data-driven content to 50+ active users.",
      "Built Node.js REST APIs for session management and user progress tracking.",
      "Improved quality and delivery speed with Agile practices, peer code reviews and Git-based workflows.",
    ],
    stack: ["React.js", "Node.js", "REST APIs", "Agile", "Git"],
  },
];

export const education = {
  degree: "B.Tech in Computer Science and Engineering",
  school: "Lovely Professional University (LPU)",
  location: "Jalandhar",
  period: "Aug 2022 – Jun 2026",
  grade: "CGPA 7.58 / 10",
};

export interface SkillGroup {
  title: string;
  blurb: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Generative AI & Agents",
    blurb: "Designing LLM systems that retrieve, reason and cite.",
    skills: [
      "RAG",
      "Prompt Engineering",
      "Embeddings",
      "Hybrid Search (BM25 + Vector)",
      "Reranking",
      "Chunking",
      "AI Agents",
      "Agentic Workflows",
      "Tool / Function Calling",
      "Conversational AI",
      "RAG Evaluation",
      "Hallucination Mitigation",
      "Speech-to-Text (Whisper)",
      "NLP",
    ],
  },
  {
    title: "Models, Frameworks & Data",
    blurb: "The libraries and stores I build retrieval and ML on.",
    skills: [
      "LangChain",
      "LangGraph",
      "LlamaIndex",
      "OpenAI API",
      "Google Gemini API",
      "Hugging Face Transformers",
      "PyTorch",
      "TensorFlow",
      "scikit-learn",
      "LoRA / PEFT",
      "ChromaDB",
      "FAISS",
      "Pinecone",
      "Weaviate",
      "pgvector",
      "PostgreSQL",
      "Pandas",
      "NumPy",
    ],
  },
  {
    title: "Engineering & Deployment",
    blurb: "Taking a prototype to something people can use.",
    skills: [
      "Python",
      "FastAPI",
      "REST APIs",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Docker",
      "Kubernetes",
      "CI/CD (GitHub)",
      "AWS / GCP / Azure",
      "MLOps",
      "RAGAS",
      "Guardrails",
      "Observability",
    ],
  },
];

export type CertTopic = "AI & LLMs" | "Engineering" | "Algorithms" | "Professional";

export interface Certification {
  title: string;
  issuer: string;
  topic: CertTopic;
  date?: string;
  credentialId?: string;
  /** Overrides the default Coursera verification link */
  url?: string;
}

/** Coursera certificates verify at coursera.org/verify/<credential ID>. */
export const credentialUrl = (c: Certification) =>
  c.url ??
  (c.credentialId && !c.credentialId.startsWith("BI-") ? `https://www.coursera.org/verify/${c.credentialId}` : undefined);

/** From LinkedIn and the CV, newest first. Add new ones here — counts and filters update automatically. */
export const certifications: Certification[] = [
  { title: "Agentic AI", issuer: "DeepLearning.AI", topic: "AI & LLMs", date: "Oct 2026" },
  { title: "Generative AI with Large Language Models", issuer: "DeepLearning.AI", topic: "AI & LLMs" },
  { title: "Generative AI Engineering and Fine-Tuning Transformers", issuer: "IBM", topic: "AI & LLMs" },
  { title: "Deep Learning with PyTorch", issuer: "IBM", topic: "AI & LLMs" },
  { title: "Agile Project Management", issuer: "University of Colorado Boulder", topic: "Professional", date: "Feb 2026", credentialId: "MCXANNMG4IYI" },
  { title: "Project Planning and Execution", issuer: "University of Colorado Boulder", topic: "Professional", date: "Feb 2026", credentialId: "UTPQKAJFJZXU" },
  { title: "Project Management: Foundations and Initiation", issuer: "University of Colorado Boulder", topic: "Professional", date: "Feb 2026", credentialId: "X4VNKYRL446J" },
  { title: "Fundamentals of AI Agents Using RAG and LangChain", issuer: "IBM", topic: "AI & LLMs", date: "Nov 2025", credentialId: "K5PUKEMJEL8E" },
  { title: "Project: Generative AI Applications with RAG and LangChain", issuer: "IBM", topic: "AI & LLMs", date: "Nov 2025", credentialId: "OWDAQHN525EX" },
  { title: "Software Testing and Automation", issuer: "University of Minnesota", topic: "Engineering", credentialId: "RTSHXI1Y0C46" },
  { title: "Server-side JavaScript with Node.js", issuer: "NIIT", topic: "Engineering", date: "May 2025" },
  { title: "JavaScript for Web Development Competition", issuer: "Board Infinity", topic: "Engineering", date: "Jul 2024", credentialId: "BI-20240721-4307968" },
  { title: "HTML, CSS, and JavaScript for Web Developers", issuer: "Johns Hopkins University", topic: "Engineering", date: "May 2024" },
  { title: "ChatGPT for Beginners: Save Time with Microsoft Excel", issuer: "Coursera", topic: "AI & LLMs", date: "May 2024", credentialId: "TESD6MYW3J3M" },
  { title: "Algorithms on Strings", issuer: "UC San Diego", topic: "Algorithms", date: "May 2024", credentialId: "QHQG78ZNCQTT" },
  { title: "Approximation Algorithms and Linear Programming", issuer: "University of Colorado Boulder", topic: "Algorithms", date: "May 2024", credentialId: "ECQ36RKQQR23" },
  { title: "Dynamic Programming, Greedy Algorithms", issuer: "University of Colorado Boulder", topic: "Algorithms", date: "May 2024", credentialId: "86XK2LHPTGGR" },
  { title: "ChatGPT Playground for Beginners: Intro to NLP AI", issuer: "Coursera", topic: "AI & LLMs", date: "Apr 2024", credentialId: "BARUBSJ5HZ7L" },
  { title: "Build AI Apps with ChatGPT, DALL·E, and GPT-4", issuer: "Scrimba", topic: "AI & LLMs", date: "Apr 2024", credentialId: "QC3C6SST7EV4" },
  { title: "Learn to Code with AI", issuer: "Scrimba", topic: "AI & LLMs", date: "Apr 2024", credentialId: "Z5D4CSHMLM7P" },
  { title: "ChatGPT Advanced Data Analysis", issuer: "Vanderbilt University", topic: "AI & LLMs", date: "Apr 2024", credentialId: "XF2GNBYPLEME" },
  { title: "Prompt Engineering for ChatGPT", issuer: "Vanderbilt University", topic: "AI & LLMs", date: "Mar 2024", credentialId: "68WTJGQ9WHGY" },
  { title: "Introduction to Generative AI", issuer: "Google Cloud", topic: "AI & LLMs", date: "Feb 2024", credentialId: "NHX5PQJD2TKU" },
  { title: "Introduction to Large Language Models", issuer: "Google Cloud", topic: "AI & LLMs", date: "Feb 2024", credentialId: "ZZKP6TKKQNC2" },
  { title: "Generative AI Primer", issuer: "Vanderbilt University", topic: "AI & LLMs", date: "Feb 2024", credentialId: "WY9EEQHJJ26P" },
  { title: "Generative AI for Everyone", issuer: "DeepLearning.AI", topic: "AI & LLMs", date: "Feb 2024", credentialId: "TTMEV6REJQJC" },
  { title: "GenAI for Everyone", issuer: "Fractal Analytics", topic: "AI & LLMs", date: "Feb 2024", credentialId: "WZRGRKFXMNCT" },
  { title: "Communication Strategies for a Virtual Age", issuer: "University of Toronto", topic: "Professional", date: "Mar 2023" },
];

/** Headline count (LinkedIn certificates plus Coursera courses) */
export const certificationCount = "30+";

export const stats = [
  { value: 3, suffix: "", label: "LLM apps shipped with live demos" },
  { value: projects.filter((p) => p.live).length, suffix: "", label: "projects live on the web" },
  { value: 30, suffix: "+", label: "certifications & courses" },
  { value: 10, suffix: "", label: "retrieval strategies in NeoRAG" },
];
