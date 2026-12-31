import aebSystemImg from '../assets/aeb-system.jpg'
import carRentalImg from '../assets/car-rental.jpg'
import homeServicesImg from '../assets/home-services.jpg'
import vehicleIdsImg from '../assets/vehicle-ids.jpg'

export const PERSONAL_INFO = {
  fullName: 'Garigapati Sai Naga Sathvik',
  firstName: 'Sathvik',
  role: 'Software Developer | AI & Cloud Enthusiast',
  college: 'KL University, Guntur',
  degree: 'B.Tech in Computer Science and Engineering',
  cgpa: '8.99',
  graduation: 'May 2027',
  period: '2023 – Present',
  location: 'Guntur, Andhra Pradesh, India',
  email: 'garigapatisathvik@gmail.com',
  phone: '+91-7416833985',
  githubUsername: 'Sathvik31060',
  githubUrl: 'https://github.com/Sathvik31060',
  // Placeholder LinkedIn URL — replace with your live LinkedIn profile URL
  linkedinUrl:  "https://www.linkedin.com/in/sathvik-garigapati-a99b30295/",
  linkedinIsPlaceholder: true,
  resumePath: '/resume.pdf',
  heroIntro:
    'Computer Science undergraduate at KL University crafting scalable full-stack web applications and real-time embedded systems—driven by strong fundamentals, cloud architecture, and applied AI.',
  aboutParagraphs: [
    'I am Garigapati Sai Naga Sathvik, a B.Tech Computer Science and Engineering undergraduate at KL University, Guntur (CGPA: 8.99, graduating May 2027). My foundation spans data structures, algorithms, analytical reasoning, and core computer science principles.',
    'Across hands-on software and hardware projects, I build full-stack web platforms using React.js, Spring Boot, MySQL, and REST APIs alongside real-time embedded systems focused on safety and security. I am equally passionate about cloud engineering, DevOps tooling, machine learning, computer vision, and generative AI—applying engineering discipline to solve practical real-world challenges.',
  ],
} as const

export interface NavItem {
  id: string
  label: string
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

export interface HighlightMetric {
  value: string
  label: string
  detail: string
}

export const QUICK_METRICS: HighlightMetric[] = [
  {
    value: '8.99',
    label: 'B.Tech CGPA',
    detail: 'KL University · CSE',
  },
  {
    value: '100+',
    label: 'Coding Problems',
    detail: 'Solved across platforms',
  },
  {
    value: '4+',
    label: 'Projects Built',
    detail: 'Web & Embedded Systems',
  },
  {
    value: 'AWS',
    label: 'Cloud Certified',
    detail: 'Cloud Practitioner',
  },
]

export type SkillAccent = 'sky' | 'indigo' | 'violet' | 'cyan'

export interface SkillCategory {
  id: string
  title: string
  subtitle: string
  accent: SkillAccent
  iconName:
    | 'code'
    | 'layout'
    | 'server'
    | 'database'
    | 'cloud'
    | 'sparkles'
    | 'cpu'
  skills: string[]
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages & problem solving',
    accent: 'sky',
    iconName: 'code',
    skills: ['Java', 'Python', 'C', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive modern interfaces',
    accent: 'cyan',
    iconName: 'layout',
    skills: ['React.js', 'HTML', 'CSS'],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Scalable API & service logic',
    accent: 'indigo',
    iconName: 'server',
    skills: ['Spring Boot', 'REST APIs'],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational & document stores',
    accent: 'violet',
    iconName: 'database',
    skills: ['MySQL', 'MongoDB'],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    subtitle: 'Delivery, containers & tooling',
    accent: 'sky',
    iconName: 'cloud',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Git'],
  },
  {
    id: 'ai',
    title: 'AI & Data',
    subtitle: 'Intelligent & visual systems',
    accent: 'violet',
    iconName: 'sparkles',
    skills: ['Machine Learning', 'Computer Vision', 'Generative AI'],
  },
  {
    id: 'core-cs',
    title: 'Core CS',
    subtitle: 'Computer science fundamentals',
    accent: 'indigo',
    iconName: 'cpu',
    skills: ['DSA', 'OOP', 'DBMS', 'OS', 'Computer Networks'],
  },
]

export const SOFT_SKILLS: string[] = [
  'Problem Solving',
  'Analytical Thinking',
  'Communication Skills',
  'Presentation Skills',
  'Teamwork',
  'Leadership',
]

export type ProjectCategory = 'All' | 'Full-Stack Web' | 'Embedded Systems'

export interface ProjectItem {
  id: string
  index: string
  title: string
  category: Exclude<ProjectCategory, 'All'>
  tagline: string
  description: string
  highlights: string[]
  tech: string[]
  image: string
  imageAlt: string
  githubUrl: string | null
  githubLabel: string
  isGithubPlaceholder: boolean
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'car-rental-management-system',
    index: '01',
    title: 'Car Rental Management System',
    category: 'Full-Stack Web',
    tagline: 'End-to-end vehicle fleet, customer, and booking platform',
    description:
      'Developed a full-stack vehicle rental platform integrating frontend booking workflows with RESTful backend services and relational data management.',
    highlights: [
      'Developed a full-stack vehicle rental platform using React.js, Spring Boot, MySQL, and REST APIs.',
      'Managed user, vehicle, and booking operations through an integrated system.',
    ],
    tech: ['React.js', 'Spring Boot', 'MySQL', 'REST APIs'],
    image: carRentalImg,
    imageAlt: 'Sleek dark electric vehicle in a minimalist concrete garage lit with blue and violet accents',
    githubUrl: 'https://github.com/Sathvik31060/CICD-CAR-RENTAL-FULLSTACK-',
    githubLabel: 'View on GitHub',
    isGithubPlaceholder: false,
  },
  {
    id: 'home-services-booking-app',
    index: '02',
    title: 'Home Services Booking Application',
    category: 'Full-Stack Web',
    tagline: 'Service discovery and booking portal for customers & providers',
    description:
      'Built a web application connecting customers with service providers through streamlined service discovery and booking workflows.',
    highlights: [
      'Built a web application for service discovery and booking.',
      'Provided an intuitive interface for customers and service providers.',
    ],
    tech: ['Web Application', 'Service Discovery', 'Booking Workflow', 'UI/UX'],
    image: homeServicesImg,
    imageAlt: 'Modern dark luxury smart home interior at twilight with soft blue and indigo ambient lighting',
    githubUrl: 'https://github.com/harsha1826/home-services-booking-app',
    githubLabel: 'View on GitHub',
    isGithubPlaceholder: false,
  },
  {
    id: 'autonomous-emergency-braking-system',
    index: '03',
    title: 'Autonomous Emergency Braking System',
    category: 'Embedded Systems',
    tagline: 'Real-time obstacle detection and collision avoidance',
    description:
      'Developed a real-time embedded safety system designed to detect forward obstacles and engage automatic braking mechanisms to improve vehicle safety.',
    highlights: [
      'Developed a real-time obstacle detection and automatic braking system.',
      'Improved vehicle safety through collision avoidance mechanisms.',
    ],
    tech: ['Embedded Systems', 'Real-Time Detection', 'Collision Avoidance', 'Hardware Control'],
    image: aebSystemImg,
    imageAlt: 'Vehicle on a dark highway projecting blue and violet radar scanning waves toward an obstacle',
    // Placeholder: replace with the actual repository URL when published
    githubUrl: null,
    githubLabel: 'GitHub Link (Placeholder)',
    isGithubPlaceholder: true,
  },
  {
    id: 'vehicle-intrusion-detection-system',
    index: '04',
    title: 'Vehicle Intrusion Detection System',
    category: 'Embedded Systems',
    tagline: 'Hardware security monitoring and unauthorized-access alerts',
    description:
      'Designed an embedded vehicle security solution that continuously monitors for unauthorized access attempts and generates real-time alerts.',
    highlights: [
      'Designed an embedded security system to detect unauthorized vehicle access.',
      'Implemented real-time monitoring and alert generation.',
    ],
    tech: ['Embedded Security', 'Real-Time Monitoring', 'Alert Generation', 'Hardware'],
    image: vehicleIdsImg,
    imageAlt: 'Macro photograph of a dark automotive embedded microchip with glowing electric blue and violet signal rings',
    // Placeholder: replace with the actual repository URL when published
    githubUrl: null,
    githubLabel: 'GitHub Link (Placeholder)',
    isGithubPlaceholder: true,
  },
]

export interface EducationItem {
  id: string
  institution: string
  degree: string
  location: string
  period: string
  scoreLabel: string
  scoreValue: string
  status?: string
  summary: string
}

export const EDUCATION: EducationItem[] = [
  {
    id: 'klu',
    institution: 'KL University',
    degree: 'B.Tech – Computer Science and Engineering',
    location: 'Guntur, Andhra Pradesh',
    period: '2023 – Present (Graduating May 2027)',
    scoreLabel: 'CGPA',
    scoreValue: '8.99 / 10',
    status: 'Currently Pursuing',
    summary:
      'Focusing on software development, data structures & algorithms, databases, operating systems, computer networks, cloud computing, and AI.',
  },
  {
    id: 'bhashyam',
    institution: 'Bhashyam Junior College',
    degree: 'Intermediate Education',
    location: 'Guntur, Andhra Pradesh',
    period: '2021 – 2023',
    scoreLabel: 'CGPA',
    scoreValue: '8.76 / 10',
    summary:
      'Strengthened analytical, quantitative, and mathematical foundations preparing for computer science engineering.',
  },
  {
    id: 'zphs',
    institution: 'ZPHS, Venkatapuram',
    degree: 'Secondary School Education',
    location: 'Venkatapuram, Andhra Pradesh',
    period: '2021',
    scoreLabel: 'CGPA',
    scoreValue: '10 / 10',
    summary:
      'Completed secondary education with a perfect 10 CGPA.',
  },
]

export interface AchievementItem {
  id: string
  stat: string
  title: string
  description: string
  iconName: 'terminal' | 'layers' | 'wrench'
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'coding-problems',
    stat: '100+',
    title: 'Coding Problems Solved',
    description:
      'Solved 100+ coding problems on coding platforms, continuously sharpening algorithmic thinking and implementation fluency.',
    iconName: 'terminal',
  },
  {
    id: 'projects-built',
    stat: '4+',
    title: 'Software & Embedded Projects',
    description:
      'Built 4+ web development and embedded systems projects spanning full-stack applications and real-time hardware systems.',
    iconName: 'layers',
  },
  {
    id: 'software-hardware',
    stat: 'SW + HW',
    title: 'Hands-On Engineering Experience',
    description:
      'Gained practical hands-on experience across both software engineering and hardware-level embedded development.',
    iconName: 'wrench',
  },
]

export interface CertificationItem {
  id: string
  title: string
  issuer: string
  type: 'Certification' | 'Virtual Internship'
  detail: string
  badgeCode: string
  accent: 'sky' | 'violet' | 'indigo'
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'aws-ccp',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    type: 'Certification',
    detail: 'Foundational cloud architecture, core AWS services, security, and cloud operations knowledge.',
    badgeCode: 'CLOUD',
    accent: 'sky',
  },
  {
    id: 'ethical-hacking',
    title: 'Ethical Hacking Virtual Internship',
    issuer: 'Eduskills',
    type: 'Virtual Internship',
    detail: 'Virtual internship experience exploring cybersecurity fundamentals and ethical hacking methodologies.',
    badgeCode: 'SEC',
    accent: 'violet',
  },
  {
    id: 'automation-anywhere',
    title: 'Automation Anywhere RPA Professional',
    issuer: 'Automation Anywhere (Automation 360)',
    type: 'Certification',
    detail: 'Certified proficiency in robotic process automation workflows using the Automation 360 platform.',
    badgeCode: 'RPA',
    accent: 'indigo',
  },
]
