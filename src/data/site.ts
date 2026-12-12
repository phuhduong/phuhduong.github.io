export const site = {
  name: 'Phu Duong',
  email: 'phu.duong@princeton.edu',
  github: 'https://github.com/phuhduong',
  location: 'NJ',
  timeZone: 'America/New_York',
  description:
    'Phu Duong is a Princeton computer science student interested in distributed systems, ML infrastructure, and low-latency software.',
} as const;

export const nav = [
  { label: 'about', href: '/' },
  { label: 'projects', href: '/projects/' },
  { label: 'contact', href: '/contact/' },
] as const;

export const about = [
  'Hi! I am an undergraduate at Princeton studying computer science, with a minor in statistics and machine learning. I am broadly interested in distributed systems, scalable training and inference infrastructure, and low-latency software.',
  'In summer 2026, I interned at Amazon, building distributed infrastructure and telemetry pipelines to orchestrate workloads across physical Echo devices.',
  'Previously, I was a Software Engineer Intern at NashTech, where I worked with The Open University. Before that, I studied quantitative trading and software engineering at Jane Street.',
  'On campus, I am a teaching assistant for Algorithms and Data Structures and Introduction to Programming Systems.',
  'Outside of school and work, I enjoy basketball, running, and playing strategy games with friends.',
] as const;
