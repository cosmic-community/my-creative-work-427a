import Link from 'next/link'
import { getProjects, getAbout } from '@/lib/cosmic'
import Hero from '@/components/Hero'
import ProjectCard from '@/components/ProjectCard'

export default async function HomePage() {
  const [projects, about] = await Promise.all([getProjects(), getAbout()])
  const featuredProjects = projects.slice(0, 6)

  return (
    <div>
      <Hero about={about} />

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-ink">Featured Projects</h2>
            <p className="mt-2 text-ink-light">A selection of recent work.</p>
          </div>
          <Link
            href="/projects"
            className="text-sm font-medium text-accent hover:text-accent-dark transition-colors"
          >
            View all →
          </Link>
        </div>

        {featuredProjects.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <p className="text-ink-light">No projects to display yet.</p>
        )}
      </section>
    </div>
  )
}