import { getProjects } from '@/lib/cosmic'
import ProjectCard from '@/components/ProjectCard'

export const metadata = {
  title: 'Projects — My Creative Work',
  description: 'Browse all creative projects.',
}

export default async function ProjectsPage() {
  const projects = await getProjects()

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <header className="mb-12">
        <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">
          Portfolio
        </p>
        <h1 className="text-4xl font-extrabold text-ink">All Projects</h1>
        <p className="mt-3 text-ink-light max-w-xl">
          Explore the full collection of creative work, from concept to completion.
        </p>
      </header>

      {projects.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <p className="text-ink-light">No projects found.</p>
      )}
    </div>
  )
}