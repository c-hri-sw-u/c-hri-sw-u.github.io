// The resume, at /resume/ (src/pages/resume.astro). Edit it here: the page and the PDF are both made from this file.
// The PDF is printed from the built page by scripts/resume-pdf.mjs when the site deploys. Keep it to one Letter page:
// after a change, run `npm run build && npm run resume-pdf` and check the PDF still has one page.
// In any line, [words](url) is a link, [words](!url) a key link (the few that matter most; let its words be its address,
// so it works on paper), and **words** is bold. Keep each line to one fact.

// href links the org (or, without a site, the role); page links the role to a page about it.
export interface Entry { org: string; icon?: string; href?: string; site?: string; page?: string; when: string; role: string; lines: string[] }
export interface Publication { title: string; authors: string; venue: string }
export interface Project { name: string; icon?: string; href?: string; meta: string; line: string }

export const person = {
  name: 'Yixi (Chris) Wu',
  title: 'Design engineer · Founder of Lino',
  contact: [
    { label: 'cwu14932@gmail.com', href: 'mailto:cwu14932@gmail.com' },
    { label: '+1 878 600 1596', href: 'tel:+18786001596' },
    { kind: 'Portfolio', label: 'gochris.work', href: 'https://gochris.work' },
    { kind: 'LinkedIn', label: 'linkedin.com/in/yixi-chris-wu', href: 'https://www.linkedin.com/in/yixi-chris-wu/' },
    { kind: 'GitHub', label: 'github.com/c-hri-sw-u', href: 'https://github.com/c-hri-sw-u' },
  ],
  about: 'Trained as an architect, now designing and building AI products, in software and hardware.',
};

export const work: Entry[] = [
  {
    org: 'Lino', icon: '/media/works/lino-app/app-icon.webp', href: 'https://lino.one', site: 'lino.one', page: 'https://gochris.work/works/lino-app', when: 'Dec 2025 – Present', role: 'Solo Founder',
    lines: [
      'Design, build and run Lino, a canvas that people and an AI agent share. Its core idea: [Intent Engineering](https://www.lino.one/blog/intent-engineering).',
      'Engineered the agent: its context from the canvas, user and canvas memory, tools and skills, permission modes and human-in-the-loop review.',
      'Did the rest alone too: product strategy, interaction design, the infinite canvas and editor, sync, subscriptions and the website.',
      'Launched on macOS in Sep 2026 after ~3,000 commits; Windows in beta.',
    ],
  },
  {
    org: 'Glance (Veryloving, Inc.)', href: 'https://gochris.work/works/t1', when: 'Jun – Aug 2024', role: 'AI Product Design Intern',
    lines: [
      'Designed concept, interaction and form for AI earphones whose case has a screen: one docks into a desktop robot, another’s screen slides open like a lid.',
    ],
  },
];

export const research: Entry[] = [
  {
    org: 'CMU', href: 'https://gochris.work/works/space-self-log', when: 'Spring 2026', role: 'Master’s Thesis: Witness',
    lines: [
      'Built a system that lets a personal agent see the physical world: a Swift capture app, a vision-language pipeline and a three-tier memory.',
      'Lived with it for 157 hours and found that seeing was the easy part. The hard part is deciding which moments actually matter.',
    ],
  },
  {
    org: 'CMU', when: '2025 – 2026', role: 'Research Assistant',
    lines: [
      '**Interactive Structures Lab.** Co-designed a new version of the [robotic wall](https://doi.org/10.1145/3772318.3791787).',
      '**WHY Lab.** Rebuilt and extended open-source hardware from e-waste.',
      '**Laboratory for Cybernetics.** Designed and built [the lab’s website](https://lab4cybernetics.vercel.app).',
    ],
  },
];

// Cited as the paper lists its authors, with Chris in **bold**.
export const publications: Publication[] = [
  { title: 'Objects with Arms: How Task-Relevant Embodiment Shapes Perception in Physical Collaboration',
    authors: 'V. Y. Han, Z. Wei, A. Y. Li, **C. Wu**, A. Ion', venue: 'IEEE RO-MAN 2026' },
];

export const projects: Project[] = [
  { name: 'Risee', icon: '/media/works/risee/app-icon-ios.webp', href: 'https://gochris.work/works/risee', meta: '2025 · solo',
    line: 'LLM actions orbit any text you select, as a ring you turn with the arrow keys. Any prompt becomes an action; short text runs on faster, cheaper models.' },
  { name: 'Piko', href: 'https://gochris.work/works/piko', meta: '2025 · led a team of 4',
    line: 'A wearable AI companion that catches you doomscrolling. Built its hardware: a 3D-printed skeleton (up to 10 versions per part) and the code that moves it.' },
];

export const education = [
  { school: 'Carnegie Mellon University', degree: 'Master of Advanced Architectural Design (STEM)', gpa: '3.80/4.0', when: '’24 – ’26',
    note: 'HCI, Design of AI Products, Generative AI, Machine Learning, ML in Production, Sensing Systems, Interaction Design' },
  { school: 'Soochow University', degree: 'Bachelor of Architecture', when: '’23' },
];

export const skills: { t: string; d: string }[] = [
  { t: 'AI', d: 'Human–AI interaction; agent design and engineering (context, memory, tools and skills)' },
  { t: 'ML', d: 'Sensor data collection, gesture recognition, data pipelines, recommender systems, model deployment' },
  { t: 'Engineering', d: 'TypeScript, React, Electron, Swift, Python, Supabase (PostgreSQL, Edge Functions)' },
  { t: 'Design', d: 'Interaction design, design systems, software and hardware prototyping, Figma' },
  { t: 'Physical', d: 'Raspberry Pi, Arduino, sensors, Rhino + Grasshopper, 3D printing' },
];

export const honors: { t: string; when: string }[] = [
  { t: 'Frank-Ratchye Further Fund grant, CMU', when: '’26' },
  { t: 'Judge’s Choice, Red Robot Hackathon, CMU', when: '’24' },
  { t: 'Best Future Designer, Solar Decathlon China', when: '’21' },
];

export const languages = 'Mandarin (native), English (fluent)';
