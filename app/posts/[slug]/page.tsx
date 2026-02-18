// app/posts/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import { getPostBySlug, getPosts } from '@/lib/cosmic'
import CategoryBadge from '@/components/CategoryBadge'

export async function generateStaticParams() {
  const posts = await getPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) notFound()

  const { metadata } = post
  const author = metadata?.author
  const category = metadata?.category
  const featuredImage = metadata?.featured_image
  const publishedDate = metadata?.published_date

  return (
    <div className="max-w-3xl">
      {/* Back */}
      <Link
        href="/posts"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 mb-6 transition-colors"
      >
        ← Back to Posts
      </Link>

      {/* Featured Image */}
      {featuredImage && (
        <div className="mb-6 rounded-xl overflow-hidden">
          <img
            src={`${featuredImage.imgix_url}?w=1200&h=500&fit=crop&auto=format,compress`}
            alt={post.title}
            className="w-full h-64 object-cover"
            width={1200}
            height={500}
          />
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        {category && <CategoryBadge category={category} />}
        <h1 className="text-3xl font-bold text-gray-900 mt-3 mb-4">{post.title}</h1>

        <div className="flex items-center gap-4">
          {author && (
            <div className="flex items-center gap-2">
              {author.metadata?.profile_photo && (
                <img
                  src={`${author.metadata.profile_photo.imgix_url}?w=64&h=64&fit=crop&auto=format,compress`}
                  alt={author.title}
                  className="w-8 h-8 rounded-full object-cover"
                  width={32}
                  height={32}
                />
              )}
              <span className="text-sm font-medium text-gray-700">{author.title}</span>
            </div>
          )}
          {publishedDate && (
            <span className="text-sm text-gray-400">
              {new Date(publishedDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          )}
        </div>
      </div>

      {/* Excerpt */}
      {metadata?.excerpt && (
        <p className="text-lg text-gray-600 mb-6 border-l-4 border-blue-500 pl-4 italic">
          {metadata.excerpt}
        </p>
      )}

      {/* Content */}
      {metadata?.content && (
        <div className="prose prose-gray max-w-none">
          <ReactMarkdown>{metadata.content}</ReactMarkdown>
        </div>
      )}
    </div>
  )
}