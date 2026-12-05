/**
 * Single source of truth for every word on the site.
 * Sources: resume (google.pdf, Nov 2026) and the public READMEs at github.com/yashi-29.
 * Edit text here — layout components read from this file only.
 */

export const site = {
  name: 'Yashi Mishra',
  url: 'https://yashi-29.github.io',
  email: 'yashimishra051@gmail.com',
  github: 'https://github.com/yashi-29',
  linkedin: 'https://www.linkedin.com/in/yashimishra29',
  resume: '/media/Yashi_Mishra_Resume.pdf',
  photo: { webp: '/media/profile.webp', jpg: '/media/profile.jpg' },
  timezone: 'Asia/Kolkata',
  roles: ['AI/ML Engineer', 'Agentic AI Builder', 'GenAI & LLM Systems', 'AI Product Engineer'],
};

export const sections = [
  { id: 'query', num: '00', label: 'Query' },
  { id: 'context', num: '01', label: 'Context' },
  { id: 'runs', num: '02', label: 'Runs' },
  { id: 'artifacts', num: '03', label: 'Artifacts' },
  { id: 'index', num: '04', label: 'Index' },
  { id: 'signals', num: '05', label: 'Signals' },
  { id: 'respond', num: '06', label: 'Respond' },
] as const;

/* ------------------------------------------------------------------ HERO */

export type AnswerFrag = { text: string } | { cite: number; href: string };

export const hero: {
  thesis: string;
  intro: string;
  query: string;
  answer: AnswerFrag[];
  sources: { n: number; title: string; note: string; href: string }[];
} = {
  thesis: 'AI that shows its work.',
  intro:
    'I build agents, retrieval systems and vision pipelines that ground every output in evidence — a citation, a timestamp, a validated step. Currently an AI intern at QAble Testlab, leading the team behind an autonomous testing agent.',
  query: 'what does yashi build?',
  // Each fragment is streamed in order. `cite` renders a red citation linking to `href`.
  answer: [
    { text: 'Agents that explore live web apps and document what they find' },
    { cite: 1, href: '#run-atlas' },
    { text: ', retrieval systems that cite their own sources' },
    { cite: 2, href: '#echograph' },
    { text: ', and vision pipelines that ground every alert to the second it happened' },
    { cite: 3, href: '#vega' },
    { text: '.' },
  ],
  sources: [
    { n: 1, title: 'Atlas', note: 'autonomous testing agent · team lead · 70–85% less discovery time', href: '#run-atlas' },
    { n: 2, title: 'EchoGraph', note: 'hybrid RAG · reciprocal rank fusion · confirmation-gated actions', href: '#echograph' },
    { n: 3, title: 'VEGA', note: 'YOLOv8 + pose · sustained-evidence alerts · label-leakage audit', href: '#vega' },
  ],
};

/* --------------------------------------------------------------- CONTEXT */

export const about = {
  lede: 'I care about the distance between a model that works in a notebook and a system people can actually trust.',
  body: [
    'B.Tech in AI & ML at Silver Oak University; AI intern at QAble Testlab, leading a small team building autonomous testing agents.',
    'Most of that distance is engineering, not modelling — retrieval that knows when it has nothing relevant, agents that ask before they act, numbers that survive an honest split. I like reading papers and I like shipping; my best work happens where the two meet.',
  ],
  principles: [
    { k: 'Ground it', v: 'Outputs carry their evidence — a citation, a frame, a timestamp.' },
    { k: 'Gate it', v: 'Models propose; validated, deterministic code decides and executes.' },
    { k: 'Measure it honestly', v: 'A lower number on a fair split beats a flattering one on a leaky split.' },
    { k: 'Ship it', v: 'Requirements, priorities, sprints — research only counts once someone uses it.' },
  ],
};

/* ------------------------------------------------------------------ RUNS */

export type Run = {
  id: string;
  name: string;
  kind: string;
  role: string;
  summary: string;
  steps: string[];
  details: string[];
  metric?: { value: string; label: string; sub?: string };
  invariant?: string;
  tags: string[];
};

export const employer = {
  company: 'QAble Testlab Private Limited',
  title: 'AI Intern · Full-time · On-site',
  period: 'May 2026 — Present',
};

export const runs: Run[] = [
  {
    id: 'run-atlas',
    name: 'Atlas',
    kind: 'Autonomous AI testing agent',
    role: 'Team Lead · 4–5 engineers',
    summary:
      'An autonomous agent that explores live web applications, identifies bugs, and generates evidence-backed knowledge and business-rule documents.',
    steps: ['Explore live app', 'Identify bugs', 'Capture evidence', 'Write knowledge & business rules'],
    details: [
      'Led a 4–5 member team from requirements to shipped agent.',
      'Coordinated requirements, feature prioritisation and sprint execution across QA, development and stakeholder teams.',
    ],
    metric: { value: '70–85%', label: 'less discovery & documentation time', sub: '5–6 hours saved per application' },
    tags: ['Agentic AI', 'LLMs', 'Leadership', 'Sprint Planning'],
  },
  {
    id: 'run-zyra',
    name: 'Zyra',
    kind: 'LLM-powered QA product',
    role: 'Builder · used by clients & internal teams',
    summary:
      'Turns chat requests and Jira tickets into reviewed test cases, using a RAG pipeline and a validate-then-execute architecture.',
    steps: ['Chat / Jira ticket', 'Retrieve context (RAG)', 'Draft test cases', 'Validate', 'Review', 'Execute'],
    details: [
      'Validate-then-execute: generated output is checked before anything runs.',
      'Built for real users — clients and internal QA teams.',
    ],
    invariant: 'The model never writes to the database directly.',
    tags: ['RAG', 'LLMs', 'Jira', 'Guardrails'],
  },
  {
    id: 'run-basecamp',
    name: 'Basecamp Analytics',
    kind: 'Conversational analytics assistant · internal',
    role: 'Builder',
    summary:
      'A conversational assistant over live Basecamp data — project hours, tasks, workload and team performance — designed to resist hallucination.',
    steps: ['Intent + slots', 'Entity resolution', 'Deterministic calculation', 'Guardrails', 'Answer'],
    details: [
      'Structured intent classification and slot extraction; deterministic entity resolution and calculations.',
      'Prompt/output guardrails, multi-turn dialogue with coreference resolution and multi-intent decomposition.',
    ],
    metric: { value: '40+', label: 'query types supported', sub: 'over live project data' },
    invariant: 'Numbers are computed, not generated.',
    tags: ['NLP', 'LLMs', 'Dialogue', 'Guardrails'],
  },
];

/* ------------------------------------------------------------- ARTIFACTS */

export type Project = {
  id: string;
  index: string;
  name: string;
  full?: string;
  oneLiner: string;
  problem: string;
  built: string[];
  stack: string[];
  status: string;
  repo?: string;
  /** Live demo URL. Until one exists this points at the repository. */
  demo?: string;
};

export const echograph: Project & {
  figures: { v: string; k: string }[];
  recognition: string;
} = {
  id: 'echograph',
  index: 'A',
  name: 'EchoGraph',
  full: 'Privacy-first personal AI assistant',
  oneLiner: 'A memory layer for LLMs: grounded answers and confirmation-gated actions over your own data.',
  problem:
    'Language models know a great deal about the world and almost nothing about the person asking. The facts that matter — what was agreed in a thread, which document holds a reference number — are scattered across mail, calendars, files, photos and voice notes.',
  built: [
    'Multimodal ingestion of mail, calendar, documents, images (OCR) and voice notes (Whisper), with incremental sync and idempotent processing.',
    'One PostgreSQL store holding relational records, pgvector embeddings and a knowledge graph.',
    'Hybrid retrieval: keyword and semantic retrievers fused with Reciprocal Rank Fusion, with citation grounding.',
    'A calibrated similarity floor, so off-topic questions return nothing instead of a confident guess.',
    'Every write — an email, a calendar event — is staged as a pending action and runs only after explicit confirmation.',
  ],
  figures: [
    { v: '161', k: 'automated test functions' },
    { v: '40', k: 'API routes' },
    { v: '1,024', k: 'embedding dimensions' },
    { v: '0.36', k: 'calibrated semantic floor' },
  ],
  recognition: 'Presented live to judges and a technical evaluation panel at Aavishkar 2026.',
  stack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Celery', 'Redis', 'Whisper', 'Tesseract', 'Docker'],
  status: 'Research prototype',
  repo: 'https://github.com/yashi-29/EchoGraph',
  demo: 'https://github.com/yashi-29/EchoGraph',
};

export const vega: Project & {
  pipeline: { k: string; v: string }[];
  audit: { label: string; count: number; tone: 'ok' | 'mid' | 'bad' }[];
  honesty: { run: string; split: string; map: string; note: string }[];
} = {
  id: 'vega',
  index: 'B',
  name: 'VEGA',
  full: 'Vision-based Event Grounding & Anomaly Intelligence',
  oneLiner: 'A CCTV monitoring platform that raises an alert only when the evidence is sustained — and points the reviewer to the exact second.',
  problem:
    'Loss prevention depends on a person watching many camera feeds at once, which does not scale. Per-frame detectors fire on coincidences: a hand passing a shelf is not a theft.',
  pipeline: [
    { k: 'Detect & track', v: 'Fine-tuned YOLOv8m with persistent tracking' },
    { k: 'Pose', v: 'MediaPipe hands, wrists and hips; occlusion checks' },
    { k: 'Bag signal', v: 'COCO detector for backpacks, handbags, suitcases' },
    { k: 'Fuse over time', v: 'Sustained contact, re-identification, concealment grace window' },
    { k: 'Ground', v: 'Severity from confidence, snapshot + clip offset for review' },
  ],
  audit: [
    { label: 'Concealment confirmed', count: 34, tone: 'ok' },
    { label: 'Ambiguous — needs review', count: 22, tone: 'mid' },
    { label: 'Likely mislabelled', count: 36, tone: 'bad' },
  ],
  honesty: [
    { run: 'v2', split: 'whole-clip labels · frame-level split', map: '0.895', note: 'looks strong; validation frames leak from training' },
    { run: 'v3', split: 'frame-level labels · split by video', map: '0.533', note: 'harder, fairer — the number to trust' },
  ],
  built: [
    'Operator console: live camera grid, incident triage, analytics, playback that seeks to the alert, runtime-tunable sensitivity.',
    'Relabelled with human-verified concealment timestamps and retrained YOLOv8 with a video-level train/validation split.',
  ],
  stack: ['YOLOv8', 'MediaPipe', 'PyTorch', 'Flask', 'Next.js', 'TypeScript', 'MongoDB'],
  status: 'Research prototype',
  repo: 'https://github.com/yashi-29/vega-anomaly-intelligence',
  demo: 'https://github.com/yashi-29/vega-anomaly-intelligence',
};

export const docuPipeline = [
  { k: 'Document', v: 'enterprise documents' },
  { k: 'Preprocess', v: 'layout-aware, data-centric' },
  { k: 'LayoutLMv3 + TrOCR', v: 'layout understanding + text recognition' },
  { k: 'Structured fields', v: 'structured information out' },
  { k: 'ONNX Runtime', v: 'quantized inference' },
];

export const docu: Project = {
  id: 'docu',
  index: 'C',
  name: 'Intelligent Document Understanding',
  full: 'Enterprise OCR & information extraction',
  oneLiner: 'Layout-aware extraction of structured information from enterprise documents.',
  problem: 'Enterprise documents encode meaning in layout as much as in text — plain OCR loses which value belongs to which field.',
  built: [
    'Multimodal OCR pipeline using LayoutLMv3 and TrOCR.',
    'Experiments on preprocessing, encoder selection and augmentation.',
    'Data-centric experimentation and layout-aware preprocessing lifted extraction accuracy.',
    'ONNX Runtime quantization and optimised deployment workflows cut inference latency.',
  ],
  stack: ['LayoutLMv3', 'TrOCR', 'ONNX Runtime', 'Python'],
  status: 'Code not public',
};

export const asl: Project = {
  id: 'asl',
  index: 'D',
  name: 'ASL → Text & Speech',
  full: 'Real-time sign-language translation',
  oneLiner: 'Real-time American Sign Language recognition that speaks and writes what it sees.',
  problem: 'Real-time conversation is hard when one person signs and the other doesn’t.',
  built: [
    'Prediction buffering and a cooldown remove flicker and duplicate letters; output is spoken aloud with gTTS.',
    'Flask web app with a learning module, progress tracking and multi-language UI.',
  ],
  stack: ['Python', 'OpenCV', 'MediaPipe', 'scikit-learn', 'Flask', 'gTTS'],
  status: 'Open source',
  repo: 'https://github.com/yashi-29/ASL-Recognition-and-Speech-AI-system',
  demo: 'https://github.com/yashi-29/ASL-Recognition-and-Speech-AI-system',
};

export const bench = {
  name: 'TinyTransformer',
  oneLiner:
    'A GPT-style decoder-only transformer written from first principles in pure Python — no PyTorch, no NumPy — with causal multi-head attention and autoregressive decoding. Built to understand the primitives, not to be fast.',
  repo: 'https://github.com/yashi-29/TinyTransformer-GPT-from-Scratch',
  lang: 'Python',
};

/* ---------------------------------------------------------------- INDEX */

/** Columns of the skill map: real places each skill was used. */
export const workCols = [
  { id: 'atlas', label: 'Atlas' },
  { id: 'zyra', label: 'Zyra' },
  { id: 'basecamp', label: 'Basecamp' },
  { id: 'echograph', label: 'EchoGraph' },
  { id: 'docu', label: 'Doc AI' },
  { id: 'vega', label: 'VEGA' },
  { id: 'asl', label: 'ASL' },
  { id: 'tiny', label: 'TinyTransformer' },
] as const;

export type WorkId = (typeof workCols)[number]['id'];

export const skillGroups: { group: string; skills: { name: string; used: WorkId[] }[] }[] = [
  {
    group: 'AI / ML',
    skills: [
      { name: 'LLMs', used: ['atlas', 'zyra', 'basecamp', 'echograph'] },
      { name: 'Agentic AI', used: ['atlas', 'echograph'] },
      { name: 'RAG', used: ['zyra', 'echograph'] },
      { name: 'NLP', used: ['basecamp', 'echograph'] },
      { name: 'Deep Learning', used: ['docu', 'vega', 'tiny'] },
      { name: 'Computer Vision', used: ['docu', 'vega', 'asl'] },
      { name: 'Vector Databases', used: ['echograph'] },
    ],
  },
  {
    group: 'Programming',
    skills: [
      { name: 'Python', used: ['echograph', 'docu', 'vega', 'asl', 'tiny'] },
      { name: 'SQL', used: ['echograph'] },
      { name: 'TypeScript', used: ['vega'] },
      { name: 'JavaScript', used: ['echograph', 'asl'] },
      { name: 'Bash', used: [] },
    ],
  },
  {
    group: 'Frameworks',
    skills: [
      { name: 'FastAPI', used: ['echograph'] },
      { name: 'Flask', used: ['vega', 'asl'] },
      { name: 'PyTorch', used: ['vega'] },
      { name: 'OpenCV', used: ['asl'] },
      { name: 'Scikit-learn', used: ['asl'] },
      { name: 'TensorFlow', used: [] },
      { name: 'Pandas', used: [] },
    ],
  },
  {
    group: 'Tools & infra',
    skills: [
      { name: 'PostgreSQL', used: ['echograph'] },
      { name: 'ONNX Runtime', used: ['docu'] },
      { name: 'Git', used: ['echograph', 'vega', 'asl', 'tiny'] },
      { name: 'Jupyter', used: [] },
      { name: 'Streamlit', used: [] },
    ],
  },
  {
    group: 'Product & leadership',
    skills: [
      { name: 'Requirements Gathering', used: ['atlas'] },
      { name: 'Feature Prioritisation', used: ['atlas'] },
      { name: 'Sprint Planning', used: ['atlas'] },
      { name: 'Stakeholder Management', used: ['atlas'] },
      { name: 'Jira', used: ['atlas', 'zyra'] },
    ],
  },
];

/* --------------------------------------------------------------- SIGNALS */

export type Proof = { img: string; pdf: string; label: string; issuer: string };

export type Signal = { year: string; title: string; stamp: string; body: string; proof?: Proof };

/** Certificate files are generated by scripts/build_media.py from the private originals in personal/. */
export const signals: Signal[] = [
  {
    year: '2026',
    title: 'Aavishkar 2026',
    stamp: '1st Position · Dept. Topper',
    body: 'Secured 1st position at the Aavishkar 2026 Project Fair — top of the COT Department — presenting EchoGraph live to judges and a technical evaluation panel.',
    proof: {
      img: '/media/cert-aavishkar.webp',
      pdf: '/media/cert-aavishkar.pdf',
      label: 'Certificate of achievement',
      issuer: 'Silver Oak University',
    },
  },
  {
    year: '2026',
    title: 'CodeFusion',
    stamp: 'HackerRank × Unstop',
    body: 'Participated in CodeFusion, organised by participating institutes with Unstop and HackerRank.',
    proof: {
      img: '/media/cert-codefusion.webp',
      pdf: '/media/cert-codefusion.pdf',
      label: 'Certificate of participation',
      issuer: 'HackerRank × Unstop',
    },
  },
  {
    year: '2025',
    title: 'WIE HackX 2025',
    stamp: 'Top 5 · National',
    body: 'Top 5 as AI Architect in a national-level AI/ML hackathon at Nirma University.',
    proof: {
      img: '/media/cert-wie-hackx.webp',
      pdf: '/media/cert-wie-hackx.pdf',
      label: 'Certificate of participation',
      issuer: 'Nirma University × Unstop',
    },
  },
  {
    year: '2025',
    title: 'Arma Code 0',
    stamp: 'Team AI Architects',
    body: 'Represented Silver Oak University as Team AI Architects in a national-level AI/ML quiz by IISER Bhopal and IIIT Bhopal.',
    proof: {
      img: '/media/cert-iiser-bhopal.webp',
      pdf: '/media/cert-iiser-bhopal.pdf',
      label: 'Certificate of participation',
      issuer: 'IISER Bhopal × IIIT Bhopal',
    },
  },
];

export const education = {
  school: 'Silver Oak University',
  degree: 'Bachelor of Technology — Artificial Intelligence & Machine Learning',
  period: 'Aug 2023 — May 2027',
};
