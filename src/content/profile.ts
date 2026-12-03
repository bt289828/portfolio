/**
 * Single source of truth for every piece of portfolio content.
 * Components never hard-code copy — they read from here, so updating the
 * portfolio is a data change, not a UI change.
 */

export type ProjectTag = "angular" | "next" | "nest" | "node" | "ai" | "payments";

export interface ArchitectureNode {
  label: string;
  detail: string;
}

export interface Project {
  slug: string;
  name: string;
  role: string;
  period: string;
  /** ISO month strings used for sorting and timeline maths. */
  start: string;
  end: string | null;
  summary: string;
  highlights: readonly string[];
  stack: readonly string[];
  tags: readonly ProjectTag[];
  /** Request path through the system, rendered as a live pipeline. */
  architecture: readonly ArchitectureNode[];
  /** Supporting services hanging off the main pipeline. */
  services?: readonly ArchitectureNode[];
}

export const profile = {
  name: "Bharat",
  handle: "bt289828",
  role: "Full Stack Developer",
  headline: "I engineer multi-tenant platforms, payment systems & AI-powered products — end to end.",
  location: "Noida, Uttar Pradesh, India",
  timezone: "Asia/Kolkata",
  email: "bharatsinghdev7@gmail.com",
  /** As stated on the resume. */
  yearsOfExperience: 5,
  summary:
    "Full stack developer with 5 years of shipping scalable web applications across Angular, React, Next.js, Node.js and NestJS. I own features from the PostgreSQL schema to the pixel — REST APIs, business logic, auth, payments, media delivery on AWS S3 + CloudFront — and I care about performance, clean architecture and teams that ship.",
  availability: "Open to senior full-stack roles",
  currentRole: { title: "Full Stack Developer", company: "Cloud Analogy" },
  /**
   * Optional headshot in /public (e.g. "/bharat.jpg"). Until one is added the
   * profile card shows a monogram.
   */
  photo: "/bharat.webp" as string | undefined,
  /** Optional resume PDF in /public (e.g. "/bharat-resume.pdf"). The button only renders when set. */
  resumeUrl: "/bharat-resume.pdf" as string | undefined,
  intro:
    "I build web applications end to end — from the database schema and APIs to the interface people actually use. Five years in, I work across Angular, React, Next.js, Node.js and NestJS.",
  about: [
    "I'm a full stack developer based in Noida, India, currently at Cloud Analogy, where I've spent the last five years taking products from a blank repo to production.",
    "Most of my work lives where frontend and backend meet: designing PostgreSQL and MongoDB data models, writing the NestJS or Node.js APIs and business logic on top of them, and building the Angular or Next.js interfaces that sit in front. I've shipped multi-tenant SaaS, Stripe-powered fintech, scheduling engines and OpenAI-assisted tools.",
    "I care about clean architecture, fast pages and code the next developer can read. I also enjoy the people side: mentoring juniors, tightening sprint processes and getting teams to ship with fewer bugs.",
  ],
  strengths: [
    {
      title: "Frontend craft",
      text: "Angular (AngularJS → v18), React & Next.js — reusable components, dashboards, responsive UI.",
    },
    {
      title: "Backend & APIs",
      text: "NestJS, Node.js & Express — REST APIs, auth (JWT, OAuth), business logic, Prisma & Mongoose.",
    },
    {
      title: "Cloud & delivery",
      text: "AWS S3, CloudFront, EC2, SES, SQS, Docker and CI/CD — shipping and running what I build.",
    },
    {
      title: "Team & process",
      text: "Mentoring juniors and driving Agile delivery — faster resolutions, higher sprint velocity.",
    },
  ],
  links: {
    github: "https://github.com/bt289828",
    linkedin: "https://www.linkedin.com/in/bharatsinghdev/",
    hackerrank: "https://www.hackerrank.com/profile/bt289828",
    credly: "https://www.credly.com/badges/e133640f-a7dc-4644-bf4d-72c03395ce5f",
  },
} as const;

export const projects: readonly Project[] = [
  {
    slug: "signage-cms",
    name: "Digital Signage CMS",
    role: "Full Stack Developer & DevOps",
    period: "Jan 2026 — Present",
    start: "2026-01",
    end: null,
    summary:
      "A multi-tenant CMS that drives fleets of digital screens — media libraries, playlists, layouts and time-scheduled content, isolated per tenant.",
    highlights: [
      "Designed tenant-isolated PostgreSQL data models with Prisma",
      "NestJS REST APIs with JWT + Google OAuth authentication",
      "Secure media pipeline: S3 storage, CloudFront CDN delivery",
      "Next.js interfaces for media, playlist, screen & schedule workflows",
    ],
    stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "AWS S3", "AWS CloudFront", "JWT", "OAuth 2.0"],
    tags: ["next", "nest"],
    architecture: [
      { label: "Next.js", detail: "CMS console" },
      { label: "NestJS", detail: "REST · Guards · JWT" },
      { label: "Prisma", detail: "Tenant-scoped ORM" },
      { label: "PostgreSQL", detail: "Multi-tenant schema" },
    ],
    services: [
      { label: "S3", detail: "Media storage" },
      { label: "CloudFront", detail: "Edge delivery" },
      { label: "Google OAuth", detail: "Identity" },
    ],
  },
  {
    slug: "credit-scoring",
    name: "Credit Scoring Platform",
    role: "Full Stack Developer",
    period: "Jun 2025 — Dec 2025",
    start: "2025-06",
    end: "2025-12",
    summary:
      "A US fintech product covering subscriptions, bank & transaction data ingestion and credit score workflows with periodic score rechecks.",
    highlights: [
      "Stripe subscriptions & billing lifecycle",
      "Quilt integration for bank and transaction data",
      "Score recheck workflows driven by NestJS business logic",
      "Responsive Next.js UI built with Tailwind CSS + shadcn/ui",
    ],
    stack: ["Next.js", "NestJS", "PostgreSQL", "Stripe", "Quilt", "Tailwind CSS", "shadcn/ui"],
    tags: ["next", "nest", "payments"],
    architecture: [
      { label: "Next.js", detail: "shadcn/ui client" },
      { label: "NestJS", detail: "Scoring domain" },
      { label: "PostgreSQL", detail: "Ledger & scores" },
    ],
    services: [
      { label: "Stripe", detail: "Subscriptions" },
      { label: "Quilt", detail: "Financial data" },
    ],
  },
  {
    slug: "one-heart",
    name: "One Heart Cleaning Platform",
    role: "Full Stack Developer",
    period: "Jan 2025 — Jul 2025",
    start: "2025-01",
    end: "2025-07",
    summary:
      "Operations platform for a cleaning business — customers, recurring and corporate orders, staff allocation and conflict-free scheduling.",
    highlights: [
      "Recurring staff scheduling with Softblocks",
      "Conflict detection for staff availability & assignment",
      "Order workflows for residential and corporate customers",
      "MongoDB business logic modelled with Mongoose",
    ],
    stack: ["Angular", "Node.js", "MongoDB", "Mongoose", "Angular Material", "Bootstrap"],
    tags: ["angular", "node"],
    architecture: [
      { label: "Angular", detail: "Material ops console" },
      { label: "Node.js", detail: "Scheduling engine" },
      { label: "Mongoose", detail: "Domain models" },
      { label: "MongoDB", detail: "Orders · Staff" },
    ],
    services: [{ label: "Softblocks", detail: "Recurring slots" }],
  },
  {
    slug: "ai-construction",
    name: "AI-Driven Construction Management",
    role: "Full Stack Developer",
    period: "Mar 2024 — Oct 2024",
    start: "2024-03",
    end: "2024-10",
    summary:
      "An AI-assisted construction suite automating workflows, cost estimation, project analysis and reporting with OpenAI models.",
    highlights: [
      "OpenAI-powered cost estimation & project analysis",
      "Reusable Angular 17 components and analytics dashboards",
      "Node.js / MongoDB REST services",
      "Containerised with Docker for repeatable deployments",
    ],
    stack: ["Angular 17", "Node.js", "MongoDB", "OpenAI API", "Docker", "Angular Material", "Tailwind CSS"],
    tags: ["angular", "node", "ai"],
    architecture: [
      { label: "Angular 17", detail: "Dashboards" },
      { label: "Node.js", detail: "REST services" },
      { label: "MongoDB", detail: "Projects · Costs" },
    ],
    services: [
      { label: "OpenAI", detail: "Estimation · Analysis" },
      { label: "Docker", detail: "Deployment" },
    ],
  },
  {
    slug: "construction-web",
    name: "Construction Management Web App",
    role: "Front-end Developer",
    period: "Aug 2023 — May 2024",
    start: "2023-08",
    end: "2024-05",
    summary:
      "Project tracking, collaboration and progress monitoring for construction teams, with data-dense dashboards and forms.",
    highlights: [
      "Library of reusable Angular 14 components",
      "Dashboards, complex reactive forms and responsive layouts",
      "REST API integration for project & workflow data",
    ],
    stack: ["Angular 14", "Angular Material", "Bootstrap", "RxJS", "REST APIs"],
    tags: ["angular"],
    architecture: [
      { label: "Angular 14", detail: "Component library" },
      { label: "RxJS", detail: "State streams" },
      { label: "REST API", detail: "Workflow data" },
    ],
  },
  {
    slug: "recruitment",
    name: "Recruitment Management Platform",
    role: "Full Stack Developer",
    period: "Jul 2022 — Jun 2023",
    start: "2022-07",
    end: "2023-06",
    summary: "Hiring workflow platform — job postings, candidate tracking, search and recruitment pipelines.",
    highlights: [
      "Candidate & job search over MongoDB",
      "Node.js REST APIs for the recruitment pipeline",
      "Reusable Angular 13 components with responsive UI",
    ],
    stack: ["Angular 13", "Node.js", "MongoDB", "Angular Material", "Bootstrap"],
    tags: ["angular", "node"],
    architecture: [
      { label: "Angular 13", detail: "Recruiter UI" },
      { label: "Node.js", detail: "Pipeline API" },
      { label: "MongoDB", detail: "Jobs · Candidates" },
    ],
  },
];

export const projectFilters: readonly { id: ProjectTag | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "angular", label: "Angular" },
  { id: "next", label: "Next.js" },
  { id: "nest", label: "NestJS" },
  { id: "node", label: "Node.js" },
  { id: "ai", label: "AI" },
  { id: "payments", label: "Payments" },
];

export type SkillGroupId = "frontend" | "backend" | "data" | "cloud" | "integrations" | "architecture" | "workflow";

export interface SkillGroup {
  id: SkillGroupId;
  title: string;
  caption: string;
  items: readonly string[];
}

export const skillGroups: readonly SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    caption: "Component-driven, responsive, fast",
    items: [
      "TypeScript",
      "JavaScript",
      "Angular",
      "React",
      "Next.js",
      "RxJS",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Angular Material",
      "PrimeNG",
      "shadcn/ui",
      "Bootstrap",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    caption: "APIs, business logic, auth",
    items: ["Node.js", "NestJS", "Express.js", "REST APIs", "Prisma", "Mongoose", "JWT", "OAuth 2.0"],
  },
  {
    id: "data",
    title: "Data",
    caption: "Relational & document stores",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Firebase"],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    caption: "Ship, scale, observe",
    items: [
      "AWS S3",
      "AWS CloudFront",
      "AWS EC2",
      "AWS Lambda",
      "AWS SES",
      "AWS SQS",
      "GCP",
      "Docker",
      "CI/CD",
      "Vercel",
    ],
  },
  {
    id: "integrations",
    title: "Integrations & AI",
    caption: "Money, data and models",
    items: ["Stripe", "Quilt", "OpenAI API", "Generative AI", "Copilot", "Claude"],
  },
  {
    id: "architecture",
    title: "Architecture & Concepts",
    caption: "The patterns behind the code",
    items: [
      "Multi-tenancy",
      "REST API design",
      "Auth & RBAC",
      "Payments & subscriptions",
      "Media storage & CDN",
      "Background jobs & queues",
      "Scheduling & conflict detection",
      "Performance optimisation",
      "Responsive design",
      "Component-based UI",
    ],
  },
  {
    id: "workflow",
    title: "Workflow",
    caption: "How the work gets done",
    items: [
      "Git",
      "GitHub",
      "GitLab",
      "Bitbucket",
      "Postman",
      "Jira",
      "Azure Boards",
      "Agile · Scrum · Kanban",
      "Unit Testing",
    ],
  },
];

/** One stop on the tech journey: what I built and with which front- and back-end tools. */
export interface Milestone {
  when: string;
  title: string;
  text: string;
  front: readonly string[];
  back: readonly string[];
  /** Project slug this stop links to, if any. */
  project?: string;
  now?: boolean;
}

/** My tech journey, newest first — scrolling down goes back in time. */
export const journey: readonly Milestone[] = [
  {
    when: "Today",
    title: "Latest Angular, React & Next.js",
    text: "Keeping pace with signals-first, zoneless Angular and the React 19 / Next.js App Router era — this site runs on it.",
    front: ["Angular (latest)", "Signals", "Zoneless", "@defer", "React 19", "Next.js App Router", "Server Components"],
    back: ["NestJS", "Node.js", "PostgreSQL", "AWS"],
    now: true,
  },
  {
    when: "2026",
    title: "Multi-tenant SaaS on Next.js + NestJS",
    text: "Digital Signage CMS — tenant-isolated data, role-based access, media pipelines and scheduled content.",
    front: ["Next.js", "TypeScript"],
    back: ["NestJS", "Prisma", "PostgreSQL", "AWS S3", "CloudFront", "OAuth 2.0", "JWT"],
    project: "signage-cms",
  },
  {
    when: "2025",
    title: "Into fintech with React & Next.js",
    text: "Credit Scoring Platform — subscription billing, bank-data ingestion and credit-score workflows.",
    front: ["Next.js", "React", "shadcn/ui", "Tailwind CSS"],
    back: ["NestJS", "PostgreSQL", "Stripe", "Quilt"],
    project: "credit-scoring",
  },
  {
    when: "2025",
    title: "Full-stack Angular + Node.js",
    text: "One Heart Cleaning Platform — bookings, scheduling and operations end to end.",
    front: ["Angular", "Angular Material", "Bootstrap"],
    back: ["Node.js", "MongoDB", "Mongoose"],
    project: "one-heart",
  },
  {
    when: "2024",
    title: "AI products with Angular 17",
    text: "AI-Driven Construction Management — OpenAI-powered estimation on the new control flow and standalone APIs.",
    front: ["Angular 17", "Standalone components", "@if / @for", "Tailwind CSS"],
    back: ["Node.js", "MongoDB", "OpenAI API", "Docker"],
    project: "ai-construction",
  },
  {
    when: "2023",
    title: "Typed forms & reactive UIs",
    text: "Construction Management Web App — Angular 14 typed forms and RxJS-driven data flows.",
    front: ["Angular 14", "Typed forms", "RxJS", "Angular Material"],
    back: ["REST APIs"],
    project: "construction-web",
  },
  {
    when: "2022",
    title: "First production platform",
    text: "Joined Cloud Analogy and shipped the Recruitment Management Platform; first AWS deployments.",
    front: ["Angular 13", "Angular Material", "Bootstrap"],
    back: ["Node.js", "Express", "MongoDB", "AWS EC2", "SES", "SQS"],
    project: "recruitment",
  },
  {
    when: "2018 — 2022",
    title: "Where it started",
    text: "B.Tech in Computer Science — JavaScript fundamentals, AngularJS 1.x, then Angular 10–12.",
    front: ["JavaScript", "HTML & CSS", "AngularJS", "Angular 10–12"],
    back: ["SQL"],
  },
];

export const experience = [
  {
    hash: "a7c91e4",
    role: "Full Stack Developer",
    company: "Cloud Analogy Pvt. Ltd",
    period: "Jan 2022 — Present",
    points: [
      {
        text: "Built scalable web apps with Angular, React, Next.js, TypeScript & Tailwind CSS",
        impact: "+15% user satisfaction",
      },
      { text: "Developed RESTful APIs and backend services with Node.js, Express, NestJS & MongoDB", impact: null },
      { text: "Used AWS EC2, S3, SES & SQS for deployments, background jobs and notifications", impact: null },
      { text: "Raised quality through unit testing, debugging and refactoring", impact: "−30% production bugs" },
      { text: "Mentored juniors and drove Agile delivery", impact: "−25% resolution time · +20% velocity" },
    ],
  },
] as const;

export const certification = {
  name: "Generative AI Leader",
  issuer: "Google Cloud",
  date: "Sep 2025",
  url: profile.links.credly,
  summary:
    "Validates understanding of generative AI concepts, Google Cloud's AI offerings, and how to apply gen-AI responsibly in business.",
} as const;

/** Industries/problem spaces shipped in, each mapped to the tech and concepts used. */
export interface Domain {
  id: string;
  title: string;
  text: string;
  tech: readonly string[];
  projects: readonly string[];
}

export const domains: readonly Domain[] = [
  {
    id: "saas",
    title: "Multi-tenant SaaS & CMS",
    text: "Tenant-isolated data models, role-based access, media pipelines and scheduled content for digital-signage fleets.",
    tech: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "AWS S3", "CloudFront", "OAuth"],
    projects: ["signage-cms"],
  },
  {
    id: "fintech",
    title: "Fintech & Payments",
    text: "Subscription billing, bank and transaction data ingestion, and credit-score workflows for a US market product.",
    tech: ["Stripe", "Quilt", "NestJS", "PostgreSQL", "Next.js", "shadcn/ui"],
    projects: ["credit-scoring"],
  },
  {
    id: "ai",
    title: "AI-powered Products",
    text: "OpenAI-driven cost estimation, project analysis and reporting embedded in day-to-day workflows.",
    tech: ["OpenAI API", "Angular 17", "Node.js", "MongoDB", "Docker"],
    projects: ["ai-construction"],
  },
  {
    id: "operations",
    title: "Operations & Scheduling",
    text: "Recurring orders, staff allocation, availability and conflict-free scheduling for service businesses.",
    tech: ["Angular", "Node.js", "MongoDB", "Mongoose", "Angular Material"],
    projects: ["one-heart"],
  },
  {
    id: "construction",
    title: "Construction Tech",
    text: "Project tracking, collaboration and progress dashboards for construction teams.",
    tech: ["Angular 14", "RxJS", "Angular Material", "REST APIs"],
    projects: ["construction-web", "ai-construction"],
  },
  {
    id: "hr",
    title: "HR & Recruitment",
    text: "Job postings, candidate tracking, search and hiring pipelines.",
    tech: ["Angular 13", "Node.js", "MongoDB", "Bootstrap"],
    projects: ["recruitment"],
  },
];

export const education = [
  {
    school: "Rajkiya Engineering College, Bijnor",
    degree: "B.Tech — Computer Science & Engineering",
    period: "2018 — 2022",
    score: "77% · AKTU",
  },
  {
    school: "Guru Nanak Inter College, Saharanpur",
    degree: "Senior Secondary (XII)",
    period: "2016 — 2017",
    score: "80% · UP Board",
  },
] as const;

export const sections = [
  { id: "top", label: "Home", nav: false },
  { id: "about", label: "About", nav: true },
  { id: "skills", label: "Skills", nav: true },
  { id: "projects", label: "Projects", nav: true },
  { id: "experience", label: "Experience", nav: true },
  { id: "terminal", label: "Playground", nav: false },
  { id: "contact", label: "Contact", nav: true },
] as const;

export type SectionId = (typeof sections)[number]["id"];

/** How many projects used each technology — derived, never hand-maintained. */
export function projectCountFor(tech: string): number {
  // "Angular" should match "Angular 17" but not "Angular Material".
  const escaped = tech.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`^${escaped}(?: \\d+)?$`, "i");
  return projects.filter((p) => p.stack.some((s) => pattern.test(s))).length;
}

/* ───────────── Derived facts — computed once, used everywhere ───────────── */

export const projectCount = projects.length;
export const angularProjectCount = projects.filter((p) => p.tags.includes("angular")).length;
export const currentProject = projects.find((p) => p.end === null);

const NUMBER_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
export function numberWord(n: number): string {
  return NUMBER_WORDS[n] ?? String(n);
}

export interface Metric {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export const metrics: readonly Metric[] = [
  { value: profile.yearsOfExperience, label: "Years shipping production code" },
  { value: projectCount, label: "Platforms delivered end to end" },
  { value: 30, prefix: "−", suffix: "%", label: "Fewer production bugs" },
  { value: 25, prefix: "−", suffix: "%", label: "Faster issue resolution" },
  { value: 20, prefix: "+", suffix: "%", label: "Sprint velocity" },
  { value: 15, prefix: "+", suffix: "%", label: "User satisfaction" },
];
