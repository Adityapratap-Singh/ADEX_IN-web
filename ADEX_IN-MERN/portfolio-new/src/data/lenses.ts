/**
 * Lenses: different sides of me for different people checking the portfolio.
 * Pick a lens and the page reorders itself (sections, projects, timeline, skills, books).
 * Every claim below comes from the rest of the site's own content.
 * Share a lens directly with a link like  https://your-site/?lens=research
 */

export type LensId = 'all' | 'tech' | 'research' | 'leadership' | 'management' | 'founder';
export type SectionId = 'domains' | 'projects' | 'services' | 'books' | 'stage' | 'journey' | 'about' | 'now';

export function resumeDownloadUrl(lens: LensId): string {
  return `/api/download-resume?lens=${encodeURIComponent(lens)}`;
}

export interface LensProof {
  /** Big retro number or word, like "70 members". */
  readonly stat: string;
  readonly text: string;
  /** Section anchor to jump to, like "#projects". */
  readonly href: string;
}

export interface Lens {
  readonly id: LensId;
  readonly label: string;
  /** Short retro glyph shown on the lens card. */
  readonly glyph: string;
  /** One line under the label on the card. */
  readonly tagline: string;
  readonly title: string;
  readonly summary: string;
  /** Replaces the hero sticker / intro line while this lens is active. */
  readonly heroEyebrow?: string;
  readonly heroLead?: string;
  readonly proof: readonly LensProof[];
  readonly cta: { readonly label: string; readonly href: string };
  /** Order of the middle sections. Hero, the lens picker and contact stay put. */
  readonly sections: readonly SectionId[];
  /** Domain tab ("Pick a mode") opened for this lens. */
  readonly domain: string;
  /** Bookshelf tab shown first. */
  readonly shelf: 'roadmap' | 'tech' | 'founder';
  /** Project title -> why it matters for this lens. Listed projects come first, in this order. */
  readonly projectNotes: Readonly<Record<string, string>>;
  /** Timeline entries to highlight (matched against the entry title). */
  readonly experience: readonly string[];
  /** Skill chips to highlight. */
  readonly skills: readonly string[];
  /** Contact form hint text. */
  readonly placeholder: string;
}

const DEFAULT_ORDER: readonly SectionId[] = ['domains', 'projects', 'services', 'books', 'stage', 'journey', 'about', 'now'];

export const lenses: readonly Lens[] = [
  {
    id: 'all',
    label: 'All sides',
    glyph: '◎',
    tagline: 'The full picture',
    title: 'Every side, in one scroll.',
    summary: 'This is the default view: builder, founder, researcher and leader all together. Pick a lens above and the site reorders itself around that side of me.',
    proof: [],
    cta: { label: 'See the builds', href: '#projects' },
    sections: DEFAULT_ORDER,
    domain: 'tech',
    shelf: 'roadmap',
    projectNotes: {},
    experience: [],
    skills: [],
    placeholder: 'Internship, collab, project idea, a coffee invite…',
  },
  {
    id: 'tech',
    label: 'Tech',
    glyph: '</>',
    tagline: 'Full-stack + embedded',
    title: 'Hiring for tech? Start with the builds.',
    summary: 'Projects come first, ranked by how much engineering is inside. The skills, the internship and the freelance record are one scroll away.',
    heroEyebrow: 'Tech lens · Full-stack + embedded',
    heroLead: 'Full-stack dev who also writes firmware. React and Node for the browser, C++ for the chip, local models for the brains.',
    proof: [
      { stat: 'Since 2022', text: 'Shipping full-stack apps for clients, with payments, auth and databases.', href: '#journey' },
      { stat: '9 builds', text: 'Web, IoT and local-AI projects, two of them built and sold.', href: '#projects' },
      { stat: 'Codec', text: 'Software development intern: React, Node and REST APIs in an Agile team.', href: '#journey' },
      { stat: 'No cloud', text: 'An offline sign-language device on a Raspberry Pi, camera to speech.', href: '#projects' },
    ],
    cta: { label: 'See the builds', href: '#projects' },
    sections: ['domains', 'projects', 'services', 'journey', 'about', 'books', 'stage', 'now'],
    domain: 'tech',
    shelf: 'tech',
    projectNotes: {
      ADEX_ISL: 'Vision, LLM and speech on-device. No cloud.',
      'ARMO AI Dev Pipeline': 'A multi-agent system with its own QA and repair loop.',
      'Hell Out Café POS': 'In production at my café, with real users.',
      'ESP32 Home Security': 'Shipped IoT: gas alerts cut power first, automations survive Wi-Fi drops.',
      'Automatic Parking Gate': 'Firmware with noise filtering and settings saved to memory.',
      VideoMeet: 'Real-time WebRTC and Socket.io, end to end.',
    },
    experience: ['Codec', 'Freelance', 'ADEX_IN', 'B.E.'],
    skills: ['Python', 'JavaScript', 'C/C++', 'Next.js', 'Express', 'REST APIs', 'ESP32', 'Git', 'Linux'],
    placeholder: 'Internship, project, code review, a coffee invite…',
  },
  {
    id: 'research',
    label: 'Research',
    glyph: '∑',
    tagline: 'Multi-agent + local AI',
    title: 'Looking for a researcher? Start with the paper.',
    summary: 'The research section moves up, followed by the projects with real ML and agent work and the technical reading list.',
    heroEyebrow: 'Research lens · Multi-agent + local AI',
    heroLead: 'I co-authored a paper on a multi-agent system and now build an offline sign-language device. I like questions nobody has fully answered yet.',
    proof: [
      { stat: 'Co-authored', text: 'ARMO: a multi-agent orchestrator on local models, written up as a paper.', href: '#stage' },
      { stat: 'Presented', text: 'Took the paper to a research audience at college.', href: '#stage' },
      { stat: 'In progress', text: 'Offline Indian Sign Language recognition with hand tracking and a local LLM.', href: '#projects' },
      { stat: 'Toolbox', text: 'Python, PyTorch, OpenCV, ONNX and Ollama.', href: '#about' },
    ],
    cta: { label: 'Read the research', href: '#stage' },
    sections: ['domains', 'stage', 'projects', 'books', 'journey', 'about', 'services', 'now'],
    domain: 'researcher',
    shelf: 'tech',
    projectNotes: {
      'ARMO AI Dev Pipeline': 'Co-authored paper. Multi-agent orchestration on local models.',
      ADEX_ISL: 'Applied ML under real constraints: offline, on-device, accessible.',
    },
    experience: ['ADEX_IN', 'B.E.'],
    skills: ['Python', 'LLMs', 'OpenCV', 'ONNX', 'Linux'],
    placeholder: 'Research collab, paper, thesis project…',
  },
  {
    id: 'leadership',
    label: 'Leadership',
    glyph: '★',
    tagline: 'Teams + events',
    title: 'Looking for a leader? Start with the people.',
    summary: 'The timeline and events come first: the teams I have led and what they built.',
    heroEyebrow: 'Leadership lens · Teams + events',
    heroLead: 'I led a 70-member entrepreneurship cell and now lead a multidisciplinary team building accessibility products. I set the plan, share the credit, then get out of the way.',
    proof: [
      { stat: '70 members', text: 'Led the Entrepreneurship Cell at Siddhant College.', href: '#journey' },
      { stat: 'Project lead', text: 'Founder of ADEX_IN: architecture, planning and docs for a student team.', href: '#journey' },
      { stat: 'Events', text: 'Organised innovation and entrepreneurship events for the whole college.', href: '#stage' },
      { stat: 'Mentoring', text: 'I mentor juniors and leave handoffs people can actually follow.', href: '#doing' },
    ],
    cta: { label: 'See the timeline', href: '#journey' },
    sections: ['domains', 'journey', 'stage', 'projects', 'books', 'about', 'services', 'now'],
    domain: 'leader',
    shelf: 'founder',
    projectNotes: {
      ADEX_ISL: 'Led by me: a multidisciplinary student team.',
      'Hell Out Café POS': 'Started and run by me, with real customers.',
    },
    experience: ['ADEX_IN', 'Entrepreneurship', 'Café'],
    skills: ['Agile'],
    placeholder: 'Team lead role, event, mentoring…',
  },
  {
    id: 'management',
    label: 'Management',
    glyph: '▦',
    tagline: 'Plans + operations',
    title: 'Looking for a manager? Start with how I run things.',
    summary: 'Operations, planning and delivery come first: the café, the team plans and the Agile experience.',
    heroEyebrow: 'Management lens · Plans + operations',
    heroLead: 'I run a café, a student product team and a freelance practice. Clear owners, a visible plan and tools that make the next step obvious.',
    proof: [
      { stat: 'Since 2023', text: 'Running Hell Out Café: ordering, kitchen display, stock and access roles in one system.', href: '#journey' },
      { stat: 'Plan owner', text: 'I own the plan, the architecture and the docs at ADEX_IN.', href: '#journey' },
      { stat: 'Agile', text: 'Worked in an Agile team at Codec Technologies.', href: '#journey' },
      { stat: 'SWOT', text: 'Wrote the business plan for an assistive device aimed at schools, hospitals and NGOs.', href: '#domains' },
    ],
    cta: { label: 'See the timeline', href: '#journey' },
    sections: ['domains', 'journey', 'projects', 'services', 'about', 'books', 'stage', 'now'],
    domain: 'manager',
    shelf: 'founder',
    projectNotes: {
      'Hell Out Café POS': 'Operations as software: ordering, kitchen flow, stock, access roles.',
      ADEX_ISL: 'Scoped, planned and documented by me for the team.',
      'Automatic Parking Gate': 'Delivered to a client: scoped, simulated, then built.',
    },
    experience: ['ADEX_IN', 'Codec', 'Café', 'Entrepreneurship'],
    skills: ['Agile'],
    placeholder: 'Operations or project role, a plan to untangle…',
  },
  {
    id: 'founder',
    label: 'Founder',
    glyph: '⚑',
    tagline: 'Build, sell, learn',
    title: 'Looking for a founder? Start with what I sold.',
    summary: 'The builds that reached real customers come first, then the café and the teams I started.',
    heroEyebrow: 'Founder lens · Build, sell, learn',
    heroLead: 'I started with a café, built the POS software it runs on, and sold hardware to real clients. I test ideas on real people before I scale them.',
    proof: [
      { stat: 'Since 2023', text: 'Founded Hell Out Café, a live lab for my own POS software.', href: '#projects' },
      { stat: '2 sold', text: 'A parking gate and a home security system, built and sold.', href: '#projects' },
      { stat: '70 members', text: 'Founded the Entrepreneurship Cell at Siddhant College.', href: '#journey' },
      { stat: 'ADEX_IN', text: 'Founder and project lead building accessibility products.', href: '#journey' },
    ],
    cta: { label: 'See what I sold', href: '#projects' },
    sections: ['domains', 'projects', 'journey', 'services', 'books', 'stage', 'about', 'now'],
    domain: 'founder',
    shelf: 'founder',
    projectNotes: {
      'Hell Out Café POS': 'My café as a live lab, tested on real people.',
      'Automatic Parking Gate': 'Built and sold to a client.',
      'ESP32 Home Security': 'Built and sold.',
      ADEX_ISL: 'The next product, with a written business plan.',
    },
    experience: ['Café', 'Entrepreneurship', 'ADEX_IN', 'Freelance'],
    skills: ['Next.js', 'Express', 'ESP32'],
    placeholder: 'Co-founding, a product idea, a pilot…',
  },
];

export const lensById = (id: LensId): Lens => lenses.find((lens) => lens.id === id) ?? lenses[0];
export const isLensId = (value: string | null): value is LensId => lenses.some((lens) => lens.id === value);
