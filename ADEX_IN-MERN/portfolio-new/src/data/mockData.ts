export interface Domain {
  readonly id: string;
  readonly tabLabel: string;
  readonly mode: string;
  readonly title: string;
  readonly description: string;
  readonly chips: readonly string[];
  readonly highlights: readonly string[];
  readonly cta?: { readonly label: string; readonly href: string };
}

export interface Project {
  readonly label: string;
  readonly title: string;
  readonly category: ProjectCategory;
  readonly description: string;
  readonly technologies: string;
  readonly featured?: boolean;
  readonly wide?: boolean;
  /** Optional: add a live/GitHub link and the card gets a "View" button automatically. */
  readonly href?: string;
  /** Optional: path to a screenshot in /public (e.g. '/shots/parking-gate.webp'). The card shows it under the title bar. */
  readonly image?: string;
  /** Short filename shown in the retro window bar. */
  readonly file: string;
}

export type ProjectCategory = 'AI & ML' | 'Web & apps' | 'Hardware & IoT';

export interface Experience {
  readonly when: string;
  readonly title: string;
  readonly description: string;
}

export interface Service {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export type BookCategory = 'Habits & focus' | 'Money' | 'Business & career' | 'People & power' | 'Mind & meaning';
export type ReadStatus = 'done' | 'reading' | 'next';

export interface Book {
  readonly title: string;
  readonly author: string;
}

export interface ReadingPhase {
  readonly phase: number;
  readonly core: Book;
  readonly parallel: readonly Book[];
  readonly purpose: string;
  readonly category: BookCategory;
  /** Optional: set to 'done' | 'reading' | 'next' and the phase shows a status badge. */
  readonly status?: ReadStatus;
}

export interface ShelfBook extends Book {
  readonly note?: string;
  readonly status?: ReadStatus;
}

export interface FounderBook {
  readonly title: string;
  readonly label: string;
  readonly summary: string;
  readonly tags: readonly string[];
}

export interface PaperItem {
  readonly title: string;
  readonly label: string;
  readonly summary: string;
  readonly tags: readonly string[];
  readonly href?: string;
}

export interface TalkItem {
  readonly title: string;
  readonly where: string;
  readonly when: string;
  readonly description: string;
  readonly image?: string;
  readonly href?: string;
}

export interface NowItem {
  readonly key: string;
  readonly value: string;
}

const publicAsset = (filename: string): string => `/adityapratap-singh/${filename}`;

export const portfolioLinks = {
  profileImage: publicAsset('aditya-profile.png'),
  profileImageWebp: publicAsset('aditya-profile.webp'),
  logo: '#top',
  projects: '#projects',
  contact: '#contact',
  email: 'adityaprataps406@gmail.com',
  phone: '+917355259901',
  phoneDisplay: '+91 73552 59901',
  linkedIn: 'https://www.linkedin.com/in/aadi-p-s',
  github: 'https://github.com/Adityapratap-Singh',
  /**
   * Paste a Formspree / Web3Forms style endpoint here (e.g. 'https://formspree.io/f/xxxxxx')
   * and the contact form sends straight to your inbox. Leave empty to fall back to mailto.
   */
  formEndpoint: '' as string,
} as const;

export const copy = {
  logo: 'ADI.SINGH',
  navigationLabel: 'Main navigation',
  introDialogLabel: 'Welcome',
  introWord: 'TADKA',
  introTagline: 'a little tadka of tech, startups & stage time',
  introLabel: "Yo, who's visiting? Drop your name.",
  introPlaceholder: 'your name',
  introButton: 'Press start',
  heroEyebrow: "Pune · Software Engineer · B.E. IT '28",
  heroGreetingPrefix: 'Hey',
  heroGreetingDefaultPrefix: 'Hey, I’m',
  heroGreetingDefaultName: 'Adityapratap.',
  heroGreetingSuffix: ', I’m Adityapratap.',
  heroLead: 'Full-stack dev, embedded tinkerer and café owner. I build things that blink, sell and sometimes speak.',
  heroCurrentWork: 'Right now: an offline sign-language device. No cloud, no excuses.',
  heroWindowTitle: 'adityapratap.jpg',
  heroWindowStatus: 'status: building something',
  heroPhotoAlt: 'Adityapratap Singh seated on a folding chair in a grey studio, black jacket and jeans',
  internshipSticker: 'Open to internships & builds',
  seeBuilds: 'See the builds',
  hireMe: 'Hire me (or say hi)',
  downloadResume: 'Grab my resume',
  domainsTablistLabel: 'Portfolio roles',
  domainsEyebrow: 'Pick a mode',
  domainsTitle: 'Multiple hats, one head',
  projectsEyebrow: 'Selected builds',
  projectsTitle: 'Stuff I actually shipped',
  servicesEyebrow: 'Work with me',
  servicesTitle: 'What I can build for you',
  journeyEyebrow: 'The journey so far',
  journeyTitle: "Where I've been",
  aboutGreeting: 'Hi',
  aboutDefaultName: 'there',
  aboutLeadStart: "I'm the one who",
  aboutHighlight: 'builds the whole thing',
  aboutLeadEnd: ', from the wiring to the login page.',
  aboutDescription: 'Open to a software engineering internship. I like small teams, hard problems and products that get used on a Tuesday, not just demoed on a Friday.',
  contactEyebrow: "Let's talk",
  contactTitle: 'Hit me up,',
  contactName: 'Your name',
  contactEmail: 'Your email',
  contactMessage: 'Message',
  contactPlaceholder: 'Internship, collab, project idea, a coffee invite…',
  contactButton: 'Send it',
  contactSending: 'Sending…',
  contactSent: 'Message sent. Talk soon!',
  contactError: 'That did not go through. Email me directly instead.',
  contactNoteLive: 'Goes straight to my inbox.',
  copyEmail: 'Copy email',
  copiedEmail: 'Copied!',
  skipLink: 'Skip to content',
  backToTop: 'Back to top',
  viewProject: 'View project',
  contactNote: 'Hitting send opens your email app with everything filled in. You just press send once more.',
  contactDefaultName: 'friend',
  contactSubjectPrefix: 'Portfolio message from',
  linkedInLabel: 'LinkedIn ↗',
  githubLabel: 'GitHub ↗',
  footerLocation: '© Adityapratap Singh · Pune, India',
  footerTagline: 'Made with tadka and too much coffee ☕',
  tickerWords: ['TECH', 'STARTUPS', 'PUBLIC SPEAKING', 'READING', 'IOT', 'AI', 'CAFÉ', 'COFFEE', 'SHIP IT'],
  booksEyebrow: 'The bookshelf',
  booksTitle: 'Reading Time 📖',
  booksTabRoadmap: 'Roadmap',
  booksTabTech: 'Tech shelf',
  booksTabFounder: 'Founder shelf',
  booksIntro: 'Books that shaped how I think, build and make decisions.',
  booksTechIntro: 'Books that made me a better builder.',
  booksFounderIntro: 'Playbooks and stories from people who built it first.',
  booksFilterLabel: 'Filter the roadmap by theme',
  booksAll: 'All',
  booksShowAll: 'Show all',
  booksShowLess: 'Show fewer',
  booksCore: 'Core',
  booksParallel: 'Parallel',
  stageEyebrow: 'Beyond code',
  stageTitle: 'Papers, talks & events',
  stageResearch: 'Research',
  stageTalks: 'Talks & events',
  readPaper: 'Read the paper',
  viewTalk: 'See more',
  nowEyebrow: 'Right now',
  nowTitle: 'What I’m up to',
  nowFile: 'now.txt',
  nowUpdated: 'last updated Dec 2026',
  themeToArcade: 'Arcade',
  themeToPaper: 'Paper',
  themeSwitchToArcade: 'Switch to the dark arcade theme',
  themeSwitchToPaper: 'Switch to the light paper theme',
  soundOn: 'Sound on',
  soundOff: 'Sound off',
  soundTurnOn: 'Turn on button sounds',
  soundTurnOff: 'Turn off button sounds',
  lensEyebrow: 'Pick a lens',
  lensTitle: 'Who’s checking me out?',
  lensIntro: 'Choose what you are here for. The page reorders itself around that side of me.',
  lensGroupLabel: 'Choose a lens',
  lensViewing: 'Viewing as',
  lensChange: 'Change lens',
  lensCopyLink: 'Copy link to this view',
  lensLinkCopied: 'Link copied!',
  lensResume: 'Resume',
  lensPick: 'Lens pick',
  lensMatch: 'Lens match',
  lensWindow: 'lens.exe',
  waysTitle: 'Ways I work',
  collaborationTitle: 'Collaboration',
  waysDescription: 'I own the problem end to end, talk early, ship small and often, and think about the person on the other side of the screen.',
  collaborationDescription: 'Happy working with design, PMs and clients. I mentor juniors and leave handoffs people can actually follow.',
} as const;

export const contactSocialLinks = [
  { label: copy.linkedInLabel, href: portfolioLinks.linkedIn },
  { label: copy.githubLabel, href: portfolioLinks.github },
] as const;

export interface NavigationLink {
  readonly label: string;
  readonly href: string;
}

export const navigation: readonly NavigationLink[] = [
  { label: 'Who', href: '#domains' },
  { label: 'Builds', href: '#projects' },
  { label: 'Books', href: '#books' },
  { label: 'Journey', href: '#journey' },
  { label: 'Say hi', href: '#contact' },
];

export const heroNavigation = {
  seeBuilds: portfolioLinks.projects,
  hireMe: portfolioLinks.contact,
} as const;

export const domains: readonly Domain[] = [
  {
    id: 'tech',
    tabLabel: '01 Tech',
    mode: 'Mode 01',
    title: 'Builds that blink and think.',
    description: 'Full-stack apps in React, Next.js and Node, plus firmware on a chip the size of a coin. Local AI, sensors, relays, the whole stack down to the wires.',
    chips: ['React', 'Node.js', 'MongoDB', 'ESP32', 'Arduino', 'Python', 'PyTorch', 'Ollama', 'Docker'],
    highlights: [
      'Built a multi-agent system that turns requirements into apps, with its own QA and repair loop.',
      'Engineered parking-gate firmware with noise filtering and settings saved to memory.',
      'Shipped a Wi-Fi home security and automation system, with gas alerts that cut power first.',
      'Currently building an offline Indian Sign Language device that runs with no cloud.',
    ],
  },
  {
    id: 'founder',
    tabLabel: '02 Founder',
    mode: 'Mode 02',
    title: 'Start small, test on real people.',
    description: 'My café is a live lab for the POS software I build. If the queue breaks at lunch rush, I find out in minutes, not in a bug report.',
    chips: ['Hell Out Café', 'ADEX_IN', 'Product planning', 'B2B2C'],
    highlights: [
      'Run Hell Out Café since 2023, with QR ordering, a kitchen display and live stock tracking.',
      'Founder and project lead at ADEX_IN, a student team building accessibility products.',
      'Wrote the business plan and SWOT for an assistive device aimed at schools, hospitals and NGOs.',
      'Led a 70-member entrepreneurship cell at Siddhant College.',
    ],
  },
  {
    id: 'speaker',
    tabLabel: '03 Speaker',
    mode: 'Mode 03',
    title: 'Say it loud. Say it clear.',
    description: "My favourite moment is when a room goes quiet because someone finally explained the thing. I've chased it on stage and in front of a research crowd.",
    chips: ['Research talks', 'Event hosting', 'Demos'],
    highlights: [
      'Presented a co-authored research paper on a multi-agent AI system at college.',
      'Organised innovation and entrepreneurship events for the whole college.',
      'Demo-first talks: I bring the hardware, not just slides.',
    ],
  },
  {
    id: 'reader',
    tabLabel: '04 Reader',
    mode: 'Mode 04',
    title: 'Always a book in the bag.',
    description: 'Reading is where my ideas start. Systems thinking, product stories and the odd biography to keep me humble.',
    chips: ['Systems', 'Product', 'Biographies'],
    highlights: [
      'Working through a 20-phase roadmap: a core book plus a parallel read in every phase.',
      "Favourite habit: reading a product's code the way other people read novels.",
      'Happy to swap book picks over a coffee at the café.',
    ],
    cta: { label: 'Open the bookshelf', href: '#books' },
  },
  {
    id: 'organizer',
    tabLabel: '05 Event Organizer',
    mode: 'Mode 05',
    title: 'Bring people together.',
    description: 'I like getting people into one room, whether it is a college innovation event or a team that needs a plan and a clear next step.',
    chips: ['Events', 'Coordination', 'Community'],
    highlights: [
      'Organised innovation and entrepreneurship events for the whole college.',
      'Coordinate teams and keep the plan moving from kickoff to the final session.',
      'Build meaningful experiences that give people a reason to show up.',
    ],
  },
  {
    id: 'leader',
    tabLabel: '06 Leader',
    mode: 'Mode 06',
    title: 'Build the team, then get out of the way.',
    description: 'I want everyone on the team to contribute, and the work to be fun enough that people keep showing up for it.',
    chips: ['Team building', 'Mentoring', 'Collaboration'],
    highlights: [
      'Led a 70-member student team at the Entrepreneurship Cell.',
      'Empower teams to thrive, making work inclusive and genuinely productive.',
      'Partner with design, product and stakeholders, mentoring juniors along the way.',
    ],
  },
  {
    id: 'researcher',
    tabLabel: '07 Researcher',
    mode: 'Mode 07',
    title: 'Curious first, then rigorous.',
    description: 'I like problems where nobody has written the answer down yet. Multi-agent systems, local models and assistive AI are where I keep poking.',
    chips: ['Multi-agent systems', 'Local LLMs', 'Computer vision', 'Accessibility AI'],
    highlights: [
      'Co-authored a research paper on ARMO, a multi-agent orchestrator that runs on local models.',
      'Presented the paper to a research audience at college.',
      'Building an offline Indian Sign Language pipeline: hand tracking, a local LLM for grammar, local speech.',
      'Comfortable in the research stack: Python, PyTorch, OpenCV, ONNX and Ollama.',
    ],
    cta: { label: 'Read the research', href: '#stage' },
  },
  {
    id: 'manager',
    tabLabel: '08 Manager',
    mode: 'Mode 08',
    title: 'Make the plan. Keep it moving.',
    description: 'I run a café and student teams the same way: clear owners, a visible plan and tools that make the next step obvious.',
    chips: ['Operations', 'Planning', 'Agile', 'Documentation', 'Stakeholders'],
    highlights: [
      'Run Hell Out Café with ordering, kitchen flow, stock and access roles in one system I built.',
      'Own the plan, the architecture and the docs for the ADEX_IN student team.',
      'Worked in an Agile team at Codec Technologies.',
      'Wrote a business plan and SWOT for an assistive device aimed at schools, hospitals and NGOs.',
    ],
    cta: { label: 'See the timeline', href: '#journey' },
  },
];

export const projects: readonly Project[] = [
  {
    label: 'In progress · 2026 →',
    title: 'ADEX_ISL',
    category: 'AI & ML',
    file: 'adex_isl.py',
    description: 'An offline device that turns Indian Sign Language into speech. Camera in, hand tracking, a local LLM to fix the grammar, local text-to-speech out. Zero cloud.',
    technologies: 'Python · MediaPipe · Ollama · Raspberry Pi',
    featured: true,
  },
  {
    label: 'Built & sold to a client',
    title: 'Automatic Parking Gate',
    category: 'Hardware & IoT',
    file: 'parking_gate.ino',
    description: 'An Arduino gate built on a state machine, with noise-proof sensor readings and a 15 cm detection threshold. Simulated first, wired second.',
    technologies: 'Arduino Uno · C++ · HC-SR04 · Servo',
  },
  {
    label: 'Built & sold',
    title: 'ESP32 Home Security',
    category: 'Hardware & IoT',
    file: 'home_security.cpp',
    description: 'Motion, window, temperature and light sensors with remote control in Blynk. Automations keep running even when the Wi-Fi drops.',
    technologies: 'ESP32 · C++ · Blynk IoT · MQ-2',
  },
  {
    label: '2026 · co-authored paper',
    title: 'ARMO AI Dev Pipeline',
    category: 'AI & ML',
    file: 'armo.py',
    description: 'A multi-agent orchestrator that turns requirements into apps, using Architect, Frontend, Backend, Security and DevOps agents on local models.',
    technologies: 'Python · Ollama · Multi-agent',
  },
  {
    label: 'Live at my café · 2023 →',
    title: 'Hell Out Café POS',
    category: 'Web & apps',
    file: 'hell_out_pos.app',
    description: 'A real-time point of sale and kitchen dashboard: table bills, QR ordering, auto-generated UPI payment QR codes, live kitchen status and sales analytics.',
    technologies: 'Real-time · UPI QR · Kitchen display · Analytics',
  },
  {
    label: 'Full stack · MERN',
    title: 'VideoMeet',
    category: 'Web & apps',
    file: 'videomeet.jsx',
    description: 'Video conferencing with WebRTC and Socket.io. Join rooms by code, chat in the meeting, keep a history, and filter NSFW content client-side with TensorFlow.js.',
    technologies: 'MongoDB · Express · React · Node · WebRTC · MUI',
  },
  {
    label: 'Digital invitations',
    title: 'Manglam',
    category: 'Web & apps',
    file: 'manglam.js',
    description: 'A wedding invitation platform with unique guest links, open tracking, family RSVPs and Hindi-friendly design. Built with rate limiting, bcrypt and secure cookies.',
    technologies: 'Node.js · Express · MongoDB · Helmet',
  },
  {
    label: 'Birthday microsites',
    title: 'YayDay',
    category: 'Web & apps',
    file: 'yayday.js',
    description: 'A builder for private, multi-slide birthday pages with music, secret codes, coupons, bucket lists and a memories gallery. Guests leave messages live.',
    technologies: 'Express · EJS · MongoDB · Socket.io · Cloudinary',
  },
  {
    label: 'Chrome extension · MV3',
    title: 'Price Comparison',
    category: 'Web & apps',
    file: 'price_compare.crx',
    description: 'A Chrome extension and Node backend that scrapes Amazon, Flipkart, Myntra and Snapdeal with Puppeteer. Compare prices by typing a product name or selecting text on any page.',
    technologies: 'Chrome MV3 · Express · Puppeteer',
    wide: true,
  },
];

export const services: readonly Service[] = [
  { number: '01', title: 'Web design', description: 'Interfaces with a point of view: responsive, fast to load and easy for a client to run on their own.' },
  { number: '02', title: 'Web development', description: 'Full-stack apps with auth, payments and databases. MERN is home turf, and I have shipped for clients since 2022.' },
  { number: '03', title: 'AI \n & \nMachine Learning', description: 'Models that leave the notebook: vision, local LLMs and on-device inference that solve an actual problem.' },
  { number: '04', title: 'Internet of Things', description: 'Sensors, relays and firmware wired into systems that work, like the gas alert that cuts the power before it pings you.' },
  { number: '05', title: 'CUDA', description: 'GPU-accelerated computing for training and running machine learning models faster.' },
  { number: '06', title: 'Leadership', description: 'I led a 70-member student team. I set the plan, share the credit and then get out of the way.' },
];

export const experience: readonly Experience[] = [
  {
    when: '2026 – Present',
    title: 'Founder & Project Lead, ADEX_IN',
    description: 'Leading a multidisciplinary student team on accessibility products. I own the architecture, the planning and the docs.',
  },
  {
    when: 'Dec 2025 – Jan 2026',
    title: 'Software Development Intern, Codec Technologies',
    description: 'Shipped features in React, Node and Express for an Agile team, including REST APIs and authentication.',
  },
  {
    when: 'Siddhant College',
    title: 'Founder, Entrepreneurship Cell',
    description: 'Led a 70-member student team and organised innovation and entrepreneurship events.',
  },
  {
    when: '2023 – Present',
    title: 'Founder, Hell Out Café',
    description: 'Running a café with a custom POS as the live testbed: ordering, kitchen display, stock and role-based access.',
  },
  {
    when: 'Nov 2022 – Present',
    title: 'Freelance Full Stack Developer',
    description: 'Custom web apps, dashboards and automation for clients, with payments, auth and databases.',
  },
  {
    when: 'Expected 2028',
    title: 'B.E. Information Technology, Siddhant College of Engineering',
    description: 'Pune, Savitribai Phule Pune University.',
  },
];

export const skillGroups = [
  { label: 'Languages', items: ['Python', 'JavaScript', 'C/C++', 'SQL'] },
  { label: 'Web & AI', items: ['Next.js', 'Express', 'REST APIs', 'Tailwind', 'LLMs', 'OpenCV', 'ONNX'] },
  { label: 'Hardware & tools', items: ['ESP32', 'Sensors', 'Git', 'Linux', 'Agile'] },
] as const;

const book = (title: string, author: string): Book => ({ title, author });

export const readingPhases: readonly ReadingPhase[] = [
  { phase: 1, core: book('Deep Work', 'Cal Newport'), parallel: [book('Why We Sleep', 'Matthew Walker')], purpose: 'Focus + energy foundation', category: 'Habits & focus' },
  { phase: 2, core: book('Atomic Habits', 'James Clear'), parallel: [book('Wings of Fire', 'A.P.J. Abdul Kalam')], purpose: 'Systems + motivation', category: 'Habits & focus' },
  { phase: 3, core: book('I Will Teach You to Be Rich', 'Ramit Sethi'), parallel: [book('The Protestant Ethic and the Spirit of Capitalism', 'Max Weber')], purpose: 'Practical finance + belief', category: 'Money' },
  { phase: 4, core: book('The Millionaire Next Door', 'Thomas J. Stanley & William D. Danko'), parallel: [book('The Zahir', 'Paulo Coelho')], purpose: 'Wealth reality + reflection', category: 'Money' },
  { phase: 5, core: book('Your Money or Your Life', 'Vicki Robin & Joe Dominguez'), parallel: [book('Finite and Infinite Games', 'James P. Carse')], purpose: 'Meaning + long-term view', category: 'Money' },
  { phase: 6, core: book('The Courage to Be Disliked', 'Ichiro Kishimi & Fumitake Koga'), parallel: [book('The Long-Winded Lady', 'Maeve Brennan')], purpose: 'Identity + observation', category: 'Mind & meaning' },
  { phase: 7, core: book('Mindset', 'Carol S. Dweck'), parallel: [book('The Daughter of Time', 'Josephine Tey')], purpose: 'Growth + critical thinking', category: 'Habits & focus' },
  { phase: 8, core: book('Quiet', 'Susan Cain'), parallel: [book('Stoner', 'John Williams')], purpose: 'Self-awareness', category: 'Mind & meaning' },
  { phase: 9, core: book('The Power of Now', 'Eckhart Tolle'), parallel: [book('The Book of Disquiet', 'Fernando Pessoa')], purpose: 'Awareness + introspection', category: 'Mind & meaning' },
  { phase: 10, core: book('So Good They Can’t Ignore You', 'Cal Newport'), parallel: [book('Outwitting the Devil', 'Napoleon Hill')], purpose: 'Career capital', category: 'Business & career' },
  { phase: 11, core: book('How to Win Friends and Influence People', 'Dale Carnegie'), parallel: [book('The Presentation of Self in Everyday Life', 'Erving Goffman')], purpose: 'Social skills', category: 'People & power' },
  { phase: 12, core: book('The Laws of Human Nature', 'Robert Greene'), parallel: [book('The Inner Citadel', 'Pierre Hadot')], purpose: 'Human behavior + Stoicism', category: 'People & power' },
  { phase: 13, core: book('Influence: The Psychology of Persuasion', 'Robert Cialdini'), parallel: [book('Influencing the Masses; Chanakya Niti', 'Chanakya')], purpose: 'Persuasion + mass psychology + ancient wisdom', category: 'People & power' },
  { phase: 14, core: book('Thinking, Fast and Slow', 'Daniel Kahneman'), parallel: [book('The Stranger', 'Albert Camus')], purpose: 'Decision-making + existential balance', category: 'Mind & meaning' },
  { phase: 15, core: book('The 48 Laws of Power', 'Robert Greene'), parallel: [book('Arthashastra', 'Kautilya')], purpose: 'Power: ancient meets modern', category: 'People & power' },
  { phase: 16, core: book('The Intelligent Investor', 'Benjamin Graham'), parallel: [book('The Denial of Death', 'Ernest Becker')], purpose: 'Investing + deep psychology', category: 'Money' },
  { phase: 17, core: book('Man’s Search for Meaning', 'Viktor E. Frankl'), parallel: [book('Siddhartha', 'Hermann Hesse')], purpose: 'Integration + synthesis', category: 'Mind & meaning' },
];

export const bookCategories: readonly BookCategory[] = ['Habits & focus', 'Money', 'Business & career', 'People & power', 'Mind & meaning'];

/**
 * Fill these in while previewing. Each entry: { title, author, note?, status? }.
 * Example: { title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', note: 'Why I trust queues now.' }
 */
export const techBooks: readonly FounderBook[] = [
  {
    title: 'The Pragmatic Programmer',
    label: 'Andrew Hunt & David Thomas · software engineering',
    summary: 'A timeless guide to becoming a better software developer through clean code, practical problem-solving, automation and professional engineering habits.',
    tags: ['Software Engineering', 'Best Practices', 'Problem Solving'],
  },
  {
    title: 'Clean Code',
    label: 'Robert C. Martin · code quality',
    summary: 'Explores how to write readable, maintainable and reliable software through meaningful naming, clean functions, thoughtful architecture and disciplined coding practices.',
    tags: ['Clean Code', 'Architecture', 'Maintainability'],
  },
  {
    title: 'Designing Data-Intensive Applications',
    label: 'Martin Kleppmann · distributed systems',
    summary: 'A deep exploration of databases, distributed systems, data processing and scalable architectures behind modern technology platforms.',
    tags: ['Distributed Systems', 'Databases', 'Scalability'],
  },
  {
    title: 'System Design Interview',
    label: 'Alex Xu · system architecture',
    summary: 'Explains how to design large-scale systems such as social networks, messaging platforms and streaming services using real-world architectural examples.',
    tags: ['System Design', 'Scalability', 'Architecture'],
  },
  {
    title: 'Introduction to Algorithms',
    label: 'Thomas H. Cormen et al. · computer science',
    summary: 'A comprehensive foundation in algorithms, data structures, computational complexity and the mathematical principles behind efficient computing.',
    tags: ['Algorithms', 'Data Structures', 'Computer Science'],
  },
  {
    title: 'Computer Networking: A Top-Down Approach',
    label: 'James Kurose & Keith Ross · networking',
    summary: 'Builds a practical understanding of computer networks, internet protocols, application architecture, routing and network security.',
    tags: ['Networking', 'Internet', 'Protocols'],
  },
  {
    title: 'Operating Systems: Three Easy Pieces',
    label: 'Remzi & Andrea Arpaci-Dusseau · operating systems',
    summary: 'Explores how operating systems manage processes, memory, concurrency and persistent storage through clear explanations and practical examples.',
    tags: ['Operating Systems', 'Memory', 'Concurrency'],
  },
  {
    title: 'Artificial Intelligence: A Modern Approach',
    label: 'Stuart Russell & Peter Norvig · artificial intelligence',
    summary: 'A comprehensive introduction to AI, covering intelligent agents, search algorithms, machine learning, reasoning, planning and decision-making.',
    tags: ['Artificial Intelligence', 'Machine Learning', 'Agents'],
  },
  {
    title: 'Hands-On Machine Learning',
    label: 'Aurélien Géron · machine learning',
    summary: 'A practical guide to building intelligent systems using Python, Scikit-Learn, TensorFlow and modern machine learning techniques.',
    tags: ['Machine Learning', 'Python', 'Deep Learning'],
  },
  {
    title: 'Deep Learning',
    label: 'Ian Goodfellow, Yoshua Bengio & Aaron Courville · deep learning',
    summary: 'Explains the mathematical foundations and architectures behind deep learning, including neural networks, optimization and representation learning.',
    tags: ['Deep Learning', 'Neural Networks', 'Research'],
  },
  {
    title: 'The Cathedral and the Bazaar',
    label: 'Eric S. Raymond · open source',
    summary: 'Examines open-source software development, collaborative engineering and how decentralized communities can build powerful software.',
    tags: ['Open Source', 'Collaboration', 'Software Culture'],
  },
  {
    title: 'Code: The Hidden Language of Computer Hardware and Software',
    label: 'Charles Petzold · computing fundamentals',
    summary: 'Uncovers how computers work from the ground up, connecting binary logic, circuits, processors and programming into one understandable story.',
    tags: ['Computer Science', 'Hardware', 'Fundamentals'],
  },
];
export const founderBooks: readonly FounderBook[] = [
  {
    title: 'The Lean Startup',
    label: 'Eric Ries · founder essential',
    summary: 'A practical guide to building startups through experimentation, validated learning and rapid iteration instead of relying on assumptions.',
    tags: ['Startups', 'MVP', 'Innovation'],
  },
  {
    title: 'Zero to One',
    label: 'Peter Thiel · startup strategy',
    summary: 'Explores how founders build companies that create something entirely new, develop competitive advantages and shape the future.',
    tags: ['Innovation', 'Strategy', 'Monopoly'],
  },
  {
    title: 'The Hard Thing About Hard Things',
    label: 'Ben Horowitz · leadership',
    summary: 'An honest look at the difficult decisions founders face while building companies, managing teams and navigating business crises.',
    tags: ['Leadership', 'Management', 'Resilience'],
  },
  {
    title: 'Shoe Dog',
    label: 'Phil Knight · founder story',
    summary: 'The story behind Nike, sharing the struggles, risks, persistence and unconventional decisions involved in building a global business.',
    tags: ['Entrepreneurship', 'Storytelling', 'Persistence'],
  },
  {
    title: 'Rework',
    label: 'Jason Fried & David Heinemeier Hansson · business',
    summary: 'Challenges traditional business thinking and presents a smarter approach to starting, operating and growing a company with fewer resources.',
    tags: ['Productivity', 'Business', 'Execution'],
  },
  {
    title: 'The $100 Startup',
    label: 'Chris Guillebeau · entrepreneurship',
    summary: 'Shows how individuals turn their skills and ideas into profitable businesses through practical execution, creativity and minimal investment.',
    tags: ['Bootstrapping', 'Business Models', 'Execution'],
  },
  {
    title: 'Founders at Work',
    label: 'Jessica Livingston · founder interviews',
    summary: 'A collection of interviews with successful startup founders about their early struggles, breakthrough moments and lessons from building companies.',
    tags: ['Founder Stories', 'Startups', 'Lessons'],
  },
  {
    title: 'The Psychology of Money',
    label: 'Morgan Housel · financial mindset',
    summary: 'Explores how behaviour, patience and decision-making influence financial success, helping founders develop a healthier relationship with money.',
    tags: ['Finance', 'Mindset', 'Decision Making'],
  },
  {
    title: 'Principles',
    label: 'Ray Dalio · decision-making',
    summary: 'A framework for building strong decision-making systems, creating transparent teams and developing principles for long-term organizational success.',
    tags: ['Systems', 'Leadership', 'Decision Making'],
  },
  {
    title: 'High Output Management',
    label: 'Andrew S. Grove · management',
    summary: 'A practical operating manual for managing teams, improving organizational performance and building systems that scale with a growing company.',
    tags: ['Operations', 'Management', 'Scaling'],
  },
];

export const papers: readonly PaperItem[] = [
  {
    title: 'ARMO',
    label: '2026 · co-authored paper',
    summary: 'A multi-agent orchestrator that runs on local models and turns requirements into working apps, using Architect, Frontend, Backend, Security and DevOps agents.',
    tags: ['Multi-agent', 'Local LLMs', 'Orchestration'],
  },
];

export const talks: readonly TalkItem[] = [
  {
    title: 'Research paper presentation',
    where: 'Siddhant College',
    when: '',
    description: 'Presented a co-authored paper on a multi-agent AI system to a research audience.',
    image: publicAsset('paper-presentation.png'),
  },
  {
    title: 'Entrepreneurship Cell',
    where: 'Entrepreneurship Cell',
    when: 'Siddhant College',
    description: 'Founded and led the Entrepreneurship Cell, organising college-wide events with a 70-member student team.',
    image: publicAsset('e-cell.png'),
  },
];

export const nowItems: readonly NowItem[] = [
  { key: 'building', value: 'An offline sign-language device (ADEX_ISL)' },
  { key: 'reading', value: 'Deep Work' },
  { key: 'learning', value: 'Through working' },
  { key: 'looking', value: 'Any open roles' },
];

/** The closing block under "Right now": a few last words from me, then the quote. */
export const closing = {
  eyebrow: 'Final words',
  lead: 'Thanks for scrolling all the way down.',
  statement: 'Everyone told me to pick a lane. I didn’t. I work at the intersection of disciplines, turning curiosity into connections and connections into things that matter.',
  quote: 'The whole is greater than the sum of its parts.',
  author: 'Aristotle',
} as const;
