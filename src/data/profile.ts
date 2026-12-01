export interface ServiceArea {
  num: string;
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  stack: string[];
}

export interface SkillGroup {
  category: string;
  tier: 'core' | 'familiar';
  description: string;
  items: string[];
}

export interface Credential {
  title: string;
  issuer: string;
  detail?: string;
}

export interface Award {
  placement: string;
  event: string;
  note?: string;
}

export const PROFILE = {
  fullName: 'Vedarathna A K',
  displayName: 'Veda Rathna',
  brandHandle: 'veda . rathna',
  roleTitle: 'Web Developer · Hosting & Homelab Infrastructure',
  location: 'Tamil Nadu, India',
  email: 'vedarathna057@gmail.com',
  github: 'https://github.com/Veda-rathna',
  linkedin: 'https://www.linkedin.com/in/veda-rathna/',
  availabilityBadge: 'Available for web development, hosting & homelab projects',
  heroHeadlinePrefix: 'I build web interfaces and run the',
  heroHeadlineHighlight: 'infrastructure underneath.',
  heroSubcopy:
    'I build responsive React & TypeScript web applications, pair them with clean Python backends, and manage self-hosted Docker, Linux, and Proxmox VE environments.',
  sessionCommands: [
    {
      cmd: '$ pct status 104 && docker ps --format "{{.Names}}"',
      lines: [
        'status: running  |  proxmox-ve 9.x / lxc',
        'cloudflared      uptime-kuma    navidrome',
        'adguard-home     immich-web     tailscale',
      ],
      status: 'homelab · zero-exposure tunnel + remote access',
    },
    {
      cmd: '$ npm run build && docker compose up -d web api',
      lines: [
        'vite: React + TypeScript + Tailwind CSS bundled',
        'api:  FastAPI + PostgreSQL container healthy',
        'proxy: reverse proxy & TLS routing active',
      ],
      status: '200 OK · deployed & monitored',
    },
    {
      cmd: '$ python -m ops_agent.probe --host pve-node-01',
      lines: [
        'lxc_containers ............... 100% healthy',
        'tailscale_mesh ............... connected',
        'uptime_kuma_monitors ......... all green',
      ],
      status: 'read-only telemetry · human-gated ops',
    },
  ],
  overviewParagraphs: [
    'I am a software developer specializing in full-stack web development, self-hosted infrastructure, Linux/Proxmox homelab administration, and Python backend engineering.',
    'On the frontend and web side, I build responsive interfaces, admin dashboards, and operator consoles using React, TypeScript, Vite, Tailwind CSS, and Bootstrap—connected cleanly to REST APIs and relational databases.',
    'On the hosting and infrastructure side, I independently operate a self-hosted homelab on Proxmox VE 9.x with LXC containers, Docker Compose, Cloudflare Tunnel, Tailscale, AdGuard Home, and Uptime Kuma. That hands-on environment directly informs how I package, deploy, monitor, and troubleshoot web applications.',
  ],
  approachPrinciples: [
    {
      title: 'Clean, responsive interfaces with real backends',
      body: 'Build accessible React, TypeScript, and Tailwind CSS frontends backed by structured REST APIs, validation, and clear error states.',
    },
    {
      title: 'Predictable hosting & containerized deployments',
      body: 'Package applications cleanly with Docker and Docker Compose, configure reverse proxies and tunnels safely, and avoid fragile manual server setups.',
    },
    {
      title: 'Observability, uptime & controlled access',
      body: 'Track service health with Uptime Kuma and Python telemetry, restrict remote entry via Tailscale and Cloudflare Tunnel, and keep sensitive operations auditable.',
    },
    {
      title: 'Practical automation & AI where it helps',
      body: 'Automate repetitive tasks, document processing, and reporting with Python—adding LLM or RAG capabilities only where they provide measurable value.',
    },
  ],
  preferredStacks: [
    {
      label: 'Frontend & Web Interfaces',
      items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'Vite', 'HTML5', 'CSS3'],
    },
    {
      label: 'Hosting, Homelab & Deployment',
      items: ['Proxmox VE', 'LXC', 'Linux', 'Docker', 'Docker Compose', 'Cloudflare Tunnel', 'Tailscale', 'Uptime Kuma'],
    },
    {
      label: 'Full-Stack Applications',
      items: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI or Django', 'PostgreSQL', 'Redis'],
    },
    {
      label: 'Backend & Applied AI',
      items: ['Python', 'Django / DRF', 'FastAPI', 'Google Gemini', 'AWS Bedrock', 'Ollama', 'LangGraph', 'ChromaDB'],
    },
  ],
  homelabServices: [
    'Proxmox VE 9.x',
    'LXC Containers',
    'Docker & Compose',
    'Tailscale',
    'Cloudflare Tunnel',
    'AdGuard Home',
    'Uptime Kuma',
    'Immich',
    'Navidrome',
    'Lidarr & Prowlarr',
    'qBittorrent / slskd / Soularr',
    'Lavalink',
    'Ollama & LM Studio',
  ],
  clientProjectTypes: [
    {
      category: 'Web & Frontend Development',
      examples: [
        'Responsive React, TypeScript & Tailwind CSS web applications',
        'Custom admin dashboards, operator consoles & internal tools',
        'Authentication, user management & frontend-to-API integration',
        'UI improvements, data visualizations & bug fixes on existing apps',
      ],
    },
    {
      category: 'Hosting, Homelab & Deployment',
      examples: [
        'Docker & Docker Compose packaging and self-hosted app setup',
        'Proxmox VE virtualization, LXC containers & Linux administration',
        'Reverse proxy, Cloudflare Tunnel & Tailscale remote access',
        'Uptime Kuma monitoring, health checks & service troubleshooting',
      ],
    },
    {
      category: 'Backends, Automation & AI',
      examples: [
        'FastAPI, Django / DRF & Flask REST APIs with PostgreSQL',
        'Python automation scripts, media/file queues & background jobs',
        'RAG knowledge assistants & PDF/invoice extraction pipelines',
        'Local LLM setups (Ollama / LM Studio) on private hardware',
      ],
    },
  ],
};

export const SERVICES: ServiceArea[] = [
  {
    num: '01',
    id: 'fullstack',
    title: 'Frontend & Full-Stack Web Development',
    summary:
      'Responsive websites, dashboards, and admin panels built with React, TypeScript, Vite, and Tailwind CSS—paired cleanly with Python REST APIs.',
    deliverables: [
      'React & TypeScript interfaces styled with Tailwind CSS or Bootstrap',
      'Custom admin dashboards, operator panels, and interactive data views',
      'Frontend-to-backend REST & WebSocket API integration with auth/RBAC',
      'Existing web application improvements, responsive polish, and bug fixes',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Bootstrap', 'HTML5 / CSS3'],
  },
  {
    num: '02',
    id: 'infra',
    title: 'Self-Hosting, Homelab & Infrastructure',
    summary:
      'Dockerized deployments, Proxmox VE virtualization, LXC container administration, secure remote tunneling, and uptime monitoring for self-hosted stacks.',
    deliverables: [
      'Docker and Docker Compose deployment, networking, and storage setup',
      'Proxmox VE virtualization, LXC container provisioning, and Linux admin',
      'Reverse proxy and zero-trust remote access via Cloudflare Tunnel & Tailscale',
      'Service monitoring with Uptime Kuma, Python telemetry, and troubleshooting',
    ],
    stack: ['Proxmox VE', 'LXC', 'Linux', 'Docker', 'Cloudflare Tunnel', 'Tailscale', 'Uptime Kuma'],
  },
  {
    num: '03',
    id: 'backend',
    title: 'Python Backend & REST API Engineering',
    summary:
      'Reliable APIs, relational data models, caching, background workers, and role-based access control using FastAPI, Django / DRF, or Flask.',
    deliverables: [
      'REST API design, OpenAPI documentation, and third-party API integrations',
      'Database architecture across PostgreSQL, MySQL, SQLite, and MongoDB',
      'Redis caching, Celery background processing, validation, and RBAC security',
      'Performance optimization, debugging, and extending existing backends',
    ],
    stack: ['Python', 'FastAPI', 'Django / DRF', 'Flask', 'PostgreSQL', 'Redis', 'SQLAlchemy'],
  },
  {
    num: '04',
    id: 'data',
    title: 'Database & Document Pipeline Engineering',
    summary:
      'Relational database design, migrations, document ingestion workflows, and hybrid SQL + vector indexing for searchable internal records.',
    deliverables: [
      'Schema design and query optimization in PostgreSQL, MySQL, and SQLite',
      'PDF and record ingestion pipelines with normalization and cleaning',
      'pgvector, ChromaDB, and FAISS semantic search integrations',
      'Data restructuring and structured validation with Pydantic',
    ],
    stack: ['PostgreSQL', 'pgvector', 'SQLite', 'MongoDB', 'ChromaDB', 'FAISS', 'Pandas'],
  },
  {
    num: '05',
    id: 'ai-genai',
    title: 'Applied AI, RAG & Multi-Agent Systems',
    summary:
      'Integrating cloud or self-hosted LLMs (Google Gemini, AWS Bedrock, Ollama, LM Studio) into web apps with source grounding and human review.',
    deliverables: [
      'Document Q&A and RAG chatbots grounded in source files and citations',
      'Local LLM inference setups via Ollama and LM Studio for private hosting',
      'Multi-agent workflows with LangGraph and AutoGen using structured outputs',
      'Deterministic guardrails, fallback paths, and human-in-the-loop gates',
    ],
    stack: ['Ollama', 'LM Studio', 'Google Gemini', 'AWS Bedrock', 'LangGraph', 'AutoGen'],
  },
  {
    num: '06',
    id: 'automation',
    title: 'Workflow Automation & Operational Tooling',
    summary:
      'Automating repetitive tasks, media/library pipelines, PDF extraction, and scheduled system checks with Python and background queues.',
    deliverables: [
      'Python automation scripts, webhook handlers, and background job queues',
      'Invoice, receipt, and PDF extraction with PyMuPDF and pdfplumber',
      'Automated quality verification, deduplication, and notification alerts',
      'Integrating external APIs cleanly into existing operational workflows',
    ],
    stack: ['Python', 'Celery', 'Pydantic', 'PyMuPDF', 'pdfplumber', 'AsyncIO'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend & Web Development',
    tier: 'core',
    description: 'Used to build responsive user interfaces, dashboards, and full-stack web applications.',
    items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Vite', 'Bootstrap', 'HTML5', 'CSS3'],
  },
  {
    category: 'Hosting, Homelab & Infrastructure',
    tier: 'core',
    description: 'Hands-on daily operation of self-hosted services, virtualization, remote access, and uptime monitoring.',
    items: ['Proxmox VE', 'LXC', 'Linux', 'Docker', 'Docker Compose', 'Cloudflare Tunnel', 'Tailscale', 'Uptime Kuma', 'AdGuard Home', 'Git'],
  },
  {
    category: 'Backend APIs & Databases',
    tier: 'core',
    description: 'Extensively used across projects for REST APIs, auth/RBAC, background queues, and persistent storage.',
    items: ['Python', 'FastAPI', 'Django', 'Django REST Framework', 'Flask', 'Pydantic', 'SQLAlchemy', 'PostgreSQL', 'SQLite', 'Redis', 'Celery', 'MySQL', 'MongoDB'],
  },
  {
    category: 'Applied AI, RAG & Self-Hosted Inference',
    tier: 'core',
    description: 'Hands-on implementation of RAG pipelines, multi-agent workflows, and local/cloud LLM integrations.',
    items: ['Ollama', 'LM Studio', 'Google Gemini', 'AWS Bedrock', 'LangGraph', 'AutoGen', 'LangChain', 'ChromaDB', 'FAISS', 'pgvector', 'Sentence Transformers'],
  },
  {
    category: 'Data, ML & Document Processing',
    tier: 'familiar',
    description: 'Applied in predictive modeling, PDF extraction, and analytics interfaces.',
    items: ['PyMuPDF', 'pdfplumber', 'Scikit-learn', 'XGBoost', 'SHAP', 'PyTorch', 'Hugging Face Transformers', 'spaCy', 'Pandas', 'NumPy', 'Streamlit'],
  },
  {
    category: 'Additional Languages & Tooling',
    tier: 'familiar',
    description: 'Technical familiarity and project-level usage alongside primary web, infra, and Python work.',
    items: ['SQL', 'Java', 'C', 'C++', 'Kotlin', 'psutil', 'GPUtil', 'WMI', 'FFmpeg', 'Discord API', 'Spotify API'],
  },
];

export const CERTIFICATIONS: Credential[] = [
  { title: 'NPTEL Computer Networks and Internet Protocol', issuer: 'NPTEL', detail: '63%' },
  { title: 'AWS Cloud Practitioner Essentials', issuer: 'AWS', detail: 'Course completion' },
  { title: 'MongoDB Basics for Students', issuer: 'MongoDB' },
  { title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional', issuer: 'Oracle', detail: '90%' },
  { title: 'Oracle AI Vector Search Professional', issuer: 'Oracle', detail: '90%' },
  { title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate', issuer: 'Oracle', detail: '98%' },
  { title: 'Oracle Cloud Infrastructure Data Science Professional', issuer: 'Oracle' },
];

export const AWARDS: Award[] = [
  {
    placement: 'First Place',
    event: 'Intra-Department Project Presentation Competition · R.M.K. Engineering College',
    note: 'Awarded for AutoMend',
  },
  {
    placement: 'First Place',
    event: 'College-Level Paper Presentation Competition · R.M.K. Engineering College',
  },
  {
    placement: 'Second Place',
    event: 'Anna University College of Engineering Guindy (CEG) Ideathon',
  },
  {
    placement: 'Participant',
    event: 'Code Red CTF · Kranti 2K26',
  },
];
