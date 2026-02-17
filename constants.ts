
import { Project, Experience, SocialLink, Service, Testimonial } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Aether Protocol',
    category: 'Decentralized Design',
    description: 'A revolutionary interface for cross-chain identity management and liquidity pools.',
    image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=1200&h=800&auto=format&fit=crop',
    link: '#',
    year: '2024'
  },
  {
    id: '2',
    title: 'Nebula OS',
    category: 'Interface System',
    description: 'Reimagining the desktop experience with spatial computing principles and neural feedback.',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&h=800&auto=format&fit=crop',
    link: '#',
    year: '2023'
  },
  {
    id: '3',
    title: 'Kinetic Studio',
    category: 'Creative Tool',
    description: 'A browser-based motion engine that translates physical gestures into complex vector animations.',
    image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=1200&h=800&auto=format&fit=crop',
    link: '#',
    year: '2023'
  },
  {
    id: '4',
    title: 'Pulse Analytics',
    category: 'Data Visualization',
    description: 'Real-time global health monitoring dashboard designed for high-stakes decision making.',
    image: 'https://images.unsplash.com/photo-1551288049-bbbda536639a?q=80&w=1200&h=800&auto=format&fit=crop',
    link: '#',
    year: '2022'
  }
];

export const EXPERIENCE: Experience[] = [
  {
    role: 'Design Principal',
    company: 'Quantum Systems',
    period: '2023 — Present',
    description: 'Architecting the future of human-machine interaction through generative design and XR.'
  },
  {
    role: 'Senior Product Designer',
    company: 'Flux Creative',
    period: '2021 — 2023',
    description: 'Led a team of 5 designers to ship industry-leading fintech and health-tech solutions.'
  },
  {
    role: 'Interaction Designer',
    company: 'Monolith Labs',
    period: '2019 — 2021',
    description: 'Developed the foundational UI library and motion guidelines for the Monolith platform.'
  }
];

export const SERVICES: Service[] = [
  {
    title: 'Brand Identity',
    description: 'Building meaningful connections through purposeful and visually striking brand languages.',
    icon: 'Sparkles'
  },
  {
    title: 'Web Experience',
    description: 'Crafting high-performance digital environments that prioritize speed, usability, and delight.',
    icon: 'Globe'
  },
  {
    title: 'Product Design',
    description: 'End-to-end design thinking to solve complex problems and deliver intuitive user journeys.',
    icon: 'Terminal'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Sarah Chen',
    role: 'CEO @ Aether',
    content: "Dave possesses a rare ability to blend extreme technical precision with artistic soul. The results are always breathtaking.",
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    name: 'Marcus Thorne',
    role: 'Founder @ Flux',
    content: "Working with Dave was the single best decision we made for our product's launch. His vision is unparalleled.",
    avatar: 'https://i.pravatar.cc/150?u=marcus'
  }
];

export const SOCIALS: SocialLink[] = [
  { label: 'LinkedIn', url: '#', icon: 'linkedin' },
  { label: 'X (Twitter)', url: '#', icon: 'twitter' },
  { label: 'GitHub', url: '#', icon: 'github' },
  { label: 'Dribbble', url: '#', icon: 'dribbble' }
];

export const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' }
];
