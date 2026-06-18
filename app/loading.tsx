export default function Loading() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20 flex items-center justify-center min-h-[50vh]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-4 border-gray-200 border-t-accent rounded-full animate-spin" />
        <p className="text-ink-light text-sm">Loading...</p>
      </div>
    </div>
  )
}