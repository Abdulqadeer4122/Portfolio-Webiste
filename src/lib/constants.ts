// ─────────────────────────────────────────────
//  NAVIGATION
// ─────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

// ─────────────────────────────────────────────
//  HERO
// ─────────────────────────────────────────────
export const TYPING_PHRASES = [
  'AI Backend Engineer',
  'Generative AI Specialist',
  'FastAPI Expert',
  'Multi-Agent Architect',
]

export const BIO =
  "I build production-grade AI systems — from advanced RAG pipelines to multi-agent orchestrations — that ship and scale. 2+ years turning LLM concepts into real products at Datics.ai."

// ─────────────────────────────────────────────
//  ABOUT / SERVICES
// ─────────────────────────────────────────────
export const SERVICES = [
  {
    iconKey: 'chip',
    title: 'AI/LLM Backend Development',
    description:
      'Production-grade APIs powered by LLMs with structured outputs, tool calling, and token optimization.',
  },
  {
    iconKey: 'search-db',
    title: 'RAG System Architecture',
    description:
      'Hybrid search systems combining semantic vectors with Elasticsearch for precise, contextual retrieval.',
  },
  {
    iconKey: 'network',
    title: 'Multi-Agent Orchestration',
    description:
      'LangGraph-powered autonomous agent pipelines with human-in-the-loop safety and stateful memory.',
  },
  {
    iconKey: 'layers',
    title: 'SaaS Platform Development',
    description:
      'Full-stack platforms with Stripe billing, RBAC, real-time features, and AWS deployment.',
  },
]

// ─────────────────────────────────────────────
//  SKILLS
// ─────────────────────────────────────────────
export const SKILLS = [
  {
    category: 'Languages & Frameworks',
    color: 'border-blue-500/50 text-blue-400 bg-blue-500/5',
    items: ['Python', 'FastAPI (Async)', 'Django', 'Flask', 'RESTful APIs'],
  },
  {
    category: 'Generative AI & LLM',
    color: 'border-purple-500/50 text-purple-400 bg-purple-500/5',
    items: [
      'Advanced RAG',
      'LangChain',
      'LangGraph',
      'Multi-Agent Systems',
      'Tool Calling',
      'Prompt Engineering',
      'Agentic Workflows',
    ],
  },
  {
    category: 'Search & Databases',
    color: 'border-emerald-500/50 text-emerald-400 bg-emerald-500/5',
    items: ['Elasticsearch', 'PostgreSQL', 'PGVector', 'FAISS', 'Redis', 'SQLite'],
  },
  {
    category: 'Auth & Security',
    color: 'border-red-500/50 text-red-400 bg-red-500/5',
    items: ['JWT', 'RBAC', 'Google OAuth', 'OTP Verification'],
  },
  {
    category: 'DevOps & Cloud',
    color: 'border-orange-500/50 text-orange-400 bg-orange-500/5',
    items: ['Docker', 'AWS (EC2, RDS, S3)', 'Nginx', 'Celery', 'RabbitMQ'],
  },
  {
    category: 'Integrations',
    color: 'border-gold/50 text-gold bg-gold/5',
    items: ['Stripe Billing', 'Financial APIs', 'Microservices Architecture'],
  },
]

// ─────────────────────────────────────────────
//  EXPERIENCE
// ─────────────────────────────────────────────
export const EXPERIENCE = [
  {
    title: 'Python / AI Backend Engineer',
    company: 'Datics.ai',
    period: 'Apr 2024 – Present',
    location: 'Lahore, Pakistan',
    description:
      'Building production AI systems including advanced RAG chatbots, multi-agent SaaS platforms, and AI-powered process modelling tools. Working under the leadership of CTO Rana Umar Majeed.',
    highlights: [
      'Built advanced RAG chatbots with hybrid search (vector + Elasticsearch)',
      'Architected multi-agent SaaS platforms using LangGraph with HITL safety',
      'Developed AI-powered process modelling tools with Stripe subscription billing',
      'Deployed production systems on AWS EC2 with Docker + Nginx',
    ],
  },
  {
    title: 'Python Developer',
    company: 'Freelance',
    period: 'Jan 2023 – Present',
    location: 'Remote',
    description:
      'Designed secure REST APIs with JWT auth and RBAC for international clients. Built web applications using Django and Flask with third-party API integrations and AI-powered backend solutions.',
    highlights: [
      'Designed secure REST APIs with JWT auth and RBAC for international clients',
      'Built Django/Flask web applications with third-party API integrations',
      'Delivered AI-powered backend solutions across multiple domains',
      'Maintained 100% client satisfaction across all engagements',
    ],
  },
]

// ─────────────────────────────────────────────
//  PROJECTS
//  Replace NOVARIS_DEMO_LINK, SYLA_DEMO_LINK,
//  TAG_DEMO_LINK, FLZR_DEMO_LINK with your
//  actual Google Drive share links.
// ─────────────────────────────────────────────
export const PROJECTS = [
  {
    id: 'novaris',
    name: 'Novaris — AI Personal Assistant',
    tagline: 'Full-stack AI assistant built in 2-3 days with Claude Code',
    description:
      "Multi-agent system built on LangChain's supervisor pattern with Human-in-the-Loop safety.",
    details: [
      'Supervisor Agent (GPT-3.5-turbo) routes messages to specialist agents and synthesizes clean responses',
      'Email Agent reads Gmail, surfaces important emails, drafts replies — sends ONLY after user approval',
      'Calendar Agent parses natural language scheduling, checks availability, creates events with approval',
      'Finance Agent tracks expenses by category, monitors budgets, alerts at 80% threshold, and reminds about upcoming bills — all stored in PostgreSQL',
      'Human-in-the-Loop: LangGraph pauses before any irreversible action, surfaces Approve/Edit/Reject card in UI',
      'PostgresSaver checkpointer persists state across server restarts',
      'Custom dark navy + gold UI built from scratch with Next.js 14 and Tailwind',
    ],
    tech: [
      'LangChain', 'LangGraph', 'GPT-4o', 'FastAPI', 'SSE Streaming',
      'JWT', 'Google OAuth2', 'PostgreSQL', 'SQLAlchemy', 'Alembic',
      'Next.js 14', 'Tailwind CSS',
    ],
    demoLink: 'https://drive.google.com/file/d/1Lk5lrlOwAw-5sJh0VMgNB7Cyz7wrZgoI/view?usp=sharing',
    image: '/images/projects/novaris.png',
  },
  {
    id: 'syla',
    name: 'SYLA AI Chatbot',
    tagline: 'Hybrid RAG system that reduced irrelevant LLM responses by 40%',
    description:
      'Advanced RAG system with Elasticsearch for precise, contextual retrieval at conversational latency.',
    details: [
      'Hybrid RAG combining semantic vector search with structured Elasticsearch filtering',
      'Faceted filtering on indexed business data for real-time retrieval at conversational latency',
      'Agent-based tool-calling architecture using LangGraph with intent classification',
      'Dynamic response formatting — LLM outputs structured into UI-renderable JSON via async FastAPI',
    ],
    tech: ['FastAPI', 'Elasticsearch', 'LangChain', 'LangGraph', 'PostgreSQL', 'PGVector', 'Redis', 'Docker'],
    demoLink: 'https://drive.google.com/file/d/1k7zjfNh2QKMeEpMpVnu6FWV3KRHvZY8H/view?usp=sharing',
    image: '/images/projects/syla.png',
  },
  {
    id: 'sales-agent',
    name: 'AI Sales Agent Platform',
    tagline: 'Multi-tenant AI chatbot SaaS with 60% faster onboarding',
    description:
      'Multi-tenant SaaS platform with document ingestion, seamless AI ↔ human routing, and automated onboarding.',
    details: [
      'Document ingestion pipeline with vector embedding storage and dynamic chatbot embedding on client websites',
      'Real-time chat with seamless AI ↔ human agent routing and RBAC',
      'Celery + Redis automated onboarding, reducing manual setup time by 60%',
      'AWS EC2 deployment with Docker and Nginx reverse proxy',
    ],
    tech: ['FastAPI', 'PostgreSQL', 'PGVector', 'Celery', 'Redis', 'AWS EC2', 'Docker', 'Nginx'],
    demoLink: null,
    image: '/images/projects/sales-agent.jpg',
  },
  {
    id: 'tag',
    name: 'TAG — AI Process Modelling',
    tagline: 'Create business process models through natural language',
    description:
      'AI-powered tool that converts natural language to business process diagrams with Stripe subscription billing.',
    details: [
      'Natural language instructions to create and manage business process diagrams — no manual editing',
      'LangGraph stateful memory for persistent multi-turn conversation context',
      'Stripe subscription billing with tiered access control and API usage limits',
      'Admin ACL panel for user permission management across tenants',
      'Real-time diagram update endpoints via async FastAPI',
    ],
    tech: ['FastAPI', 'LangGraph', 'LangChain', 'Stripe', 'PostgreSQL', 'Redis', 'Docker', 'JWT', 'RBAC'],
    demoLink: 'https://drive.google.com/file/d/19U3arYdA88c7OPfJW87Hg-CkiyxmcmvZ/view?usp=sharing',
    image: '/images/projects/tag.png',
  },
  {
    id: 'hr-assistant',
    name: 'AI HR Assistant',
    tagline: 'Multi-stage recruitment agent with automated CV scoring',
    description:
      'Automated recruitment platform with CV scoring, interview generation, and multi-agent orchestration.',
    details: [
      'Automatic CV review, ATS scoring, and eligibility recommendations',
      'Dynamic role-specific technical and behavioral interview question generation',
      'Automated answer evaluation with detailed feedback reports and suitability ratings',
      'LangGraph multi-agent orchestration with seamless handoff between CV review, question generation, and assessment agents',
    ],
    tech: ['FastAPI', 'LangGraph', 'LangChain', 'PostgreSQL', 'PGVector', 'Redis', 'Docker'],
    demoLink: null,
    image: '/images/projects/hr-assistant.jpg',
  },
  {
    id: 'srs-generator',
    name: 'SRS Generator',
    tagline: '4-agent pipeline that reduced SRS preparation time by 70%',
    description:
      'Multi-agent documentation system that generates IEEE-compliant Software Requirements Specifications.',
    details: [
      'Autonomous pipeline: Interviewer → Summarizer → Generator → Reviewer agents using LangGraph',
      'Iterative refinement loop: Reviewer validates and triggers regeneration until quality thresholds are met',
      'IEEE-compliant Software Requirements Specification output',
    ],
    tech: ['LangGraph', 'LangChain', 'FastAPI', 'PostgreSQL'],
    demoLink: null,
    image: '/images/projects/srs-generator.jpg',
  },
  {
    id: 'trading-assistant',
    name: 'AI Trading Assistant Platform',
    tagline: 'Real-time trading insights with LangGraph agent workflows',
    description:
      'Trading platform with real-time financial data ingestion, LangGraph agents, and Stripe subscription control.',
    details: [
      'Real-time financial API integrations for live market data ingestion and analysis',
      'LangGraph agent workflow for news-based trading decision insights',
      'Stripe subscription control with API usage rate limiting per tier',
      'Full auth stack: Google OAuth + OTP verification + admin analytics panel',
    ],
    tech: ['FastAPI', 'LangGraph', 'Stripe', 'PostgreSQL', 'Redis', 'Docker', 'Google OAuth'],
    demoLink: null,
    image: '/images/projects/trading-assistant.jpg',
  },
]

// ─────────────────────────────────────────────
//  EDUCATION
// ─────────────────────────────────────────────
export const EDUCATION = {
  degree: 'MS Artificial Intelligence',
  institution: 'Islamia University Bahawalpur',
  location: 'Pakistan',
  certifications: [
    'Multimodal LLM Applications',
    'RAG Systems & Video-based Retrieval',
    'LangGraph & Agent Orchestration',
  ],
}

// ─────────────────────────────────────────────
//  CONTACT
//  Update linkedin and github with your real URLs
// ─────────────────────────────────────────────
export const CONTACT = {
  email: 'abdul.qadeer4122@gmail.com',
  phone: '+92-300-4122050',
  location: 'Lahore, Pakistan',
  linkedin: 'https://linkedin.com/in/abdulqadeer',
  github: 'https://github.com/abdulqadeer',
}

// Tech badge color map — used in Projects section
export const TECH_COLORS: Record<string, string> = {
  FastAPI:        'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  Django:         'bg-green-600/10 text-green-500 border-green-600/30',
  Flask:          'bg-slate-500/10 text-slate-400 border-slate-500/30',
  LangChain:      'bg-purple-500/10 text-purple-400 border-purple-500/30',
  LangGraph:      'bg-violet-600/10 text-violet-300 border-violet-600/30',
  'GPT-4o':       'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
  'SSE Streaming':'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
  PostgreSQL:     'bg-blue-500/10 text-blue-400 border-blue-500/30',
  PGVector:       'bg-blue-600/10 text-blue-300 border-blue-600/30',
  SQLAlchemy:     'bg-blue-700/10 text-blue-300 border-blue-700/30',
  Alembic:        'bg-sky-600/10 text-sky-400 border-sky-600/30',
  Redis:          'bg-red-500/10 text-red-400 border-red-500/30',
  Elasticsearch:  'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
  Docker:         'bg-cyan-600/10 text-cyan-400 border-cyan-600/30',
  'AWS EC2':      'bg-orange-500/10 text-orange-400 border-orange-500/30',
  Nginx:          'bg-lime-600/10 text-lime-500 border-lime-600/30',
  Celery:         'bg-teal-500/10 text-teal-400 border-teal-500/30',
  'Next.js 14':   'bg-slate-400/10 text-slate-300 border-slate-400/30',
  'Tailwind CSS': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
  Stripe:         'bg-indigo-600/10 text-indigo-400 border-indigo-600/30',
  JWT:            'bg-pink-500/10 text-pink-400 border-pink-500/30',
  RBAC:           'bg-rose-500/10 text-rose-400 border-rose-500/30',
  'Google OAuth': 'bg-red-600/10 text-red-400 border-red-600/30',
  'Google OAuth2':'bg-red-600/10 text-red-400 border-red-600/30',
}

export const getTechColor = (tech: string): string =>
  TECH_COLORS[tech] ?? 'bg-gold/10 text-gold border-gold/30'
