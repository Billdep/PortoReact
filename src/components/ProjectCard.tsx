// ProjectCard.tsx is not used by ProjectsPage — keeping it minimal
import type { Project } from '../data/projects'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const link = project.demoUrl || project.githubUrl
  return (
    <div className="border border-white/10 bg-white/[0.02] p-6 flex flex-col gap-4 hover:bg-white/[0.04] transition-colors">
      <div>
        <h3 className="font-syne font-bold text-white mb-2">{project.title}</h3>
        <p className="font-manrope text-gray-400 text-sm leading-relaxed line-clamp-3">
          {project.description}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <span key={tech} className="badge-tech">{tech}</span>
        ))}
      </div>
      {link && (
        <a href={link} target="_blank" rel="noreferrer" className="btn-white" style={{ padding: '0.5rem 1.25rem', fontSize: '0.7rem', borderRadius: '2px' }}>
          View Project
        </a>
      )}
    </div>
  )
}
