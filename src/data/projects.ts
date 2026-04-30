export type Project = {
  id: string
  title: string
  slug: string
  description: string
  techStack: string[]
  image?: string
  imageModal?: string
  githubUrl?: string
  demoUrl?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'ROXST — Marketing Agency',
    slug: 'roxst-digital-marketing-agency',
    description:
      'ROXST is a modern digital marketing agency platform designed to help businesses grow their online presence through data-driven strategies and automation. This project showcases the integration of marketing tools, campaign management, and performance analytics within a user-friendly web interface.\n\nBuilt with a focus on scalability and efficiency, the platform enables users to manage campaigns, track engagement metrics, and optimize marketing efforts in real-time.',
    techStack: ['Laravel', 'PHP', 'Blade', 'MySQL', 'REST API', 'Authentication', 'Testing'],
    demoUrl: 'https://roxst.id/',
    featured: true,
  },
  {
    id: '2',
    title: 'Personal Portfolio',
    slug: 'personal-portfolio',
    description:
      'A full-stack personal portfolio website with a custom CMS backend built in Laravel and a cinematic frontend featuring scroll-triggered animations, a sequence canvas hero, and fullscreen navigation overlay. Designed to reflect a high-end creative agency aesthetic.',
    techStack: ['Laravel', 'Blade', 'TypeScript', 'GSAP', 'Tailwind CSS', 'Vite'],
    githubUrl: 'https://github.com/Billdep',
  },
  {
    id: '3',
    title: 'Task Management App',
    slug: 'task-management-app',
    description:
      'A full-featured task management application with CRUD operations, category filtering, and drag-and-drop functionality. Implements local storage persistence for cross-session data retention.',
    techStack: ['React', 'TypeScript', 'Zustand', 'CSS Modules'],
    githubUrl: 'https://github.com/Billdep',
  },
]
