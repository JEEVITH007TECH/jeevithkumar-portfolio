import heroMechatronicsImg from '../assets/images/hero-workspace.jpg';

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  capabilities: string[];
}

export interface SkillItem {
  name: string;
  label: string;
  percent: number;
}

export interface IndustrialSkillItem {
  name: string;
  context: string;
}

export interface HighlightItem {
  id: string;
  tag: string;
  year: string;
  organization: string;
  description: string;
}

export const PROFILE = {
  brand: 'Jeevithkumar',
  fullName: 'Jeevithkumar Sundarraj',
  location: 'Coimbatore & Salem, Tamil Nadu, India',
  shortLocation: 'Coimbatore / Salem, Tamil Nadu, India',
  email: 'jeevithk007@gmail.com',
  roles: [
    'Software & Web Developer',
    'C++ & Python Programmer',
    'Technical Content Writer',
  ],
  heroBio:
    'B.E. Mechatronics Engineering student at SKCET building C++ and Python software, responsive websites, and technical documentation—backed by on-site plant training at SAIL and software internships.',
  aboutHeadline:
    'Mechatronics Engineering student building software, web interfaces, and technical documentation.',
  aboutBio:
    'I am pursuing a B.E. in Mechatronics Engineering at Sri Krishna College of Engineering and Technology in Coimbatore, working across mechanical systems, electronics, Python, C++, and front-end web development. I completed my schooling and Class 12 Computer Science at The Gugai Higher Secondary School in Salem.',
  links: {
    linkedin: 'https://www.linkedin.com/in/jeevithkumar-sundarraj-28ba48327/',
    linkedinExperience:
      'https://www.linkedin.com/in/jeevithkumar-sundarraj-28ba48327/details/experience/',
    linkedinProjects:
      'https://www.linkedin.com/in/jeevithkumar-sundarraj-28ba48327/details/projects/',
    linkedinCertifications:
      'https://www.linkedin.com/in/jeevithkumar-sundarraj-28ba48327/details/certifications/',
    github: 'https://github.com/JEEVITH007TECH',
    previousPortfolio: 'https://jeevithkumar-portfolio-jd2007.netlify.app/',
  },
  heroImage: heroMechatronicsImg,
};

export const EDUCATION: EducationItem[] = [
  {
    id: 'skcet',
    period: 'Aug 2024 – Expected 2028',
    degree: 'B.E. Mechatronics Engineering',
    institution: 'Sri Krishna College of Engineering and Technology, Coimbatore',
    description:
      'Coursework spanning mechanical design, electronics, and embedded computing alongside hands-on Python, C++, HTML, CSS, and JavaScript.',
  },
  {
    id: 'gugai-hsc',
    period: 'May 2022 – Mar 2024',
    degree: 'SSLC to HSC (Class 12 Computer Science)',
    institution: 'The Gugai Higher Secondary School, Salem',
    description:
      'Focused on Mathematics, analytical problem-solving, and Computer Science programming labs.',
  },
  {
    id: 'gugai-middle',
    period: 'May 2017 – Mar 2021',
    degree: '6th Standard to 9th Standard',
    institution: 'The Gugai Higher Secondary School, Salem',
    description:
      'Core coursework across Mathematics, Science, Languages, Social Science, and Computer Science.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-dev',
    index: '01',
    title: 'Front-end & Web Development',
    description:
      'Building responsive, accessible websites for student teams, personal portfolios, and organizations with HTML5, CSS3, and JavaScript.',
    capabilities: ['HTML5 & CSS3', 'JavaScript', 'Responsive Design'],
  },
  {
    id: 'software-dev',
    index: '02',
    title: 'Software & C++ / Python Development',
    description:
      'Writing, debugging, and refactoring modular applications using Object-Oriented Programming in C++ and Python with Git version control.',
    capabilities: ['C++ (OOP)', 'Python', 'Git & GitHub'],
  },
  {
    id: 'technical-writing',
    index: '03',
    title: 'Technical & Web Content Writing',
    description:
      'Drafting technical documentation, SEO-focused blog articles, and structured web copy backed by keyword research and editorial schedules.',
    capabilities: ['Technical Writing', 'Web Content Writing', 'SEO Optimization'],
  },
];

export const INDUSTRIAL_SKILLS: IndustrialSkillItem[] = [
  { name: 'Steel', context: 'SAIL · Salem' },
  { name: 'Steel Making', context: 'Industrial Process' },
  { name: 'Sheet Metal', context: 'Plant Fabrication' },
  { name: 'Steel Plant', context: 'On-site Operations' },
  { name: 'Mechanics', context: 'Mechatronics Core' },
  { name: 'Electronics', context: 'Mechatronics Core' },
];

export const CODING_SKILLS: SkillItem[] = [
  { name: 'HTML', label: '80%', percent: 80 },
  { name: 'Python', label: '80%', percent: 80 },
  { name: 'C++', label: '75%', percent: 75 },
  { name: 'CSS', label: '70%', percent: 70 },
  { name: 'JavaScript', label: 'Core', percent: 65 },
];

export const PROFESSIONAL_SKILLS: SkillItem[] = [
  { name: 'Web Content Writing', label: '90%', percent: 90 },
  { name: 'Technical Writing', label: '85%', percent: 85 },
  { name: 'Software Development', label: '70%', percent: 70 },
  { name: 'Front-end Development', label: '70%', percent: 70 },
];

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'hl-sail',
    tag: 'On-site Internship',
    year: '2026–Present',
    organization: 'Steel Authority of India Limited',
    description:
      'On-site Intern in Salem working with Steel Making, Sheet Metal, Steel Plant, Mechanics, and Electronics.',
  },
  {
    id: 'hl-codtech',
    tag: 'Internship',
    year: '2025',
    organization: 'CODTECH IT SOLUTIONS',
    description:
      'C++ Developer Intern (Hyderabad) — designed, debugged, and optimized OOP modules with version control.',
  },
  {
    id: 'hl-kshitiksha',
    tag: 'Internship',
    year: '2025',
    organization: 'Kshitiksha Foundation',
    description:
      'Content Writing & Marketing Intern (Noida) — managed SEO keywords, blog content, and editorial schedules.',
  },
  {
    id: 'hl-pinnacle',
    tag: 'Internship',
    year: '2025',
    organization: 'Pinnacle Labs',
    description:
      'C++ Developer Intern (Kolkata) — shipped modular OOP C++ features on schedule via GitHub.',
  },
  {
    id: 'hl-skcet',
    tag: 'B.E. Degree',
    year: '2024–28',
    organization: 'SKCET, Coimbatore',
    description:
      'B.E. Mechatronics Engineering at Sri Krishna College of Engineering and Technology, Tamil Nadu.',
  },
];
