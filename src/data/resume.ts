// The resume, at /resume/ (src/pages/resume.astro). Edit it here: the page and the PDF are both made from this file.
// The PDF is printed from the built page by scripts/resume-pdf.mjs when the site deploys. Keep it to one Letter page:
// after a change, run `npm run build && npm run resume-pdf` and check the PDF still has one page.
// In any line, [words](url) is a link, [words](!url) a key link (the few that matter most; let its words be its address,
// so it works on paper), and **words** is bold. Keep each line to one fact.

// A project's href is its page here; site is the product's own address, printed after the name.
// href links the org (or, without a site, the role); page links the role to a page about it.
export interface Entry { org: string; icon?: string; href?: string; site?: string; page?: string; when: string; role: string; lines: string[] }
export interface Publication { title: string; authors: string; venue: string }
export interface Project { name: string; icon?: string; href?: string; site?: string; meta: string; line: string }

export const person = {
  name: 'Yixi (Chris) Wu',
  title: 'Design engineer · Founder of Lino',
  contact: [
    { label: 'cwu14932@gmail.com', href: 'mailto:cwu14932@gmail.com' },
    // No phone number here: the page and its PDF are public. It is only on the copy made to send, by `npm run resume-private`.
    { kind: 'Portfolio', label: 'gochris.work', href: 'https://gochris.work' },
    { kind: 'LinkedIn', label: 'linkedin.com/in/yixi-chris-wu', href: 'https://www.linkedin.com/in/yixi-chris-wu/' },
    { kind: 'GitHub', label: 'github.com/c-hri-sw-u', href: 'https://github.com/c-hri-sw-u' },
  ],
  about: 'Trained as an architect, now designing and building software and hardware, most of it with AI inside.',
};

export const work: Entry[] = [
  {
    org: 'Lino', icon: '/media/works/lino-app/app-icon.webp', href: 'https://www.lino.one', site: 'lino.one', page: 'https://gochris.work/works/lino-app', when: 'Dec 2025 – Present', role: 'Solo Founder, Designer and Engineer',
    lines: [
      'An infinite canvas for thinking: notes, images, sketches and tables side by side, and an AI agent working on the same canvas.',
      'Built around [Intent Engineering](https://www.lino.one/blog/intent-engineering): once agents can execute, the earliest and weakest link is a person working out what they want.',
      'Designed it to ask for little attention: one card can be on many canvases, mentioning a card connects it, and words AI wrote are marked.',
      'Engineered its general agent around tools and context, not fixed steps, and Connectors (beta), which let Claude and ChatGPT use the canvas.',
      'Founded the company (Jul 2026) and released 1.0 on macOS (Sep 2026), then the web. Also does the onboarding, website, essays and promotion.',
    ],
  },
  {
    org: 'Glance (Veryloving, Inc.)', href: 'https://gochris.work/works/t1', when: 'Jun – Aug 2024', role: 'AI Product Design Intern',
    lines: [
      'A concept for AI earphones: the case has a screen and docks as a robot.',
    ],
  },
];

export const research: Entry[] = [
  {
    org: 'CMU', href: 'https://gochris.work/works/space-self-log', when: 'Spring 2026', role: 'Master’s Thesis: Witness',
    lines: [
      'Gave a personal agent a first-person view of the day: a Swift capture app on a chest-worn iPhone, a vision-language pipeline and a three-tier memory.',
      'Lived with it for three weeks. The hard part: deciding what is worth remembering.',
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
  { name: 'Risee', icon: '/media/works/risee/app-icon-ios.webp', href: 'https://gochris.work/works/risee', site: 'risee.gochris.work', meta: 'Mac app, 2025 – now · solo',
    line: 'Select text in any app and a ring of LLM actions opens around it. Words you look up stay on screen, in a panel that folds into a pair of eyes.' },
  { name: 'JustJazz', icon: '/media/works/justjazz/icon.png', href: 'https://gochris.work/works/justjazz', site: 'justjazz.gochris.work', meta: 'Web, Dec 2026 · solo',
    line: 'A jazz band anyone can join from a keyboard: each key fits the chord. Code writes the band’s replies; a small model picks which of 14 to play.' },
  { name: 'Nightshift', icon: '/media/works/nightshift/app-icon.webp', href: 'https://gochris.work/works/nightshift', site: 'nightshift.gochris.work', meta: 'Mac app, Dec 2026 · solo',
    line: 'DJ decks in the Mac’s notch that scratch and mix whatever is already playing.' },
  { name: 'Piko', href: 'https://gochris.work/works/piko', meta: 'Wearable, 2025 · led a team of 4',
    line: 'A koala you wear that catches you scrolling. Designed its moving skeleton.' },
];

export const education = [
  { school: 'Carnegie Mellon University', degree: 'Master of Advanced Architectural Design (STEM)', gpa: '3.80/4.0', when: '’24 – ’26',
    note: 'HCI, Design of AI Products, Generative AI, Machine Learning, ML in Production, Sensing Systems, Interaction Design' },
  { school: 'Soochow University', degree: 'Bachelor of Architecture', when: '’23' },
];

export const skills: { t: string; d: string }[] = [
  { t: 'AI', d: 'Human–AI interaction; agent design and engineering (context, memory, tools, permissions, MCP)' },
  { t: 'ML', d: 'Sensor data collection, gesture recognition, data pipelines, recommender systems, model deployment' },
  { t: 'Engineering', d: 'TypeScript, React, Electron, Swift, SwiftUI, Core Audio, Web Audio, Canvas, Python, Supabase (PostgreSQL, Edge Functions)' },
  { t: 'Design', d: 'Interaction design, design systems, software and hardware prototyping, Figma' },
  { t: 'Physical', d: 'Raspberry Pi, Arduino, sensors, Rhino + Grasshopper, 3D printing' },
];

export const honors: { t: string; when: string }[] = [
  { t: 'Frank-Ratchye Further Fund grant, CMU', when: '’26' },
  { t: 'Judge’s Choice, Red Robot Hackathon, CMU', when: '’24' },
  { t: 'Best Future Designer, Solar Decathlon China', when: '’21' },
];

export const languages = 'Mandarin (native), English (fluent)';
