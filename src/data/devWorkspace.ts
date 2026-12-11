import { DevFile } from "@/types/os";

export const INITIAL_DEV_FILES: DevFile[] = [
  {
    path: "src/Portfolio.tsx",
    name: "Portfolio.tsx",
    folder: "src",
    language: "typescript",
    previewEntry: true,
    content: `import React, { useState } from 'react';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'skills' | 'experience' | 'contact'>('overview');

  const tabs = [
    { id: 'overview', label: '01. About' },
    { id: 'projects', label: '02. Projects' },
    { id: 'skills', label: '03. Skills' },
    { id: 'experience', label: '04. Experience' },
    { id: 'contact', label: '05. Contact' },
  ] as const;

  return (
    <div className="os-preview-shell">
      <header className="os-preview-header">
        <div>
          <span className="os-badge">PORTFOLIO OS // SANDBOX PREVIEW</span>
          <h1>Fathi Quandil</h1>
          <p className="os-subtitle">Software Developer · Mansoura, Egypt</p>
        </div>
        <nav className="os-nav">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={activeTab === tab.id ? 'os-tab active' : 'os-tab'}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="os-preview-main">
        {activeTab === 'overview' && <About />}
        {activeTab === 'projects' && <Projects />}
        {activeTab === 'skills' && <Skills />}
        {activeTab === 'experience' && <Experience />}
        {activeTab === 'contact' && <Contact />}
      </main>
    </div>
  );
}
`,
  },
  {
    path: "src/components/About.tsx",
    name: "About.tsx",
    folder: "src/components",
    language: "typescript",
    content: `import React from 'react';
import { OWNER } from '../data/portfolioData';

export default function About() {
  return (
    <section className="os-card">
      <div className="os-section-label">CORE PROFILE</div>
      <h2>{OWNER.fullName}</h2>
      <p className="os-accent-text">{OWNER.title} — {OWNER.location}</p>
      <p className="os-body-text">
        Software Developer focused on building software solutions, developing modern web applications,
        and solving real-world problems with clean architecture.
      </p>
      <div className="os-chip-row">
        <span className="os-chip">React.js & Next.js</span>
        <span className="os-chip">TypeScript</span>
        <span className="os-chip">Node.js & NestJS</span>
        <span className="os-chip">MongoDB & SQL</span>
      </div>
    </section>
  );
}
`,
  },
  {
    path: "src/components/Projects.tsx",
    name: "Projects.tsx",
    folder: "src/components",
    language: "typescript",
    content: `import React from 'react';
import { PROJECTS } from '../data/portfolioData';

export default function Projects() {
  return (
    <section className="os-stack">
      <div className="os-section-label">EXECUTABLE PROJECTS</div>
      {PROJECTS.map((project) => (
        <article key={project.id} className="os-card">
          <div className="os-row-between">
            <div>
              <span className="os-badge">{project.category}</span>
              <h3>{project.name}</h3>
            </div>
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noreferrer"
              className="os-action-link"
            >
              Live Demo ↗
            </a>
          </div>
          <p className="os-body-text">{project.description}</p>
          <div className="os-chip-row">
            {project.technologies.map((tech) => (
              <span key={tech} className="os-chip">{tech}</span>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}
`,
  },
  {
    path: "src/components/Skills.tsx",
    name: "Skills.tsx",
    folder: "src/components",
    language: "typescript",
    content: `import React from 'react';
import { SKILLS } from '../data/portfolioData';

export default function Skills() {
  return (
    <section className="os-grid">
      {SKILLS.map((group) => (
        <div key={group.category} className="os-card">
          <div className="os-section-label">{group.category}</div>
          <div className="os-chip-row">
            {group.items.map((skill) => (
              <span key={skill} className="os-chip">{skill}</span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
`,
  },
  {
    path: "src/components/Experience.tsx",
    name: "Experience.tsx",
    folder: "src/components",
    language: "typescript",
    content: `import React from 'react';

export default function Experience() {
  return (
    <section className="os-stack">
      <div className="os-card">
        <div className="os-section-label">FREELANCE EXPERIENCE</div>
        <h3>Freelance Software Developer</h3>
        <p className="os-accent-text">Mansoura, Egypt · Independent Practice</p>
        <p className="os-body-text">
          Building modern web applications, APIs, and database-backed software solutions.
        </p>
      </div>
      <div className="os-card">
        <div className="os-section-label">EDUCATION</div>
        <h3>Expected Graduation: 2026</h3>
        <p className="os-body-text">
          Degree & specialization configurable in the Resume & Experience module.
        </p>
      </div>
    </section>
  );
}
`,
  },
  {
    path: "src/components/Contact.tsx",
    name: "Contact.tsx",
    folder: "src/components",
    language: "typescript",
    content: `import React from 'react';
import { OWNER } from '../data/portfolioData';

export default function Contact() {
  return (
    <section className="os-card">
      <div className="os-section-label">ESTABLISH UPLINKS</div>
      <h3>Direct Channels</h3>
      <ul className="os-list">
        <li>Email: {OWNER.email}</li>
        <li>Location: {OWNER.location}</li>
        <li>GitHub: {OWNER.github}</li>
        <li>LinkedIn: {OWNER.linkedin}</li>
      </ul>
    </section>
  );
}
`,
  },
  {
    path: "src/data/portfolioData.ts",
    name: "portfolioData.ts",
    folder: "src/data",
    language: "typescript",
    content: `export const OWNER = {
  fullName: 'Fathi Quandil',
  title: 'Software Developer',
  location: 'Mansoura, Egypt',
  email: 'fathiquandil@gmail.com',
  github: 'https://github.com/fathiquandil',
  linkedin: 'https://www.linkedin.com/in/fathi-quandil-software/',
};

export const SKILLS = [
  {
    category: 'Frontend Development',
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Tailwind CSS'],
  },
  {
    category: 'Backend Development',
    items: ['Node.js', 'Express.js', 'NestJS'],
  },
  {
    category: 'Databases',
    items: ['MongoDB', 'MySQL', 'SQL'],
  },
  {
    category: 'Development Tools',
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'npm'],
  },
];

export const PROJECTS = [
  {
    id: 'shopsprint',
    name: 'ShopSprint',
    category: 'E-Commerce Platform',
    liveDemo: 'https://shop-sprint-pi.vercel.app/',
    description:
      'A modern e-commerce platform built to provide product browsing, categories, favorites, shopping cart, order management, and Stripe payment integration.',
    technologies: ['Angular', 'TypeScript', 'CSS', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Stripe'],
  },
];
`,
  },
  {
    path: "src/applications/ShopSprintModule.ts",
    name: "ShopSprintModule.ts",
    folder: "src/applications",
    language: "typescript",
    content: `export interface CommerceModuleConfig {
  name: string;
  frontend: string[];
  backend: string[];
  database: string[];
  payments: string[];
  liveUrl: string;
}

export const shopSprintConfig: CommerceModuleConfig = {
  name: 'ShopSprint',
  frontend: ['Angular', 'TypeScript', 'CSS'],
  backend: ['Node.js', 'Express.js'],
  database: ['MongoDB', 'Mongoose'],
  payments: ['Stripe Integration'],
  liveUrl: 'https://shop-sprint-pi.vercel.app/',
};
`,
  },
  {
    path: "src/hooks/useOSTheme.ts",
    name: "useOSTheme.ts",
    folder: "src/hooks",
    language: "typescript",
    content: `export type ThemeVariant = 'cosmic-slate' | 'aurora-mint' | 'matrix-terminal';

export const THEME_PALETTES: Record<ThemeVariant, { accent: string; secondary: string }> = {
  'cosmic-slate': { accent: '#22d3ee', secondary: '#a855f7' },
  'aurora-mint': { accent: '#10b981', secondary: '#22d3ee' },
  'matrix-terminal': { accent: '#22c55e', secondary: '#06b6d4' },
};
`,
  },
  {
    path: "src/styles/theme.css",
    name: "theme.css",
    folder: "src/styles",
    language: "css",
    content: `:root {
  --preview-bg: #050814;
  --preview-panel: rgba(11, 18, 36, 0.85);
  --preview-border: rgba(34, 211, 238, 0.28);
  --preview-accent: #22d3ee;
  --preview-green: #10b981;
  --preview-text: #e2e8f0;
  --preview-muted: #94a3b8;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 20px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  background: radial-gradient(circle at top right, rgba(168, 85, 247, 0.14), transparent 45%),
              radial-gradient(circle at bottom left, rgba(16, 185, 129, 0.12), transparent 40%),
              var(--preview-bg);
  color: var(--preview-text);
  min-height: 100vh;
}

.os-preview-shell {
  max-width: 860px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.os-preview-header {
  background: var(--preview-panel);
  border: 1px solid var(--preview-border);
  border-radius: 14px;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.os-preview-header h1 {
  margin: 6px 0 2px;
  font-size: 1.5rem;
  color: #f8fafc;
}

.os-subtitle {
  margin: 0;
  color: var(--preview-accent);
  font-size: 0.85rem;
}

.os-badge {
  display: inline-block;
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  padding: 3px 8px;
  border-radius: 999px;
  border: 1px solid rgba(16, 185, 129, 0.35);
  background: rgba(16, 185, 129, 0.12);
  color: var(--preview-green);
}

.os-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.os-tab {
  background: rgba(15, 23, 42, 0.8);
  color: var(--preview-muted);
  border: 1px solid rgba(148, 163, 184, 0.25);
  border-radius: 8px;
  padding: 6px 12px;
  font-size: 0.78rem;
  cursor: pointer;
  font-family: inherit;
}

.os-tab.active {
  color: #020617;
  background: var(--preview-accent);
  border-color: var(--preview-accent);
  font-weight: 700;
}

.os-card {
  background: var(--preview-panel);
  border: 1px solid var(--preview-border);
  border-radius: 14px;
  padding: 18px 20px;
}

.os-card h2, .os-card h3 {
  margin: 8px 0 6px;
  color: #f8fafc;
}

.os-section-label {
  font-size: 0.7rem;
  letter-spacing: 0.12em;
  color: var(--preview-accent);
  text-transform: uppercase;
}

.os-accent-text {
  color: var(--preview-green);
  font-size: 0.85rem;
  margin: 4px 0 10px;
}

.os-body-text {
  color: var(--preview-muted);
  line-height: 1.6;
  font-size: 0.86rem;
}

.os-chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.os-chip {
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.75rem;
  background: rgba(34, 211, 238, 0.08);
  border: 1px solid rgba(34, 211, 238, 0.25);
  color: #cffafe;
}

.os-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.os-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
}

.os-row-between {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.os-action-link {
  color: #020617;
  background: var(--preview-green);
  padding: 6px 12px;
  border-radius: 8px;
  text-decoration: none;
  font-size: 0.78rem;
  font-weight: 700;
}

.os-list {
  margin: 10px 0 0;
  padding-left: 18px;
  color: var(--preview-muted);
  line-height: 1.8;
  font-size: 0.84rem;
}
`,
  },
];
