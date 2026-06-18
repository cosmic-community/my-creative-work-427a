# My Creative Work

![App Preview](https://imgix.cosmicjs.com/9aabb580-6b0c-11f1-8dfe-457508ece1b8-autopilot-photo-1423666639041-f56000c27a9a-1781783730385.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, and fully responsive creative portfolio website built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com). Showcase your projects, share your story, and let people get in touch — all driven by your existing Cosmic content structure.

## Features

- 🎨 **Project Showcase** — Browse all your creative projects with featured images, galleries, categories, and client details
- 👤 **About Page** — Display your bio, profile photo, skills, and downloadable resume
- 📬 **Contact Page** — Show your email, phone, location, and social links
- 📱 **Fully Responsive** — Looks gorgeous on mobile, tablet, and desktop
- ⚡ **Server Components** — Fast, SEO-friendly data fetching directly from Cosmic
- 🖼️ **Optimized Images** — All images served through imgix for crisp, fast loading
- 🌙 **Modern Aesthetic** — Clean typography, smooth transitions, and elegant layouts

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a33dc719f5d95ad19962aeb&clone_repository=6a33dd449f5d95ad19962b0e)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a creative portfolio website with projects, an about page, and contact information.
>
> User instructions: test"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "My Creative Work". The content is managed in Cosmic CMS with the following object types: projects, about, contact. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: test

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic SDK](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with the `projects`, `about`, and `contact` object types

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd my-creative-work

# Install dependencies
bun install

# Add your environment variables (see below)

# Run the development server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Environment Variables

Set the following environment variables in your `.env.local` file or hosting dashboard:

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all projects with connected metadata
const { objects: projects } = await cosmic.objects
  .find({ type: 'projects' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single project by slug
const { object: project } = await cosmic.objects
  .findOne({ type: 'projects', slug: 'my-project' })
  .depth(1)
```

## Cosmic CMS Integration

This application reads from three object types in your Cosmic bucket:

- **projects** — `description`, `content`, `featured_image`, `gallery`, `category`, `client`, `project_url`
- **about** — `bio`, `profile_photo`, `skills`, `resume`
- **contact** — `email`, `phone`, `location`, `social_links`

All data is fetched server-side using the Cosmic SDK with the `depth` parameter to resolve connected objects. Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel (recommended)

1. Push your code to GitHub
2. Import the repo into [Vercel](https://vercel.com)
3. Add the environment variables
4. Deploy

### Netlify

1. Connect your repo to [Netlify](https://netlify.com)
2. Set the build command to `bun run build`
3. Add the environment variables
4. Deploy

<!-- README_END -->