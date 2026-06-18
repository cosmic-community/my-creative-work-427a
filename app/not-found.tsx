import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-24 text-center">
      <p className="text-6xl mb-4">🎨</p>
      <h1 className="text-3xl font-extrabold text-ink mb-3">Page not found</h1>
      <p className="text-ink-light mb-8">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center px-6 py-3 rounded-full bg-accent text-white font-medium hover:bg-accent-dark transition-colors"
      >
        Back home
      </Link>
    </div>
  )
}