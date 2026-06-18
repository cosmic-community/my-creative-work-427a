import { getAbout, getMetafieldValue } from '@/lib/cosmic'

export const metadata = {
  title: 'About — My Creative Work',
  description: 'Learn more about the creator behind the work.',
}

export default async function AboutPage() {
  const about = await getAbout()

  if (!about) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-extrabold text-ink">About</h1>
        <p className="mt-4 text-ink-light">About information is not available yet.</p>
      </div>
    )
  }

  const bio = getMetafieldValue(about.metadata?.bio)
  const profilePhoto = about.metadata?.profile_photo
  const skills = about.metadata?.skills
  const resume = about.metadata?.resume

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-1">
          {profilePhoto ? (
            <div className="rounded-2xl overflow-hidden shadow-lg sticky top-24">
              <img
                src={`${profilePhoto.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
                alt={about.title}
                width={400}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center text-5xl">
              👤
            </div>
          )}
        </div>

        <div className="md:col-span-2">
          <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">
            About
          </p>
          <h1 className="text-4xl font-extrabold text-ink mb-6">{about.title}</h1>

          {bio && (
            <div className="prose prose-lg max-w-none text-ink-light mb-10">
              <p>{bio}</p>
            </div>
          )}

          {skills && skills.length > 0 && (
            <div className="mb-10">
              <h2 className="text-xl font-bold text-ink mb-4">Skills</h2>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 rounded-full bg-gray-100 text-sm font-medium text-ink"
                  >
                    {getMetafieldValue(skill)}
                  </span>
                ))}
              </div>
            </div>
          )}

          {resume && resume.url && (
            <a
              href={resume.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 rounded-full bg-accent text-white font-medium hover:bg-accent-dark transition-colors"
            >
              Download Resume
            </a>
          )}
        </div>
      </div>
    </div>
  )
}