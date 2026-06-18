import { getContact, getMetafieldValue } from '@/lib/cosmic'
import { SocialLink } from '@/types'

export const metadata = {
  title: 'Contact — My Creative Work',
  description: 'Get in touch.',
}

function normalizeSocialLinks(
  links: SocialLink[] | Record<string, string> | undefined
): { platform: string; url: string }[] {
  if (!links) return []
  if (Array.isArray(links)) {
    return links
      .filter((l) => l && l.url)
      .map((l) => ({ platform: l.platform || 'Link', url: l.url as string }))
  }
  return Object.entries(links)
    .filter(([, url]) => Boolean(url))
    .map(([platform, url]) => ({ platform, url }))
}

export default async function ContactPage() {
  const contact = await getContact()

  if (!contact) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-extrabold text-ink">Contact</h1>
        <p className="mt-4 text-ink-light">Contact information is not available yet.</p>
      </div>
    )
  }

  const email = getMetafieldValue(contact.metadata?.email)
  const phone = getMetafieldValue(contact.metadata?.phone)
  const location = getMetafieldValue(contact.metadata?.location)
  const socialLinks = normalizeSocialLinks(contact.metadata?.social_links)

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <header className="mb-12 text-center">
        <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">
          Let's Connect
        </p>
        <h1 className="text-4xl font-extrabold text-ink">Get in Touch</h1>
        <p className="mt-3 text-ink-light">
          Have a project in mind? I'd love to hear from you.
        </p>
      </header>

      <div className="grid sm:grid-cols-2 gap-6 mb-12">
        {email && (
          <a
            href={`mailto:${email}`}
            className="group p-6 rounded-2xl border border-gray-100 hover:border-accent/40 hover:shadow-lg transition-all"
          >
            <p className="text-xs uppercase tracking-wider text-ink-light mb-1">Email</p>
            <p className="font-medium text-ink group-hover:text-accent transition-colors break-all">
              {email}
            </p>
          </a>
        )}
        {phone && (
          <a
            href={`tel:${phone}`}
            className="group p-6 rounded-2xl border border-gray-100 hover:border-accent/40 hover:shadow-lg transition-all"
          >
            <p className="text-xs uppercase tracking-wider text-ink-light mb-1">Phone</p>
            <p className="font-medium text-ink group-hover:text-accent transition-colors">
              {phone}
            </p>
          </a>
        )}
        {location && (
          <div className="p-6 rounded-2xl border border-gray-100 sm:col-span-2">
            <p className="text-xs uppercase tracking-wider text-ink-light mb-1">Location</p>
            <p className="font-medium text-ink">{location}</p>
          </div>
        )}
      </div>

      {socialLinks.length > 0 && (
        <div className="text-center">
          <h2 className="text-xl font-bold text-ink mb-5">Follow Along</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 rounded-full bg-gray-100 text-sm font-medium text-ink hover:bg-accent hover:text-white transition-colors capitalize"
              >
                {link.platform}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}