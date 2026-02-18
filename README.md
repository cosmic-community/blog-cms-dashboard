# Blog CMS Dashboard

![App Preview](https://imgix.cosmicjs.com/0ad9eae0-0cba-11f1-8caa-77585ad90427-photo-1677442135703-1787eea5ce01-1771412857975.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A modern React admin dashboard for managing your blog content — Posts, Authors, and Categories — powered by Cosmic CMS.

## Features

- 📊 **Dashboard Overview** with stats cards for all content types
- 📝 **Posts Management** with images, author attribution, and category badges
- 👤 **Authors Directory** with profile photos and bio previews
- 🏷️ **Categories Manager** with descriptions and post counts
- 📖 **Post Detail Pages** with full markdown-rendered content
- 🔍 **Category Filtering** to browse posts by topic
- ⚡ **Server-side rendering** for fast initial loads
- 🎨 **Responsive design** with Tailwind CSS

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69959cc2fc83ec3ef071678b&clone_repository=69959eaefc83ec3ef07169c8)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a content model for a blog with posts, authors, time created, blog image and categories"

### Code Generation Prompt

> "Create a React dashboard that displays and manages my existing content"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- **[Next.js 16](https://nextjs.org/)** — React framework with App Router
- **[Cosmic](https://www.cosmicjs.com/docs)** — Headless CMS for content management
- **[Tailwind CSS](https://tailwindcss.com/)** — Utility-first CSS framework
- **[react-markdown](https://github.com/remarkjs/react-markdown)** — Markdown rendering
- **[TypeScript](https://www.typescriptlang.org/)** — Type safety throughout

## Getting Started

### Prerequisites
- Node.js 18+ or Bun
- A Cosmic bucket with Posts, Authors, and Categories object types

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd blog-cms-dashboard

# Install dependencies
bun install

# Set up environment variables
cp .env.example .env.local
# Add your Cosmic keys to .env.local

# Run development server
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Cosmic SDK Examples

```typescript
// Fetch all posts with author and category resolved
const { objects: posts } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single post by slug
const { object: post } = await cosmic.objects
  .findOne({ type: 'posts', slug: 'my-post-slug' })
  .depth(1)

// Fetch all categories
const { objects: categories } = await cosmic.objects
  .find({ type: 'categories' })
  .props(['id', 'title', 'slug', 'metadata'])
```

## Cosmic CMS Integration

This dashboard connects to three Cosmic object types:

| Object Type | Key Fields |
|---|---|
| `posts` | excerpt, content (markdown), featured_image, author (linked), category (linked), published_date |
| `authors` | full_name, bio, profile_photo, email |
| `categories` | name, description |

The `author` and `category` fields in posts are linked object metafields resolved automatically using `depth(1)`.

## Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
bun add -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard:
# COSMIC_BUCKET_SLUG, COSMIC_READ_KEY, COSMIC_WRITE_KEY
```

### Netlify
```bash
bun add -g netlify-cli
netlify deploy --build
```

Set environment variables in your hosting platform's dashboard.

<!-- README_END -->