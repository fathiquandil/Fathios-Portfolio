
import {
  AppDefinition,
  AppId,
  ExperienceEntry,
  ProjectCategory,
  ProjectItem,
  RecycleBinEntry,
  SkillCategory,
} from "@/types/os";

export const OWNER_PROFILE = {
  fullName: "Fathi Quandil",
  title: "Software Developer",
  location: "Mansoura, Egypt",
  email: "fathiquandil@gmail.com",
  github: "https://github.com/fathiquandil",
  linkedin: "https://www.linkedin.com/in/fathi-quandil-software/",
  status: "Available for Software Development & Freelance Collaboration",
  introduction:
    "Software Developer based in Mansoura, Egypt, focused on building reliable software solutions, developing modern web applications, and solving real-world problems through clean architecture and maintainable code.",
  technicalInterests: [
    "Modern Web Application Architecture",
    "RESTful Backend Services & API Design",
    "Relational & Document Database Modeling",
    "Interactive Frontend Engineering & UI Systems",
  ],
  currentFocus:
    "Designing and shipping responsive web applications, strengthening backend engineering with Node.js and NestJS, and completing academic software engineering milestones toward graduation in 2026.",
  education: {
    graduationYear: "2026",
    defaultDegree: "Bachelor's Degree (Editable)",
    defaultSpecialization: "Software Engineering / Computer Science (Editable)",
  },
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    accent: "cyan",
    skills: [
      {
        name: "HTML5",
        tag: "Markup",
        summary: "Semantic document structure and accessible web interfaces.",
        illustrativeLevel: 90,
      },
      {
        name: "CSS3",
        tag: "Styling",
        summary: "Responsive layouts, Flexbox, Grid, and custom animations.",
        illustrativeLevel: 88,
      },
      {
        name: "JavaScript",
        tag: "Language",
        summary: "ES6+ client logic, async workflows, and DOM architecture.",
        illustrativeLevel: 88,
      },
      {
        name: "TypeScript",
        tag: "Type Safety",
        summary: "Typed application models, interfaces, and scalable codebases.",
        illustrativeLevel: 85,
      },
      {
        name: "React.js",
        tag: "UI Library",
        summary: "Component-driven interfaces, hooks, and state management.",
        illustrativeLevel: 86,
      },
      {
        name: "Next.js",
        tag: "Framework",
        summary: "App Router applications, API routes, and optimized rendering.",
        illustrativeLevel: 84,
      },
      {
        name: "Tailwind CSS",
        tag: "Utility CSS",
        summary: "Rapid design systems and consistent responsive styling.",
        illustrativeLevel: 88,
      },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    accent: "green",
    skills: [
      {
        name: "Node.js",
        tag: "Runtime",
        summary: "Server-side JavaScript execution and asynchronous I/O services.",
        illustrativeLevel: 85,
      },
      {
        name: "Express.js",
        tag: "Web Framework",
        summary: "REST API routing, middleware pipelines, and authentication.",
        illustrativeLevel: 84,
      },
      {
        name: "NestJS",
        tag: "Architecture",
        summary: "Modular TypeScript backend services and structured controllers.",
        illustrativeLevel: 80,
      },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    accent: "purple",
    skills: [
      {
        name: "MongoDB",
        tag: "NoSQL",
        summary: "Document schemas, collections, and Mongoose data modeling.",
        illustrativeLevel: 84,
      },
      {
        name: "MySQL",
        tag: "RDBMS",
        summary: "Relational schema design, foreign keys, and transactional queries.",
        illustrativeLevel: 80,
      },
      {
        name: "SQL",
        tag: "Query Language",
        summary: "Structured querying, joins, aggregations, and data integrity.",
        illustrativeLevel: 82,
      },
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    accent: "cyan",
    skills: [
      {
        name: "Git",
        tag: "Version Control",
        summary: "Branching workflows, commit history, and collaborative merges.",
        illustrativeLevel: 86,
      },
      {
        name: "GitHub",
        tag: "Collaboration",
        summary: "Repository hosting, pull requests, and issue tracking.",
        illustrativeLevel: 86,
      },
      {
        name: "Postman",
        tag: "API Testing",
        summary: "Endpoint verification, payload inspection, and collections.",
        illustrativeLevel: 85,
      },
      {
        name: "VS Code",
        tag: "IDE",
        summary: "Primary development environment, debugging, and extensions.",
        illustrativeLevel: 90,
      },
      {
        name: "npm",
        tag: "Package Manager",
        summary: "Dependency management, scripts, and workspace tooling.",
        illustrativeLevel: 88,
      },
    ],
  },
];

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: "freelance-software-dev",
    role: "Freelance Software Developer",
    type: "Independent Practice",
    period: "Active",
    location: "Mansoura, Egypt · Remote",
    description:
      "Designing and developing modern web applications and software solutions tailored to practical business and user workflows.",
    highlights: [
      "Building responsive frontend interfaces with React.js, Next.js, TypeScript, and Tailwind CSS.",
      "Developing structured REST APIs and backend services using Node.js, Express.js, and NestJS.",
      "Modeling relational and document data stores with MongoDB, MySQL, and SQL.",
      "Testing APIs thoroughly with Postman and managing source control workflows via Git and GitHub.",
    ],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Full Applications",
  "Web Experiences",
  "Experiments & Personal",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "shopsprint",
    name: "ShopSprint",
    category: "Full Applications",
    status: "Live Demo Deployed",
    image: "/images/projects/shopsprint-cover.png",
    isCurrent: false,
    isFeatured: true,
    createdAt: "2026-01-01",
    shortDescription:
      "A modern e-commerce platform built to provide a complete shopping experience, including product browsing, categories, favorites, shopping cart functionality, order management, and payment integration.",
    overview:
      "ShopSprint is an e-commerce web application engineered to connect a responsive storefront with structured backend commerce APIs, manager administration tools, and Stripe-based checkout flows.",
    problemAndSolution: {
      problem:
        "Modern online stores require a unified workflow where customers can browse, favorite, and check out seamlessly—including as guests—while store managers retain structured control over inventory, categories, and order fulfillment.",
      solution:
        "ShopSprint separates storefront interactions in Angular and TypeScript from a Node.js/Express.js API backed by MongoDB and Mongoose, adding authenticated manager dashboards and Stripe payment integration.",
    },
    architectureOverview: [
      "Frontend SPA built with Angular, TypeScript, and modular CSS for catalog, cart, favorites, and checkout views.",
      "RESTful API layer powered by Node.js and Express.js handling storefront queries, guest checkout, and protected manager routes.",
      "Document persistence in MongoDB via Mongoose schemas for products, categories, and orders.",
      "Payment workflow integrated with Stripe for checkout transaction handling.",
    ],
    stack: [
      { group: "Frontend", technologies: ["Angular", "TypeScript", "CSS"] },
      { group: "Backend", technologies: ["Node.js", "Express.js"] },
      { group: "Database", technologies: ["MongoDB", "Mongoose"] },
      { group: "Payment", technologies: ["Stripe Integration"] },
    ],
    technologies: [
      "Angular",
      "TypeScript",
      "CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Stripe",
    ],
    featureGroups: [
      {
        label: "Storefront & Customer Experience",
        status: "implemented",
        items: [
          "Product browsing & category filtering",
          "Detailed product views",
          "Shopping cart & favorites management",
          "Guest checkout & order creation",
          "Order management & Stripe payment processing",
        ],
      },
      {
        label: "Manager Administration",
        status: "architecture",
        items: [
          "Manager authentication & protected dashboard",
          "Category management",
          "Product management",
          "Order status management",
        ],
      },
    ],
    liveDemoUrl: "https://shop-sprint-pi.vercel.app/",
    screenshots: [
      {
        title: "Storefront Catalog & Category View",
        caption:
          "Customer-facing product grid with category navigation, quick cart actions, and favorites.",
        highlights: ["Angular SPA", "Category Filters", "Cart & Favorites"],
      },
      {
        title: "Checkout & Order Creation Flow",
        caption:
          "Guest-accessible checkout pipeline integrating order persistence with Stripe payment processing.",
        highlights: ["Guest Checkout", "Stripe Integration", "Order Tracking"],
      },
      {
        title: "Manager Control Dashboard",
        caption:
          "Role-gated administration interface for managing categories, products, and order statuses.",
        highlights: ["Manager Auth", "Catalog CRUD", "Order Status Updates"],
      },
    ],
    consoleLogs: [
      "[SIMULATED DIAGNOSTIC STREAM — VISUAL PREVIEW ONLY]",
      "Initializing ShopSprint module manifest...",
      "Target runtime: Angular + TypeScript | API: Node.js / Express.js",
      "Database adapter descriptor: MongoDB + Mongoose",
      "Payment gateway module: Stripe Integration",
      "External deployment endpoint verified: https://shop-sprint-pi.vercel.app/",
      "Module ready. Use 'Launch Live Demo' to open the real deployed application.",
    ],
  },
  {
    id: "sakany",
    name: "Sakany",
    category: "Full Applications",
    status: "In Progress",
    image: "/images/projects/sakany-cover.png",
    isCurrent: true,
    isFeatured: false,
    createdAt: "2026-12-11",
    shortDescription:
      "A student housing platform concept focused on helping students find suitable apartments for rent.",
    overview:
      "Sakany is a student housing platform currently in development. The project focuses on the student apartment rental experience.",
    problemAndSolution: {
      problem:
        "Finding suitable student accommodation can be challenging for students looking for apartments to rent.",
      solution:
        "Sakany aims to provide a dedicated platform centered around student housing and apartment rentals.",
    },
    architectureOverview: [],
    stack: [],
    technologies: [],
    featureGroups: [],
    screenshots: [],
    consoleLogs: [
      "[PROJECT STATUS — CURRENTLY BUILDING]",
      "Initializing Sakany project...",
      "Project focus: Student Housing & Apartment Rentals",
      "Development status: In Progress",
      "Project details will be updated as development progresses.",
    ],
  },
];

export const APPS: Record<AppId, AppDefinition> = {
  "core-profile": {
    id: "core-profile",
    name: "Core Profile",
    windowTitle: "CORE PROFILE",
    description: "Developer identity, overview, and verified contact channels.",
    defaultWidth: 740,
    defaultHeight: 540,
    minWidth: 420,
    minHeight: 380,
    accent: "cyan",
  },
  "ai-assistant": {
    id: "ai-assistant",
    name: "Fathi AI Assistant",
    windowTitle: "FATHI AI — PERSONAL DEVELOPER ASSISTANT",
    description: "Hybrid internal command + AI portfolio assistant.",
    defaultWidth: 780,
    defaultHeight: 560,
    minWidth: 420,
    minHeight: 400,
    accent: "purple",
  },
  "projects-explorer": {
    id: "projects-explorer",
    name: "Projects Explorer",
    windowTitle: "EXECUTABLE PROJECTS",
    description: "Interactive directory of software projects and architecture.",
    defaultWidth: 880,
    defaultHeight: 600,
    minWidth: 480,
    minHeight: 420,
    accent: "green",
  },
  "diagnostics-terminal": {
    id: "diagnostics-terminal",
    name: "Diagnostics Terminal",
    windowTitle: "DIAGNOSTICS SHELL",
    description: "Interactive CLI connected to Portfolio OS state.",
    defaultWidth: 760,
    defaultHeight: 500,
    minWidth: 420,
    minHeight: 340,
    accent: "green",
  },
  "skills-center": {
    id: "skills-center",
    name: "Skills Center",
    windowTitle: "TECHNOLOGY CONSTELLATIONS",
    description: "Categorized technical stack and engineering tools.",
    defaultWidth: 840,
    defaultHeight: 580,
    minWidth: 460,
    minHeight: 400,
    accent: "cyan",
  },
  "resume-experience": {
    id: "resume-experience",
    name: "Resume & Experience",
    windowTitle: "EMPLOYMENT HISTORY LEDGER",
    description: "Freelance experience timeline, education, and resume view.",
    defaultWidth: 800,
    defaultHeight: 580,
    minWidth: 440,
    minHeight: 400,
    accent: "purple",
  },
  "contact-center": {
    id: "contact-center",
    name: "Contact Center",
    windowTitle: "ESTABLISH UPLINKS",
    description: "Direct transmission form and verified contact links.",
    defaultWidth: 760,
    defaultHeight: 560,
    minWidth: 440,
    minHeight: 420,
    accent: "cyan",
  },
  "os-settings": {
    id: "os-settings",
    name: "OS Settings",
    windowTitle: "OS CUSTOMIZATION PANEL",
    description: "Themes, audio feedback, motion, and performance controls.",
    defaultWidth: 720,
    defaultHeight: 520,
    minWidth: 420,
    minHeight: 380,
    accent: "purple",
  },
  "recycle-bin": {
    id: "recycle-bin",
    name: "Recycle Bin",
    windowTitle: "RECYCLE BIN",
    description: "System archive of discarded temporary logs.",
    defaultWidth: 620,
    defaultHeight: 440,
    minWidth: 380,
    minHeight: 320,
    accent: "green",
  },
};

export const DESKTOP_APP_ORDER: (keyof typeof APPS)[] = [
  "core-profile",
  "ai-assistant",
  "projects-explorer",
  "diagnostics-terminal",
  "skills-center",
  "resume-experience",
  "contact-center",
  "os-settings",
  "recycle-bin",
];

export const INITIAL_RECYCLE_BIN: RecycleBinEntry[] = [
  {
    id: "legacy-resume-draft",
    name: "draft_bio_generic_v0.txt",
    type: "Archived Draft",
    size: "2.1 KB",
    deletedAt: "Session Init",
    note: "Removed generic marketing phrasing to keep portfolio strictly factual.",
  },
  {
    id: "boot-cache",
    name: "ui_shader_cache.tmp",
    type: "System Cache",
    size: "14.8 KB",
    deletedAt: "Session Init",
    note: "Replaced by lightweight HTML5 Canvas code rain renderer.",
  },
];

