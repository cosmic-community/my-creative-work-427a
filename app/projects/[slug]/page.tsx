// app/projects/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProject, getMetafieldValue } from '@/lib/cosmic'

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = await getProject(slug)

  if (!project) {
    notFound()
  }

  const featuredImage = project.metadata?.featured_image
  const gallery = project.metadata?.gallery
  const category = getMetafieldValue(project.metadata?.category)
  const client = getMetafieldValue(project.metadata?.client)
  const projectUrl = getMetafieldValue(project.metadata?.project_url)
  const description = getMetafieldValue(project.metadata?.description)
  const content = getMetafieldValue(project.metadata?.content)

  return (
    <article className="max-w-4xl mx-auto px-6 py-16">
      <Link
        href="/projects"
        className="inline-flex items-center text-sm font-medium text-ink-light hover:text-accent transition-colors mb-8"
      >
        ← Back to projects
      </Link>

      {category && (
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-accent mb-3">
          {category}
        </span>
      )}
      <h1 className="text-4xl font-extrabold text-ink mb-4">{project.title}</h1>
      {description && (
        <p className="text-lg text-ink-light mb-8">{description}</p>
      )}

      {(client || projectUrl) && (
        <div className="flex flex-wrap gap-8 mb-10 pb-10 border-b border-gray-100">
          {client && (
            <div>
              <p className="text-xs uppercase tracking-wider text-ink-light mb-1">Client</p>
              <p className="font-medium text-ink">{client}</p>
            </div>
          )}
          {projectUrl && (
            <div>
              <p className="text-xs uppercase tracking-wider text-ink-light mb-1">Live Project</p>
              <a
                href={projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent hover:text-accent-dark transition-colors"
              >
                Visit site →
              </a>
            </div>
          )}
        </div>
      )}

      {featuredImage && (
        <div className="rounded-2xl overflow-hidden mb-10 shadow-lg">
          <img
            src={`${featuredImage.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
            alt={project.title}
            width={800}
            height={450}
            className="w-full h-auto object-cover"
          />
        </div>
      )}

      {content && (
        <div
          className="prose prose-lg max-w-none mb-12"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      )}

      {gallery && gallery.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-ink mb-6">Gallery</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {gallery.map((image, index) => (
              <div key={index} className="rounded-xl overflow-hidden shadow-md">
                <img
                  src={`${image.imgix_url}?w=1000&h=750&fit=crop&auto=format,compress`}
                  alt={`${project.title} gallery image ${index + 1}`}
                  width={500}
                  height={375}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  )
}