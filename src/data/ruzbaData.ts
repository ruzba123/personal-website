export interface ExplorationItem {
  id: string;
  index: string;
  title: string;
  category: string;
  term: string;
  summary: string;
  details: string[];
  stack: string;
}

export interface CourseItem {
  code: string;
  title: string;
  term: string;
  focus: string;
}

export const STUDENT_PROFILE = {
  name: 'Ruzba',
  fullName: 'Ruzba',
  role: 'Year 9 Student · Avenues College, Adelaide SA',
  headline: "Hi, I'm Ruzba.",
  intro:
    'I am a Year 9 student at Avenues College in Adelaide, South Australia, with a love for minimal visual design, creative coding, and building calm, thoughtful things for the web.',
  email: '123ruzbausraa@gmail.com',
  githubUrl: 'https://github.com/ruzba123',
  githubLabel: 'github.com/ruzba123',
  linkedinStatus: 'Unavailable',
  location: 'Adelaide, South Australia',
  availability: 'Available 12 Dec – 26 January',
  portraitSrc: '/src/assets/images/graphic_flower_hero_1797331114856.jpg',
  deskSrc: '/src/assets/images/student_minimal_desk_1797330859246.jpg',
};

export const HERO_METRICS = [
  {
    index: '01',
    label: 'School',
    value: 'Avenues College, Adelaide',
  },
  {
    index: '02',
    label: 'Year Level',
    value: 'Year 9 · South Australia',
  },
  {
    index: '03',
    label: 'Primary Focus',
    value: 'Design & Creative Coding',
  },
  {
    index: '04',
    label: 'Availability',
    value: '12 Dec – 26 January',
  },
];

export const COURSEWORK: CourseItem[] = [
  {
    code: 'DIG 9',
    title: 'Digital Technologies',
    term: 'Year 9',
    focus: 'Building clean web pages, interactive logic, and user-friendly layouts',
  },
  {
    code: 'ART 9',
    title: 'Visual Arts & Design',
    term: 'Year 9',
    focus: 'Color palettes, composition, illustration, and minimal typography',
  },
  {
    code: 'MAT 9',
    title: 'Mathematics',
    term: 'Year 9',
    focus: 'Problem solving, geometry, proportions, and logical reasoning',
  },
  {
    code: 'ENG 9',
    title: 'English & Media',
    term: 'Year 9',
    focus: 'Clear writing, storytelling, and visual communication',
  },
];

export const OVERVIEW_PILLARS = [
  {
    label: 'Web & Code',
    items: 'HTML · CSS · JavaScript · TypeScript · React',
  },
  {
    label: 'Design & Art',
    items: 'Digital Illustration · Pastel Color Studies · Layout & Typography',
  },
  {
    label: 'Interests',
    items: 'Botanical Art · Minimalism · Reading · Campus Photography',
  },
];

export const OUTSIDE_CLASS = [
  {
    title: 'Summer Break Availability',
    period: '12 Dec – 26 January',
    description:
      'Available across the South Australian summer break for creative collaborations, student projects, and learning opportunities.',
  },
  {
    title: 'School Creative & Tech Club',
    period: '2025 — Present',
    description:
      'Working alongside classmates at Avenues College on digital posters, coding mini-projects, and design feedback.',
  },
  {
    title: 'Sketchbook & Floral Illustration',
    period: 'Ongoing',
    description:
      'Drawing minimalist botanical graphics, soft pastel palettes, and clean stationery designs.',
  },
];

export const EXPLORATIONS: ExplorationItem[] = [
  {
    id: 'syllabus-planner',
    index: '01',
    title: 'Quiet Study Planner',
    category: 'Study Tool',
    term: 'Term 4',
    summary:
      'A distraction-free weekly homework and assignment tracker built to replace messy paper lists.',
    details: [
      'Designed around a clean single-column layout so daily tasks feel calm and manageable.',
      'Uses local browser storage so classmates can organize subject due dates offline.',
      'Shared with fellow Year 9 students to help plan end-of-term projects.',
    ],
    stack: 'React · TypeScript · Tailwind CSS',
  },
  {
    id: 'type-scale-lab',
    index: '02',
    title: 'Pastel Color & Type Lab',
    category: 'Design Study',
    term: 'Year 9',
    summary:
      'An interactive palette and typography study exploring soft pastel tones with readable contrast.',
    details: [
      'Created while experimenting with blush pink surfaces and crisp dark ink combinations.',
      'Compares heading sizes, spacing, and accessible text contrast side by side.',
      'Keeps decorative clutter out of the way so letterforms stay easy to read.',
    ],
    stack: 'TypeScript · CSS Variables · Accessibility',
  },
  {
    id: 'campus-archive',
    index: '03',
    title: 'Class Notes Archive',
    category: 'Student Journal',
    term: '2026',
    summary:
      'A curated index of study notes, sketches, and book reflections from my Year 9 classes.',
    details: [
      'Organizes notes by school subject rather than a long chronological feed.',
      'Includes quick keyword filtering and tidy print formatting for revision.',
      'Maintained as a personal digital notebook throughout the school year.',
    ],
    stack: 'Markdown · Vite · Semantic HTML',
  },
];
