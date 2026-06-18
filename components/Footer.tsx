export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-gray-100 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-ink-light">
          © {year} My Creative Work. All rights reserved.
        </p>
        <p className="text-sm text-ink-light">
          Crafted with care.
        </p>
      </div>
    </footer>
  )
}