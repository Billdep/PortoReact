import { useState, useCallback } from 'react'
import { projects } from '../data/projects'
import type { Project } from '../data/projects'

/* ── Slide-over Panel ─────────────────────────────────── */
interface SlideoverProps {
  project: Project | null
  onClose: () => void
}

function Slideover({ project, onClose }: SlideoverProps) {
  const isOpen = project !== null

  return (
    <div
      className="fixed inset-0 z-50"
      style={{ visibility: isOpen ? 'visible' : 'hidden' }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 cursor-pointer"
        style={{
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(4px)',
          opacity: isOpen ? 1 : 0,
          transition: 'opacity 0.5s ease',
        }}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className="absolute top-0 right-0 w-full overflow-y-auto"
        style={{
          maxWidth: '42rem',
          height: '100%',
          background: '#0a0a0a',
          borderLeft: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 0 60px rgba(0,0,0,0.8)',
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors z-10 p-2"
          aria-label="Close panel"
        >
          <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {project && (
          <div className="p-8 md:p-12">
            {/* Project Image */}
            <div
              className="w-full overflow-hidden mb-10"
              style={{ aspectRatio: '16/9', borderRadius: '2px', background: '#111' }}
            >
              <img
                src={
                  project.imageModal ||
                  project.image ||
                  `https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=675&fit=crop`
                }
                alt={project.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=675&fit=crop'
                }}
              />
            </div>

            {/* Title */}
            <h2
              className="font-syne font-bold uppercase tracking-tighter text-white mb-8 leading-tight"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
            >
              {project.title}
            </h2>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-10">
              {project.techStack.map((tech) => (
                <span key={tech} className="badge-tech">{tech}</span>
              ))}
            </div>

            {/* Description */}
            <div
              className="font-manrope text-gray-300 leading-relaxed mb-12"
              style={{ fontSize: '1rem', whiteSpace: 'pre-wrap' }}
            >
              {project.description}
            </div>

            {/* CTA Buttons */}
            <div
              className="flex gap-4 pt-8"
              style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
            >
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-white btn-white-filled"
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.7rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    padding: '1rem 2rem',
                    borderRadius: '2px',
                  }}
                >
                  Live Demo
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-white"
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.7rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    padding: '1rem 2rem',
                    borderRadius: '2px',
                  }}
                >
                  GitHub
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* ── Projects Page ─────────────────────────────────────── */
export default function ProjectsPage() {
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  const openProject = useCallback((project: Project) => {
    setActiveProject(project)
    document.body.style.overflow = 'hidden'
  }, [])

  const closeProject = useCallback(() => {
    setActiveProject(null)
    document.body.style.overflow = ''
  }, [])

  return (
    <>
      <div
        className="pt-40 pb-32 min-h-screen relative z-10"
        style={{ background: '#050505' }}
      >
        <div className="container-site">
          {/* Page Title */}
          <h1
            className="font-syne font-black uppercase tracking-tighter mb-8"
            style={{ fontSize: 'clamp(3.5rem, 9vw, 8rem)', lineHeight: 0.95 }}
          >
            <span className="text-stroke-2 text-transparent">Selected</span>
            <br />
            Works
          </h1>
          <p className="font-manrope text-gray-400 text-xl max-w-2xl mb-24">
            A curated collection of web experiences built with attention to
            cinematic details, motion logic, and robust backend engineering.
          </p>

          {/* Staggered 2-col Grid — matches projects.blade.php */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-24 gap-x-12 lg:gap-x-24">
            {projects.map((project, key) => (
              <div
                key={project.id}
                className="group block relative"
                style={{ marginTop: key % 2 === 1 ? '8rem' : '0' }}
              >
                {/* Image Button — triggers slide-over */}
                <button
                  type="button"
                  onClick={() => openProject(project)}
                  className="block relative w-full text-left p-0 border-none focus:outline-none appearance-none overflow-hidden"
                  style={{
                    aspectRatio: '4/3',
                    borderRadius: '2px',
                    background: '#111111',
                    cursor: 'pointer',
                    transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.transform = 'scale(0.97)')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)')}
                >
                  {/* Overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'rgba(0,0,0,0.2)',
                      mixBlendMode: 'overlay',
                      zIndex: 1,
                      transition: 'background 0.5s',
                    }}
                  />
                  {/* Image */}
                  <img
                    src={
                      project.image ||
                      `https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=900&fit=crop&q=80&sig=${key}`
                    }
                    alt={project.title}
                    className="w-full h-full object-cover"
                    style={{
                      opacity: 0.8,
                      transition: 'opacity 0.7s ease, transform 0.7s cubic-bezier(0.16,1,0.3,1)',
                    }}
                    onMouseEnter={(e) => {
                      const img = e.target as HTMLImageElement
                      img.style.opacity = '1'
                      img.style.transform = 'scale(1.05)'
                    }}
                    onMouseLeave={(e) => {
                      const img = e.target as HTMLImageElement
                      img.style.opacity = '0.8'
                      img.style.transform = 'scale(1)'
                    }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        `https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=900&fit=crop&q=80`
                    }}
                  />
                </button>

                {/* Caption */}
                <div className="mt-8">
                  <h3
                    className="font-syne font-bold group-hover:text-gray-300 transition-colors"
                    style={{ fontSize: 'clamp(1.5rem, 3vw, 3rem)', cursor: 'pointer' }}
                    onClick={() => openProject(project)}
                  >
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-3 mt-4">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span key={tech} className="badge-tech">{tech}</span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="badge-tech">+{project.techStack.length - 4}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Slide-over */}
      <Slideover project={activeProject} onClose={closeProject} />
    </>
  )
}
