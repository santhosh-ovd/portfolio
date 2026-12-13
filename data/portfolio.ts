export interface KpiCard {
  metric: string;
  label: string;
  context: string;
  company: string;
  accent: "sky" | "emerald" | "violet" | "amber";
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  client?: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  highlights: string[];
  stack: string[];
}

export interface CaseStudy {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  company: string;
  diagramType: "graphql" | "webhook" | "kafka";
  problem: string;
  solution: string;
  impact: string[];
  tags: string[];
}

export const PROFILE = {
  name: "Santhoshkumar A",
  monogram: "SA",
  title: "Senior Full-Stack Software Engineer | Scalable Frontend & Backend Engineering",
  headline: "Building High-Throughput Backend Systems & Scalable Web Applications.",
  subheadline:
    "Senior Full-Stack Software Engineer with 5 years of experience architecting Node.js, TypeScript, GraphQL, and event-driven systems—delivering measurable reductions in API latency, over-fetching, and downtime.",
  location: "Tamil Nadu / Bengaluru, India (Open to Global Remote & Relocation)",
  email: "santhosh.ovd@gmail.com",
  phone: "+91 6382659635",
  phoneHref: "tel:+916382659635",
  linkedinUrl: "https://www.linkedin.com/in/santhoshkumar-a-02a894215",
  githubUrl: "https://github.com/santhosh-ovd",
  resumePath: "/Santhoshkumar-A-Resume.pdf",
};

export const KPI_HIGHLIGHTS: KpiCard[] = [
  {
    metric: "40% Reduction",
    label: "in GraphQL over-fetching",
    context: "REST-to-GraphQL migration with schema shaping & DataLoader",
    company: "NetApp",
    accent: "sky",
  },
  {
    metric: "30% Faster",
    label: "PostgreSQL query latency",
    context: "Composite indexing, materialized views & Redis caching",
    company: "FR8",
    accent: "emerald",
  },
  {
    metric: "50% Less",
    label: "frontend dev effort",
    context: "Reusable React/Next.js component & custom hook architecture",
    company: "GoKhana",
    accent: "violet",
  },
  {
    metric: "25% Reduction",
    label: "in production downtime",
    context: "Proactive Sentry error tracking, alerting & root-cause triage",
    company: "FR8",
    accent: "amber",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    summary: "Strong type safety and query optimization across the stack",
    skills: ["JavaScript (ES6+)", "TypeScript", "SQL"],
  },
  {
    id: "backend",
    title: "Backend & Architecture",
    summary: "Low-latency APIs, distributed workflows, and event-driven services",
    skills: [
      "Node.js",
      "Express.js",
      "NestJS",
      "REST APIs",
      "GraphQL",
      "Microservices",
      "Event-Driven Architecture",
      "Asynchronous Processing",
      "System Design",
      "Server-Sent Events (SSE)",
      "Webhooks",
    ],
  },
  {
    id: "frontend",
    title: "Frontend & Realtime",
    summary: "SSR/SSG web applications, state management, and live data streams",
    skills: [
      "React.js",
      "Next.js",
      "Redux",
      "Redux Toolkit",
      "Context API",
      "Zustand",
      "SSR",
      "SSG",
      "HTML5",
      "CSS3",
      "Material UI",
      "Tailwind CSS",
      "Apollo Client",
      "Axios",
      "WebSocket",
      "Socket.IO",
      "Push Notifications",
    ],
  },
  {
    id: "databases",
    title: "Databases & Messaging",
    summary: "Transactional integrity, caching layers, and high-volume event streams",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Apache Kafka"],
  },
  {
    id: "devops",
    title: "Testing, DevOps & Observability",
    summary: "Automated quality gates, containerized delivery, and production telemetry",
    skills: [
      "Jest",
      "Unit/Integration/E2E Testing",
      "TDD",
      "Docker",
      "CI/CD",
      "Git",
      "GitHub",
      "Bitbucket",
      "GitHub Actions",
      "Postman",
      "Jira",
      "Linear",
      "Grafana",
      "Sentry",
      "Firebase",
    ],
  },
  {
    id: "ai",
    title: "AI-Assisted Development",
    summary: "Accelerating architecture reviews, test generation, and refactoring",
    skills: [
      "Claude Code",
      "Cursor",
      "Gemini",
      "Antigravity",
      "Prompt Engineering",
      "AI-Assisted Coding",
      "Agentic Workflows",
    ],
  },
];

export const EDUCATION = {
  degree: "Bachelor of Computer Applications (BCA)",
  institution: "Shanmuga Industries Arts & Science College",
  location: "Tamil Nadu, India",
  period: "Jun 2018 – May 2021",
  languages: ["Tamil", "English"],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "recrosoft-carevalidate",
    company: "Recrosoft Technologies",
    client: "CareValidate",
    role: "Senior Software Engineer",
    period: "Nov 2025 – Present",
    location: "Bengaluru, India",
    current: true,
    highlights: [
      "Built core healthcare platform features, pharmacy workflows, and end-to-end order lifecycle management.",
      "Optimized pharmacy portal product discovery with advanced search/filtering and query performance tuning.",
      "Architected integrations with 10+ external pharmacy partner APIs for order creation, cancellation, and status sync with transactional integrity.",
      "Implemented webhook-driven, event-based processing for real-time order status updates and automated notifications.",
    ],
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Webhooks", "Event-Driven", "React", "Next.js"],
  },
  {
    id: "onstak-netapp",
    company: "Onstak Technologies",
    client: "NetApp",
    role: "Senior Software Engineer",
    period: "Apr 2025 – Nov 2025",
    location: "Bengaluru, India",
    highlights: [
      "Collaborated with NetApp engineering teams to migrate public REST APIs to GraphQL, cutting over-fetching by 40%.",
      "Optimized GraphQL execution using resolver-level caching and DataLoader batching to eliminate N+1 database queries under concurrent load.",
      "Enforced TDD, unit testing, and E2E testing with Jest; mentored team members and led code reviews.",
    ],
    stack: ["GraphQL", "DataLoader", "Node.js", "TypeScript", "Jest", "TDD", "REST Migration"],
  },
  {
    id: "tobox-gokhana",
    company: "ToBox Ventures (GoKhana)",
    role: "Senior Software Engineer (Team Lead)",
    period: "Apr 2024 – Apr 2025",
    location: "Bengaluru, India",
    highlights: [
      "Led end-to-end frontend migration to Next.js, establishing scalable architecture and reusable component patterns.",
      "Built shared React components and custom hooks that cut development effort by 50%.",
      "Optimized frontend rendering and application performance by eliminating UI bottlenecks and interface lag.",
      "Improved backend API latency using DSA, Redis, and in-memory caching strategies while mentoring engineers across frontend and backend teams.",
    ],
    stack: ["Next.js", "React.js", "TypeScript", "Redis", "Node.js", "Tailwind CSS", "Team Lead"],
  },
  {
    id: "fr8",
    company: "New Olog Logistics (FR8)",
    role: "Senior Software Engineer",
    period: "Jan 2022 – Apr 2024",
    location: "Chennai, India",
    highlights: [
      "Built an operations telecalling system with automatic call forwarding and Truecaller integration.",
      "Implemented Kafka-based asynchronous event processing, third-party API integrations, and auth/authorization hardening.",
      "Cut PostgreSQL query latency by 30% via indexing, materialized views, and Redis caching; reduced production downtime by 25% using Sentry monitoring.",
    ],
    stack: ["Apache Kafka", "PostgreSQL", "Redis", "Node.js", "Sentry", "Socket.IO", "Materialized Views"],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "netapp-graphql",
    number: "01",
    title: "Enterprise REST-to-GraphQL Migration & DataLoader Caching",
    subtitle: "Eliminating N+1 bottlenecks and over-fetching for enterprise storage APIs",
    company: "Onstak · Client: NetApp",
    diagramType: "graphql",
    problem:
      "Public REST endpoints returned bloated nested payloads and forced clients into waterfall round-trips, while naive GraphQL resolvers triggered N+1 database queries under concurrent load.",
    solution:
      "Designed a typed GraphQL schema layer over existing services with request-scoped DataLoader batching, resolver-level caching, and strict Jest TDD + E2E test suites.",
    impact: [
      "40% reduction in payload over-fetching",
      "Eliminated N+1 queries via batched key loading",
      "Enforced TDD & E2E coverage with Jest",
    ],
    tags: ["GraphQL", "DataLoader", "Node.js", "TypeScript", "Jest", "TDD"],
  },
  {
    id: "carevalidate-webhooks",
    number: "02",
    title: "Multi-Partner Healthcare Order & Webhook Event Engine",
    subtitle: "Consistent state synchronization across 10+ external pharmacy APIs",
    company: "Recrosoft · Client: CareValidate",
    diagramType: "webhook",
    problem:
      "Integrating 10+ external pharmacy partners meant handling heterogeneous schemas, duplicate webhook retries, and out-of-order status callbacks without corrupting order state.",
    solution:
      "Built an adapter-driven orchestration layer with transactional order state machines, idempotent webhook ingestion, signature verification, and automated customer notifications.",
    impact: [
      "10+ pharmacy partner APIs unified cleanly",
      "Zero duplicate state transitions on webhook retries",
      "Real-time order tracking & automated alerts",
    ],
    tags: ["Node.js", "TypeScript", "Webhooks", "PostgreSQL", "Event-Driven", "REST"],
  },
  {
    id: "fr8-kafka-sql",
    number: "03",
    title: "High-Throughput Logistics Event Pipeline & SQL/Redis Optimization",
    subtitle: "Decoupling telecalling & dispatch workloads while cutting DB latency",
    company: "New Olog Logistics (FR8)",
    diagramType: "kafka",
    problem:
      "Heavy operational reporting queries and synchronous third-party API calls created PostgreSQL contention, high p95 latency, and cascading timeouts during peak dispatch hours.",
    solution:
      "Offloaded async workflows to Apache Kafka consumers, introduced composite indexes, PostgreSQL materialized views, Redis read-through caching, and proactive Sentry alerting.",
    impact: [
      "30% faster PostgreSQL query latency",
      "25% reduction in production downtime",
      "Resilient async processing with Kafka",
    ],
    tags: ["Apache Kafka", "PostgreSQL", "Redis", "Materialized Views", "Sentry", "Node.js"],
  },
];
