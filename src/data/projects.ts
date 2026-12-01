export type ProjectCategory =
  | 'All'
  | 'AI & Agents'
  | 'RAG & Healthcare'
  | 'Backend & Automation'
  | 'ML & Analytics';

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  status: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured: boolean;
  repoUrl: string;
  repoSlug: string;
  summary: string;
  problem: string;
  engineeringFocus: string;
  capabilities: string[];
  engineeringConcepts: string[];
  coreStack: string[];
  otherTools?: string[];
  note?: {
    label: string;
    items: string[];
    disclaimer: string;
  };
  previewKind:
    | 'invoiceguard'
    | 'aiops'
    | 'automend'
    | 'priorauth'
    | 'mediquery'
    | 'drugbot'
    | 'aurora'
    | 'paimana'
    | 'mou'
    | 'djpablo'
    | 'diabetes'
    | 'navidrome';
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'invoiceguard-ai',
    title: 'InvoiceGuard AI',
    subtitle: 'Multi-agent invoice extraction & exception handling with deterministic financial rules',
    year: '2026',
    status: 'Open source',
    category: 'AI & Agents',
    featured: true,
    repoUrl: 'https://github.com/Veda-rathna/invoiceguard-ai',
    repoSlug: 'github.com/Veda-rathna/invoiceguard-ai',
    summary:
      'An AI-assisted financial document processing platform that extracts structured invoice data, verifies arithmetic deterministically, checks PO and policy compliance, detects duplicates, and routes exceptions for human review.',
    problem:
      'Blindly trusting LLM output for financial approvals introduces silent arithmetic errors, missed duplicate invoices, and unexplainable rejections.',
    engineeringFocus:
      'Combines multimodal extraction (AWS Bedrock / Qwen3-VL) with deterministic arithmetic validation, PO matching, policy simulation, and confidence-aware human review queues so critical financial decisions are never delegated solely to a model.',
    capabilities: [
      'Multimodal invoice and receipt extraction into Pydantic-validated schemas',
      'Deterministic arithmetic validation and purchase order (PO) matching',
      'Policy compliance checks, policy simulation, and duplicate invoice detection',
      'Anomaly detection, risk scoring, and evidence-grounded explanations',
      'Confidence-aware human review routing',
    ],
    engineeringConcepts: [
      'Separation of probabilistic extraction from deterministic financial verification',
      'Multi-agent state orchestration with LangGraph & LangChain',
      'Relational persistence with PostgreSQL and SQLAlchemy',
    ],
    coreStack: ['Python', 'FastAPI', 'Pydantic', 'SQLAlchemy', 'PostgreSQL', 'LangGraph', 'LangChain', 'AWS Bedrock', 'React', 'TypeScript', 'Tailwind CSS'],
    otherTools: ['Qwen3-VL', 'Vite', 'PyMuPDF', 'Pillow'],
    note: {
      label: 'Repository-reported benchmark results',
      items: [
        '98.1% multimodal extraction accuracy',
        '98% exception detection precision/recall',
        '100% critical duplicate block recall',
        '380 ms average latency',
      ],
      disclaimer: 'These are project-reported benchmark claims from the repository, not independently verified production metrics.',
    },
    previewKind: 'invoiceguard',
  },
  {
    slug: 'ai-ops-agent',
    title: 'AI Ops Agent',
    subtitle: 'Controlled infrastructure diagnostics & remediation with allowlists and approval gates',
    year: '2026',
    status: 'Open source',
    category: 'AI & Agents',
    featured: true,
    repoUrl: 'https://github.com/Veda-rathna/AI-Ops-Agent',
    repoSlug: 'github.com/Veda-rathna/AI-Ops-Agent',
    summary:
      'An infrastructure operations assistant designed to inspect system health across Linux, Docker, and Proxmox environments and execute controlled remediation only after explicit human approval.',
    problem:
      'Unrestricted autonomous agents running shell commands on live infrastructure pose unacceptable operational and security risks.',
    engineeringFocus:
      'Enforces read-only diagnostic separation, strict command allowlisting, persistent approval gates before sensitive actions, post-action verification, backup/restore hooks, and full audit logging behind an operator dashboard.',
    capabilities: [
      'Read-only infrastructure diagnostics and system health monitoring',
      'Command allowlisting and controlled remediation workflows',
      'Mandatory human approval gates before sensitive state-changing actions',
      'Post-action verification, audit logging, and persistent sessions',
      'Backup/restore support and operator-facing API & dashboard',
    ],
    engineeringConcepts: [
      'Capability scoping and read/write tool boundary enforcement',
      'Persistent approval state machines and auditability',
      'Integrating AWS Bedrock reasoning with Linux, Docker, and Proxmox operations',
    ],
    coreStack: ['Python', 'FastAPI', 'Pydantic', 'AWS Bedrock', 'Linux', 'Docker', 'Proxmox', 'React'],
    previewKind: 'aiops',
  },
  {
    slug: 'automend',
    title: 'AutoMend',
    subtitle: 'Multi-agent computer diagnostic assistant blending live telemetry with AI reasoning',
    year: '2025',
    status: 'Open source · 1st Place',
    category: 'AI & Agents',
    featured: false,
    repoUrl: 'https://github.com/Veda-rathna/Automend---AI-Powered-Computer-Diagnostic-Assistant',
    repoSlug: 'github.com/Veda-rathna/Automend',
    summary:
      'An AI-powered computer diagnostic and troubleshooting platform that collects live hardware/software telemetry and translates it into repairable vs. non-repairable assessments, cost estimates, and upgrade recommendations.',
    problem:
      'Non-technical users struggle to interpret raw hardware telemetry, error logs, and compatibility constraints when diagnosing PC failures or planning upgrades.',
    engineeringFocus:
      'Pairs system telemetry collectors (CPU, GPU, OS, hardware sensors) with AutoGen multi-agent diagnostic workflows, an offline-oriented local LLM + rule-based fallback architecture, and OpenStreetMap service center discovery.',
    capabilities: [
      'Hardware and software telemetry collection and health monitoring',
      'Multi-agent conversational troubleshooting using AutoGen and Google Gemini',
      'Repairable vs. non-repairable issue classification & estimated repair cost',
      'Hardware fingerprinting, service history, and budget-aware upgrade suggestions',
      'Offline-oriented fallback with local model inference and rule-based reasoning',
      'Nearby computer service center discovery via OpenStreetMap',
    ],
    engineeringConcepts: [
      'Grounded diagnostics combining live OS/hardware telemetry with LLM synthesis',
      'Graceful degradation with local LLM and deterministic rule fallbacks',
      'Django REST Framework backend serving a React client',
    ],
    coreStack: ['Python', 'Django REST Framework', 'React', 'AutoGen', 'Google Gemini', 'Local LLM'],
    otherTools: ['psutil', 'GPUtil', 'WMI', 'LibreHardwareMonitor', 'OpenStreetMap'],
    previewKind: 'automend',
  },
  {
    slug: 'prior-auth-policy-companion',
    title: 'Prior Auth Policy Companion',
    subtitle: 'Controlled healthcare prior authorization triage grounded in coverage policies',
    year: '2026',
    status: 'Open source',
    category: 'RAG & Healthcare',
    featured: false,
    repoUrl: 'https://github.com/Veda-rathna/prior-auth-policy-companion',
    repoSlug: 'github.com/Veda-rathna/prior-auth-policy-companion',
    summary:
      'An AI-assisted healthcare policy evaluation system that assesses prior authorization requests against jurisdiction rules, effective dates, clinical codes, and retrieved coverage policies.',
    problem:
      'Prior authorization reviews require matching clinical codes and documentation against dense, jurisdiction-specific policies where hallucinated approvals or missed exclusions are unacceptable.',
    engineeringFocus:
      'Built a controlled decision-support pipeline where deterministic policy exclusions override model recommendations, missing documentation is surfaced explicitly, and a critic/verification step checks fused evidence before human review.',
    capabilities: [
      'HCPCS, CPT, and ICD-10 code evaluation with policy & jurisdiction checks',
      'Effective-date validation and semantic policy retrieval via pgvector',
      'Multi-agent clinical analysis, evidence fusion, and critic verification',
      'Explicit handling of missing documentation and human-review dispositions',
      'Deterministic policy exclusions that override AI recommendations',
    ],
    engineeringConcepts: [
      'Hybrid relational + pgvector semantic retrieval in PostgreSQL',
      'Critic-verifier multi-agent pattern with deterministic rule overrides',
    ],
    coreStack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'AWS Bedrock'],
    previewKind: 'priorauth',
  },
  {
    slug: 'mediquery',
    title: 'MediQuery',
    subtitle: 'Privacy-aware patient health record assistant with grounded RAG & RBAC',
    year: '2025',
    status: 'Open source',
    category: 'RAG & Healthcare',
    featured: false,
    repoUrl: 'https://github.com/Veda-rathna/MediQuery-AI-Powered-Patient-Health-Record-Assistant',
    repoSlug: 'github.com/Veda-rathna/MediQuery',
    summary:
      'A healthcare information assistant that normalizes heterogeneous hospital records into a semantic vector store for grounded clinical summaries and role-restricted Q&A using local inference.',
    problem:
      'Patient records arrive fragmented across incompatible hospital formats, making rapid retrieval difficult while requiring strict privacy and grounded answers.',
    engineeringFocus:
      'Constructs a document normalization and ingestion pipeline backed by ChromaDB and Sentence Transformers (`all-MiniLM-L6-v2`), pairing local LLM inference (LM Studio) with role-based access control and privacy-aware redaction.',
    capabilities: [
      'Ingestion and normalization of heterogeneous hospital medical records',
      'Semantic search and RAG over patient history using ChromaDB',
      'AI-generated clinical summaries and context-aware Q&A',
      'Role-based access control (RBAC) and privacy-aware redaction',
      'Local inference via LM Studio to keep sensitive records local',
    ],
    engineeringConcepts: [
      'Document normalization and local embedding pipelines',
      'Source-grounded RAG with RBAC and redaction boundaries',
    ],
    coreStack: ['Python', 'Flask', 'React', 'Tailwind CSS', 'ChromaDB', 'Sentence Transformers', 'LM Studio'],
    otherTools: ['Vite', 'all-MiniLM-L6-v2'],
    previewKind: 'mediquery',
  },
  {
    slug: 'healthcare-drug-chatbot',
    title: 'Drug Information Chatbot',
    subtitle: 'Prescribing-information PDF Q&A with page-level source citations',
    year: '2025',
    status: 'Open source',
    category: 'RAG & Healthcare',
    featured: false,
    repoUrl: 'https://github.com/Veda-rathna/Healthcare-Drug-Information-Chatbot',
    repoSlug: 'github.com/Veda-rathna/Healthcare-Drug-Information-Chatbot',
    summary:
      'A document-intelligence chatbot enabling lookup of medication information directly from official prescribing-information PDFs with page-level references.',
    problem:
      'General-purpose LLMs frequently conflate dosages, contraindications, and warnings when answering medication questions without strict document grounding.',
    engineeringFocus:
      'Implements a FastAPI PDF ingestion, chunking, and dual vector-index (ChromaDB / FAISS) retrieval pipeline that forces local LLM answers to cite exact source documents and page numbers.',
    capabilities: [
      'PDF ingestion, text extraction, chunking, and semantic indexing',
      'Vector retrieval across ChromaDB and FAISS backends',
      'Context-grounded medication Q&A with source and page-level citations',
      'Local LLM execution with FastAPI backend and React UI',
    ],
    engineeringConcepts: [
      'Metadata-preserving PDF chunking for verifiable page citations',
      'Retrieval-first generation to minimize unsupported claims',
    ],
    coreStack: ['Python', 'FastAPI', 'React', 'ChromaDB', 'FAISS', 'Local LLMs'],
    previewKind: 'drugbot',
  },
  {
    slug: 'aurora',
    title: 'AURORA',
    subtitle: 'Multi-agent digital twin for industrial & compute resource optimization',
    year: '2026',
    status: 'Open source',
    category: 'AI & Agents',
    featured: false,
    repoUrl: 'https://github.com/Veda-rathna/AURORA---Autonomous-Unified-Resource-Optimization---Resilience-Architecture',
    repoSlug: 'github.com/Veda-rathna/AURORA',
    summary:
      'A multi-agent digital twin platform combining physics-based simulation, forecasting, and human-approved autonomous coordination for energy, cooling, factory, and compute workloads.',
    problem:
      'Coordinating energy storage, cooling, EV charging, and compute loads across dynamic conditions is difficult to test safely without a simulation-backed orchestration layer.',
    engineeringFocus:
      'Pairs a physics-based digital twin and FastAPI WebSocket telemetry stream with specialized optimization agents operating in monitoring, recommendation, or human-approved controlled autonomy modes with full audit logs.',
    capabilities: [
      'Physics-based digital twin simulation and resource/energy forecasting',
      'Multi-agent optimization for factory, compute, cooling, EV, and storage loads',
      'Central orchestration with monitoring, recommendation, and controlled autonomy modes',
      'Real-time WebSocket updates, React TypeScript console, and audit logs',
    ],
    engineeringConcepts: [
      'Digital twin simulation coupled with multi-agent coordination',
      'Graduated autonomy modes with human approval checkpoints',
    ],
    coreStack: ['Python', 'FastAPI', 'React', 'TypeScript', 'WebSockets', 'SQLite'],
    previewKind: 'aurora',
  },
  {
    slug: 'paimana-ai',
    title: 'PAIMANA AI',
    subtitle: 'Predictive infrastructure cost-overrun & schedule-slippage intelligence (SIH 2026)',
    year: '2026',
    status: 'Open source · SIH 2026',
    category: 'ML & Analytics',
    featured: false,
    repoUrl: 'https://github.com/Veda-rathna/SIH-2026',
    repoSlug: 'github.com/Veda-rathna/SIH-2026',
    summary:
      'A predictive analytics and explainable decision-support platform built for Smart India Hackathon 2026 (PS 26103) to forecast project cost overruns and schedule slippage.',
    problem:
      'Large infrastructure programs often identify budget overruns and schedule delays too late for corrective action, and opaque risk scores lack stakeholder trust.',
    engineeringFocus:
      'Combines XGBoost and Scikit-learn forecasting with SHAP feature attributions, peer benchmarking, monthly delta analysis, prescriptive recommendations, and AWS Bedrock executive summaries.',
    capabilities: [
      'Cost overrun prediction and project schedule slippage forecasting',
      'Composite risk scoring and early-warning notifications',
      'Model explainability via SHAP alongside peer benchmarking and monthly change tracking',
      'Prescriptive recommendations and AI-assisted executive summaries',
    ],
    engineeringConcepts: [
      'Tabular ML risk modeling paired with SHAP local/global explainability',
      'Containerized FastAPI + PostgreSQL/SQLite + React TypeScript architecture',
    ],
    coreStack: ['Python', 'FastAPI', 'React', 'TypeScript', 'XGBoost', 'Scikit-learn', 'SHAP', 'AWS Bedrock', 'PostgreSQL', 'Docker'],
    otherTools: ['SQLite'],
    previewKind: 'paimana',
  },
  {
    slug: 'mou-management-system',
    title: 'MOU Management System',
    subtitle: 'Institutional agreement lifecycle, external e-signatures & AI clause risk review',
    year: '2025',
    status: 'Open source',
    category: 'Backend & Automation',
    featured: false,
    repoUrl: 'https://github.com/Veda-rathna/mou_management_system',
    repoSlug: 'github.com/Veda-rathna/mou_management_system',
    summary:
      'A Django-based Memorandum of Understanding platform managing partner records, agreement lifecycles, external digital signatures, expiry alerts, and bulk NLP clause/risk analysis.',
    problem:
      'Institutions tracking dozens of MOUs across spreadsheets miss renewal deadlines, lack audit trails, and spend hours manually reviewing missing or risky clauses.',
    engineeringFocus:
      'Built a full Django + Celery + Redis lifecycle platform integrating Transformers, Sentence Transformers, PyTorch, and spaCy to run bulk PDF clause analysis, missing-clause checks, and risk scoring asynchronously.',
    capabilities: [
      'MOU lifecycle tracking, partner management, search, filtering, and activity logging',
      'PDF text extraction and secure digital signature workflow via external links',
      'Automated expiry alerts and Celery/Redis asynchronous bulk document analysis',
      'AI-based clause analysis, missing-clause detection, compliance checks, and risk scoring',
    ],
    engineeringConcepts: [
      'Asynchronous NLP document pipelines with Celery and Redis',
      'Relational workflow & audit modeling in Django + PostgreSQL',
    ],
    coreStack: ['Python', 'Django', 'PostgreSQL', 'Celery', 'Redis', 'PyTorch', 'Sentence Transformers', 'Bootstrap'],
    otherTools: ['Transformers', 'spaCy', 'SQLite'],
    previewKind: 'mou',
  },
  {
    slug: 'qobuz-navidrome-downloader',
    title: 'Qobuz–Navidrome Downloader',
    subtitle: 'Automated Hi-Res FLAC acquisition, verification & Navidrome library sync',
    year: '2025',
    status: 'Open source',
    category: 'Backend & Automation',
    featured: true,
    repoUrl: 'https://github.com/Veda-rathna/qobuz-navidrome-downloader',
    repoSlug: 'github.com/Veda-rathna/qobuz-navidrome-downloader',
    summary:
      'A containerized FastAPI automation tool that queues, downloads, verifies FLAC/Hi-Res audio integrity, deduplicates, tags artwork, and syncs directly with a self-hosted Navidrome server.',
    problem:
      'Manually acquiring, verifying lossless quality, embedding metadata/artwork, and avoiding duplicates for a self-hosted music library is tedious and error-prone.',
    engineeringFocus:
      'Implements a persistent SQLite-backed download queue with background workers, retry/cancellation controls, quality verification, and Subsonic API integration packaged in Docker.',
    capabilities: [
      'Persistent download queue with background processing, progress tracking, retry & cancel',
      'FLAC and Hi-Res audio quality verification and duplicate detection',
      'Metadata tagging, cover artwork management, and Navidrome Subsonic API sync',
    ],
    engineeringConcepts: [
      'Resilient background job queue state management with SQLite and FastAPI',
      'Self-hosted media pipeline integration in Docker',
    ],
    coreStack: ['Python', 'FastAPI', 'SQLite', 'Docker', 'Navidrome Subsonic API'],
    previewKind: 'navidrome',
  },
  {
    slug: 'dj-pablo',
    title: 'DJ Pablo',
    subtitle: 'Async Discord music bot with Spotify/YouTube queues & per-server EQ presets',
    year: '2024',
    status: 'Open source',
    category: 'Backend & Automation',
    featured: false,
    repoUrl: 'https://github.com/Veda-rathna/DJ-Pablo',
    repoSlug: 'github.com/Veda-rathna/DJ-Pablo',
    summary:
      'An open-source Discord music bot built on AsyncIO, Lavalink, and FFmpeg supporting Spotify and YouTube playback, interactive slash commands/buttons, and persistent per-server settings.',
    problem:
      'Delivering responsive, low-latency audio playback and multi-track playlist queueing across Discord guilds without blocking the event loop.',
    engineeringFocus:
      'Leverages Python AsyncIO for concurrent playlist fetching from the Spotify API, Lavalink audio streaming, interactive UI components, and per-server equalizer presets.',
    capabilities: [
      'Spotify playlist fetching and YouTube playback via Lavalink & FFmpeg',
      'Asynchronous queue management with interactive slash commands and buttons',
      'Per-server equalizer presets, persistent guild settings, and auth/error handling',
    ],
    engineeringConcepts: [
      'Non-blocking AsyncIO concurrency and external audio node orchestration',
      'Interactive stateful UI components inside Discord API',
    ],
    coreStack: ['Python', 'AsyncIO', 'Discord API', 'Spotify API', 'FFmpeg', 'Lavalink'],
    previewKind: 'djpablo',
  },
  {
    slug: 't2d-genome-risk-prediction',
    title: 'T2D Genome Risk Prediction',
    subtitle: 'Research ML framework combining polygenic & clinical risk factors with SHAP',
    year: '2025',
    status: 'Research framework',
    category: 'ML & Analytics',
    featured: false,
    repoUrl: 'https://github.com/Veda-rathna/T2D-genome-risk-prediction',
    repoSlug: 'github.com/Veda-rathna/T2D-genome-risk-prediction',
    summary:
      'A research-oriented machine learning framework exploring the integration of polygenic risk scores and clinical variables for Type 2 diabetes risk modeling and explainability.',
    problem:
      'Exploring how genetic risk scores and clinical features interact in predictive modeling while keeping feature contributions interpretable.',
    engineeringFocus:
      'Combines polygenic risk score preprocessing with XGBoost and Scikit-learn modeling, SHAP explainability visualizations, and an interactive Streamlit exploration interface.',
    capabilities: [
      'Genetic risk factor and polygenic risk score (PRS) processing',
      'Clinical feature preprocessing and research dataset integration',
      'Predictive modeling with XGBoost/Scikit-learn and SHAP risk visualization',
    ],
    engineeringConcepts: [
      'Feature fusion across genetic and clinical tabular data',
      'Cross-validated evaluation and SHAP interpretability',
    ],
    coreStack: ['Python', 'Streamlit', 'XGBoost', 'Scikit-learn', 'SHAP', 'Pandas', 'NumPy'],
    note: {
      label: 'Reported experimental results',
      items: ['5-fold cross-validation AUC: 0.839', 'Holdout AUC: 0.826'],
      disclaimer: 'This project is a research framework only and is not clinically validated or intended for medical diagnosis.',
    },
    previewKind: 'diabetes',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & Agents',
  'RAG & Healthcare',
  'Backend & Automation',
  'ML & Analytics',
];
