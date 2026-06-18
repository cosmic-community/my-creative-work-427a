import Link from 'next/link'
import { Project } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const featuredImage = project.metadata?.featured_image
  const category = getMetafieldValue(project.metadata?.category)
  const description = getMetafieldValue(project.metadata?.description)

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block rounded-2xl overflow-hidden bg-white border border-gray-100 hover:border-accent/40 hover:shadow-xl transition-all duration-300 fade-in"
    >
      <div className="aspect-[4/3] overflow-hidden bg-gray-100">
        {featuredImage ? (
          <img
            src={`${featuredImage.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
            alt={project.title}
            width={400}
            height={300}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300 text-4xl">
            🎨
          </div>
        )}
      </div>
      <div className="p-6">
        {category && (
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-accent mb-2">
            {category}
          </span>
        )}
        <h3 className="text-lg font-semibold text-ink group-hover:text-accent transition-colors">
          {project.title}
        </h3>
        {description && (
          <p className="mt-2 text-sm text-ink-light line-clamp-2">{description}</p>
        )}
      </div>
    </Link>
  )
}