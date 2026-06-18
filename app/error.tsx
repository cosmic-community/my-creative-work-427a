'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="max-w-2xl mx-auto px-6 py-20 text-center">
      <h2 className="text-2xl font-bold text-ink mb-4">Something went wrong</h2>
      <p className="text-ink-light mb-6">
        {error.message || 'An unexpected error occurred.'}
      </p>
      <button
        onClick={reset}
        className="inline-flex items-center px-6 py-3 rounded-full bg-accent text-white font-medium hover:bg-accent-dark transition-colors"
      >
        Try again
      </button>
    </div>
  )
}