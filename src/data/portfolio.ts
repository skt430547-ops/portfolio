import type { EliasBook, EliasLetter, EliasProps } from '@/components/ui/elias-author-hero'

export interface EngineeringProject {
  id: string
  index: string
  title: string
  shortTitle: string
  status: 'Hardware Prototype' | 'Hardware Exploration' | 'Academic & Practice' | 'Concept / In Progress'
  category: string
  summary: string
  description: string
  scopeNotes: string[]
  stack: string[]
  art: EliasBook['art']
  colors: EliasBook['colors']
  image: string
  href?: string
}

export interface TechnicalSkill {
  name: string
  category: 'Programming' | 'Web' | 'Hardware & Core'
  stage: 'completed' | 'learning'
  stageLabel: string
  summary: string
}

export interface EducationItem {
  degree: string
  field: string
  institution: string
  location: string
  status: string
  focusAreas: string[]
}

export interface ExperienceItem {
  id: string
  index: string
  title: string
  context: string
  type: 'Hardware' | 'Software' | 'Learning'
  description: string
  highlights: string[]
}

export const PROFILE = {
  name: 'SK Tamim',
  firstName: 'SK',
  lastName: 'TAMIM',
  role: 'Electrical Engineering Student',
  tagline: 'Exploring Engineering, Programming and Innovation.',
  email: 'skt430547@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sk-tamim-7697b142a/',
  github: 'https://github.com/skt-tamim-ops',
  portrait: '/assets/images/tamim-cutout-hero.png',
  cutout: '/assets/images/tamim-cutout.png',
  originalPortrait: '/assets/images/tamim-portrait.jpg',
  poster: '/assets/images/tamim-poster.jpg',
  location: 'Kharagpur & Kolkata, India',
  institution: 'IEM Kolkata — B.Tech Electrical Engineering',
} as const

export const ENGINEERING_PROJECTS: EngineeringProject[] = [
  {
    id: 'smart-water-level',
    index: '01',
    title: 'Smart Water Level Monitoring System',
    shortTitle: 'Water Level Monitor',
    status: 'Hardware Prototype',
    category: 'Embedded Systems & Sensing',
    summary: 'Ultrasonic tank-depth sensing and threshold alerting built around microcontroller logic.',
    description:
      'An embedded electronics prototype designed to measure liquid depth inside storage tanks using ultrasonic distance sensing, convert pulse timing into level readings, and signal low/high thresholds to prevent overflow and dry-run waste.',
    scopeNotes: [
      'Ultrasonic distance measurement and signal filtering',
      'Threshold indicator outputs for tank full and low states',
      'Embedded microcontroller wiring and power management',
    ],
    stack: ['Arduino', 'Ultrasonic Sensor', 'C / Embedded'],
    art: 'days',
    colors: { cover: '#0f172a', type: '#93c5fd', spine: '#2563eb' },
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
    href: '#projects',
  },
  {
    id: 'arduino-robotics',
    index: '02',
    title: 'Arduino Robotics Project',
    shortTitle: 'Arduino Robotics',
    status: 'Hardware Exploration',
    category: 'Robotics & Actuation',
    summary: 'Hands-on microcontroller control, motor driver wiring, and sensor-assisted chassis motion.',
    description:
      'Practical exploration of embedded robotics combining Arduino microcontrollers, motor driver modules, and sensor inputs to study PWM speed control, directional logic, and reliable breadboard-to-chassis power distribution.',
    scopeNotes: [
      'Motor driver interfacing and PWM speed modulation',
      'Sensor input reading and control loop prototyping',
      'Hardware troubleshooting and circuit testing',
    ],
    stack: ['Arduino', 'Basic Electronics', 'C'],
    art: 'lamp',
    colors: { cover: '#14132a', type: '#c4b5fd', spine: '#7c3aed' },
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&auto=format&fit=crop&q=80',
    href: '#projects',
  },
  {
    id: 'python-programming',
    index: '03',
    title: 'Python Programming Projects',
    shortTitle: 'Python Projects',
    status: 'Academic & Practice',
    category: 'Software & Algorithmic Logic',
    summary: 'Modular Python scripts, computational exercises, and foundational problem-solving utilities.',
    description:
      'A growing collection of structured Python programs focused on mastering core programming concepts, data handling, algorithmic reasoning, and clean modular code organization for engineering computation.',
    scopeNotes: [
      'Structured problem solving with functions and data structures',
      'File processing and command-line workflow scripts',
      'Foundational groundwork for engineering and AI applications',
    ],
    stack: ['Python', 'Algorithms', 'CLI Tools'],
    art: 'path',
    colors: { cover: '#111827', type: '#7dd3fc', spine: '#3b82f6' },
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
    href: '#projects',
  },
  {
    id: 'skin-shield',
    index: '04',
    title: 'Skin Shield Application',
    shortTitle: 'Skin Shield',
    status: 'Concept / In Progress',
    category: 'Digital Health Concept',
    summary: 'Assistive skincare awareness application concept centered on accessible screening workflows.',
    description:
      'An early-stage application concept exploring how software interfaces and intelligent assistance can help users organize skincare observations and preliminary guidance in an approachable format.',
    scopeNotes: [
      'Product concept formulation and user workflow design',
      'Interface prototyping for accessible skincare information',
      'Ongoing iterative learning and technical refinement',
    ],
    stack: ['HTML / CSS', 'JavaScript', 'AI Concept'],
    art: 'sunrise',
    colors: { cover: '#151226', type: '#ddd6fe', spine: '#8b5cf6' },
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80',
    href: '#projects',
  },
]

export const ELIAS_PROJECT_BOOKS: EliasBook[] = ENGINEERING_PROJECTS.map(project => ({
  label: project.shortTitle,
  title: project.title,
  coverLines: project.shortTitle.toUpperCase().split(' '),
  topics: project.stack.slice(0, 2),
  art: project.art,
  colors: project.colors,
  chapter: project.status,
  chapterTitle: project.title,
  text: project.description,
  image: project.image,
  href: project.href,
}))

export const DEAR_FUTURE_LETTER: EliasLetter = {
  eyebrow: 'DEAR FUTURE',
  greeting: 'Dear Future,',
  stamp: 'SK TAMIM',
  postmark: 'EE STUDENT',
  seal: 'ST',
  sealing: 'Sealed for Tomorrow',
  messages: [
    'I am SK Tamim, an Electrical Engineering student passionate about technology, embedded systems, programming and innovation. My goal is to build meaningful products and solve real-world problems through engineering.',
  ],
  counter: 'Note',
}

export const ELIAS_HERO_CONFIG: EliasProps = {
  brand: {
    name: 'SK TAMIM',
    href: '#top',
  },
  navLinks: {
    left: [
      { label: 'About', href: '#about' },
      { label: 'Skills', href: '#skills' },
    ],
    right: [
      { label: 'Projects', href: '#projects' },
      { label: 'Education', href: '#education' },
    ],
  },
  navCta: {
    label: 'Contact Me',
    href: '#contact',
  },
  navStatus: {
    label: 'Electrical Engineering Student',
    detail: 'Exploring Engineering & Innovation',
  },
  name: {
    first: PROFILE.firstName,
    last: PROFILE.lastName,
  },
  intro: {
    roles: ['Electrical Engineering Student', 'Embedded & Software'],
    headline: ['Exploring', 'Engineering &', 'Innovation.'],
    description:
      'Exploring Engineering, Programming and Innovation. Building grounded hardware prototypes and software systems from first principles.',
  },
  portrait: {
    src: PROFILE.portrait,
    alt: 'SK Tamim — Electrical Engineering Student',
    width: 320,
    height: 577,
  },
  books: ELIAS_PROJECT_BOOKS,
  bookCard: {
    href: '#projects',
    open: 'Inspect Project',
    close: 'Close and advance to next project',
    folio: 'Engineering Dossier',
  },
  letter: DEAR_FUTURE_LETTER,
  socialLinks: [
    { label: 'GitHub', href: PROFILE.github },
    { label: 'LinkedIn', href: PROFILE.linkedin },
    { label: 'Email', href: `mailto:${PROFILE.email}` },
  ],
  motion: {
    cursor: {
      dot: 10,
      ring: 44,
      disc: 72,
      readLabel: 'Inspect',
    },
  },
}

export const TECHNICAL_SKILLS: TechnicalSkill[] = [
  {
    name: 'C',
    category: 'Programming',
    stage: 'completed',
    stageLabel: 'Core Foundation',
    summary: 'Procedural programming, pointers, control structures, and microcontroller-friendly logic.',
  },
  {
    name: 'HTML',
    category: 'Web',
    stage: 'completed',
    stageLabel: 'Core Foundation',
    summary: 'Semantic document architecture, accessible landmarks, forms, and responsive structure.',
  },
  {
    name: 'CSS',
    category: 'Web',
    stage: 'completed',
    stageLabel: 'Core Foundation',
    summary: 'Modern layout systems (Grid & Flexbox), responsive design, typography, and custom styling.',
  },
  {
    name: 'Arduino',
    category: 'Hardware & Core',
    stage: 'completed',
    stageLabel: 'Core Foundation',
    summary: 'Digital/analog I/O, ultrasonic and environmental sensors, motor drivers, and serial debugging.',
  },
  {
    name: 'Basic Electronics',
    category: 'Hardware & Core',
    stage: 'completed',
    stageLabel: 'Core Foundation',
    summary: 'Passive components, diodes, transistors, breadboard circuit assembly, and multimeter diagnostics.',
  },
  {
    name: 'Electrical Engineering',
    category: 'Hardware & Core',
    stage: 'completed',
    stageLabel: 'Core Foundation',
    summary: 'Circuit theorems, AC/DC network analysis, power concepts, and foundational machines coursework.',
  },
  {
    name: 'Python',
    category: 'Programming',
    stage: 'learning',
    stageLabel: 'Currently Learning',
    summary: 'Expanding fluency in Python scripting, problem solving, data processing, and AI exploration.',
  },
  {
    name: 'JavaScript',
    category: 'Web',
    stage: 'learning',
    stageLabel: 'Currently Learning',
    summary: 'Deepening interactive DOM/React logic, TypeScript patterns, and modern frontend engineering.',
  },
]

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Electrical Engineering',
    institution: 'Institute of Engineering & Management (IEM), Kolkata',
    location: 'Kolkata, West Bengal, India',
    status: 'Undergraduate Student',
    focusAreas: [
      'Circuit Theory & Network Analysis',
      'Analog & Digital Electronics',
      'Embedded Systems & Microcontrollers',
      'Electrical Machines & Power Fundamentals',
      'Engineering Mathematics & Programming',
    ],
  },
]

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'embedded-prototyping',
    index: '01',
    title: 'Embedded Systems & Arduino Prototyping',
    context: 'Hands-on Hardware Lab & Self-Directed Builds',
    type: 'Hardware',
    description:
      'Designed and tested functional breadboard prototypes integrating ultrasonic sensors, motor driver ICs, and Arduino microcontrollers to translate theoretical circuit concepts into physical systems.',
    highlights: [
      'Smart Water Level Monitoring System prototype',
      'Arduino-controlled robotics locomotion experiments',
      'Circuit debugging, wiring discipline, and signal calibration',
    ],
  },
  {
    id: 'software-foundation',
    index: '02',
    title: 'Programming & Web Engineering Practice',
    context: 'Academic Coursework & Personal Projects',
    type: 'Software',
    description:
      'Practicing structured programming in C and Python alongside modern web interfaces in HTML, CSS, JavaScript, and React to bridge hardware understanding with software usability.',
    highlights: [
      'Algorithmic and procedural programming in C & Python',
      'Responsive UI construction using semantic HTML, CSS & Tailwind',
      'Concept formulation for the Skin Shield digital application',
    ],
  },
  {
    id: 'technical-bootcamps',
    index: '03',
    title: 'Continuous Technical Learning & Exploration',
    context: 'AWS AI Bootcamp Participant & Core Engineering Prep',
    type: 'Learning',
    description:
      'Actively engaging with cloud AI fundamentals, modern developer tooling, and rigorous electrical engineering fundamentals to prepare for real-world engineering challenges.',
    highlights: [
      'Participated in AWS AI Bootcamp exploring AI & cloud concepts',
      'Dedicated study toward core Electrical Engineering principles',
      'Version control workflow exploration with Git and GitHub',
    ],
  },
]
