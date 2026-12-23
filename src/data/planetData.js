import { portfolioProjects } from './projects';
import {
  CERTIFICATIONS_LIST,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  ORGANIZATION_LIST,
} from './experience';

export const PLANET_RADIUS = 2.6;

export const PROFILE = {
  fullName: 'Muhammad Nur Ihksan Balany',
  name: 'Ihksan Balany',
  shortName: 'IHKSAN BALANY',
  role: 'Backend & Full-Stack Developer',
  location: 'Malang, East Java',
  avatar: '/ihksan.jpg',
  status: 'Open to Work',
  gpa: '3.74 / 4.00',
  university: 'Institut Teknologi Nasional Malang',
  tagline:
    'Informatics Engineering graduate (GPA 3.74) experienced in Backend, Full-Stack Development, RESTful APIs, and Cloud Deployment.',
  bio: 'Fresh graduate in Informatics Engineering from Institut Teknologi Nasional Malang with a strong interest in Software Engineering and Information Technology. Experienced in Backend and Full-Stack Development, RESTful API development, and cloud-based application deployment with JavaScript, PHP, Go, Laravel, Express.js, Next.js, MySQL, MongoDB, Supabase, and Google Cloud Platform.',
  github: 'https://github.com/ihksanblny',
  linkedin: 'https://www.linkedin.com/in/ihksanblny',
  email: 'ihksanbalany@gmail.com',
};

export const SKILL_LIST = [
  { name: 'JavaScript', tier: 'Intermediate', level: 82, group: 'Languages', matchTags: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Express.js', 'SvelteKit'] },
  { name: 'Python', tier: 'Intermediate', level: 80, group: 'Languages', matchTags: ['Python', 'FastAPI'] },
  { name: 'React', tier: 'Intermediate', level: 80, group: 'Frameworks', matchTags: ['React', 'Vite', 'Next.js'] },
  { name: 'Laravel', tier: 'Intermediate', level: 82, group: 'Frameworks', matchTags: ['Laravel', 'PHP'] },
  { name: 'Go', tier: 'Basic', level: 65, group: 'Languages', matchTags: ['Go'] },
  { name: 'PHP', tier: 'Basic', level: 68, group: 'Languages', matchTags: ['PHP', 'Laravel'] },
  { name: 'Next.js', tier: 'Basic', level: 68, group: 'Frameworks', matchTags: ['Next.js', 'Radix UI'] },
  { name: 'Express.js / Node.js', tier: 'Intermediate', level: 76, group: 'Frameworks', matchTags: ['Node.js', 'Express.js', 'MongoDB'] },
  { name: 'Spring Boot & Java', tier: 'Basic', level: 55, group: 'Frameworks', matchTags: ['Java', 'Spring Boot'] },
  { name: 'C# / C++', tier: 'Basic', level: 55, group: 'Languages', matchTags: ['C#', 'C++'] },
  { name: 'GCP & Docker', tier: 'Cloud & Infra', level: 74, group: 'Cloud & Security', matchTags: ['Docker Compose', 'Ubuntu Server', 'GitHub Actions'] },
  { name: 'Supabase / MySQL / MongoDB', tier: 'Databases', level: 78, group: 'Cloud & Security', matchTags: ['Supabase', 'MongoDB', 'SQLite'] },
  { name: 'Figma & Canva', tier: 'Design & Tools', level: 68, group: 'Software', matchTags: ['Tailwind CSS', 'Framer Motion'] },
];

export const LANGUAGES_SPOKEN = [
  { name: 'Indonesia', level: 'Native' },
  { name: 'English', level: 'Professional Proficiency' },
];

export const ALL_PROJECTS = portfolioProjects;
export const ALL_EXPERIENCE = EXPERIENCE_LIST;
export const ALL_EDUCATION = EDUCATION_LIST;
export const ALL_ORGANIZATIONS = ORGANIZATION_LIST;
export const ALL_CERTIFICATIONS = CERTIFICATIONS_LIST;

export const ENV_SWITCHES = [
  { id: 'dayMode', label: 'Daylight' },
  { id: 'atmosphere', label: 'Atmosphere' },
  { id: 'orbitRings', label: 'Orbit rings' },
  { id: 'autoSpin', label: 'Auto-spin' },
  { id: 'bloom', label: 'Bloom glow' },
];

export function latLonToVec3(latDeg, lonDeg, radius = PLANET_RADIUS) {
  const phi = ((90 - latDeg) * Math.PI) / 180;
  const theta = ((lonDeg + 180) * Math.PI) / 180;
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return [x, y, z];
}

export const BIOMES = [
  {
    id: 'origin',
    label: 'Origin',
    heading: 'Ihksan Balany',
    subtitle: 'ORIGIN BASE · MALANG, EAST JAVA',
    paragraph: 'Informatics Engineering graduate (GPA 3.74) specializing in Backend, Full-Stack & Cloud.',
    lat: 12,
    lon: 0,
    altitude: 0,
    cameraDist: 5.1,
    accent: '#E6B94C',
    landmark: 'observatory',
  },
  {
    id: 'experience',
    label: 'Experience',
    heading: 'Work & Experience',
    subtitle: 'EXPERIENCE RIDGE · 4 ROLES',
    paragraph: 'PT IAS Support Indonesia, Google Arcade Facilitator, PT Reno Abirama Sakti & Bangkit Academy.',
    lat: 22,
    lon: 62,
    altitude: 0,
    cameraDist: 4.9,
    accent: '#E6B94C',
    landmark: 'pillars',
  },
  {
    id: 'projects',
    label: 'Projects',
    heading: 'Selected Projects',
    subtitle: 'PROJECT CITADEL · 4 FLAGSHIP BUILDS',
    paragraph: 'FinSmart, RadarFormasi (21,400+ CPNS records), Shoe E-Commerce & Enterprise IT Payment Tracker.',
    lat: -10,
    lon: 128,
    altitude: 0,
    cameraDist: 5.0,
    accent: '#5EEAD4',
    landmark: 'citadel',
  },
  {
    id: 'certs',
    label: 'Certs & Org',
    heading: 'Certs & Leadership',
    subtitle: 'ORBITAL STATION · 6 CERTIFICATIONS',
    paragraph: 'Google Cloud Skill Boost, Digitalent Cybersecurity, Dicoding GCP & ITN Lab Coordinator.',
    lat: 34,
    lon: -160,
    altitude: 0.72,
    cameraDist: 5.5,
    accent: '#5EEAD4',
    landmark: 'satellite',
  },
  {
    id: 'skills',
    label: 'Tech Stack',
    heading: 'Tech Forge',
    subtitle: 'SKILLS & LANGUAGES · INTERACTIVE',
    paragraph: 'JavaScript, Python, Go, PHP, React, Laravel, Next.js, Express.js, Docker & Google Cloud.',
    lat: -24,
    lon: -92,
    altitude: 0,
    cameraDist: 5.0,
    accent: '#E6B94C',
    landmark: 'forge',
  },
  {
    id: 'contact',
    label: 'Contact',
    heading: 'Signal Tower',
    subtitle: 'TRANSMISSION HUB · MALANG, ID',
    paragraph: 'Ready to contribute to software engineering, backend, and cloud-driven teams.',
    lat: 8,
    lon: -38,
    altitude: 0,
    cameraDist: 4.9,
    accent: '#5EEAD4',
    landmark: 'tower',
  },
];
