import Link from 'next/link'
import { About } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface HeroProps {
  about: About | null
}

export default function Hero({ about }: HeroProps) {
  const bio = getMetafieldValue(about?.metadata?.bio)
  const profilePhoto = about?.metadata?.profile_photo

  return (
    <section className="max-w-6xl mx-auto px-6 pt-20 pb-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="fade-in">
          <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-4">
            Creative Portfolio
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-ink leading-tight">
            My Creative Work<span className="text-accent">.</span>
          </h1>
          <p className="mt-6 text-lg text-ink-light max-w-md">
            {bio
              ? bio.length > 180
                ? `${bio.slice(0, 180)}…`
                : bio
              : 'Welcome to my portfolio. Explore a collection of projects crafted with passion and precision.'}
          </p>
          <div className="mt-8 flex gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center px-6 py-3 rounded-full bg-accent text-white font-medium hover:bg-accent-dark transition-colors"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3 rounded-full border border-gray-200 text-ink font-medium hover:border-accent hover:text-accent transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
        <div className="fade-in">
          {profilePhoto ? (
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={`${profilePhoto.imgix_url}?w=1000&h=1000&fit=crop&auto=format,compress`}
                alt={about?.title || 'Profile'}
                width={500}
                height={500}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center text-6xl">
              🎨
            </div>
          )}
        </div>
      </div>
    </section>
  )
}