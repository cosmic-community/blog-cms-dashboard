import Link from 'next/link'
import type { Post } from '@/types'
import CategoryBadge from '@/components/CategoryBadge'

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  const { metadata } = post
  const featuredImage = metadata?.featured_image
  const author = metadata?.author
  const category = metadata?.category
  const publishedDate = metadata?.published_date

  return (
    <Link
      href={`/posts/${post.slug}`}
      className="block bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow group"
    >
      {/* Image */}
      {featuredImage ? (
        <div className="overflow-hidden h-44">
          <img
            src={`${featuredImage.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
            alt={post.title}
            className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
            width={400}
            height={220}
          />
        </div>
      ) : (
        <div className="h-44 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
          <span className="text-4xl">📝</span>
        </div>
      )}

      <div className="p-4">
        {/* Category */}
        {category && (
          <div className="mb-2">
            <CategoryBadge category={category} />
          </div>
        )}

        {/* Title */}
        <h3 className="text-base font-semibold text-gray-900 leading-snug mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {post.title}
        </h3>

        {/* Excerpt */}
        {metadata?.excerpt && (
          <p className="text-sm text-gray-500 line-clamp-2 mb-3">{metadata.excerpt}</p>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-100">
          {author && (
            <div className="flex items-center gap-1.5">
              {author.metadata?.profile_photo && (
                <img
                  src={`${author.metadata.profile_photo.imgix_url}?w=40&h=40&fit=crop&auto=format,compress`}
                  alt={author.title}
                  className="w-5 h-5 rounded-full object-cover"
                  width={20}
                  height={20}
                />
              )}
              <span className="text-xs text-gray-500 truncate max-w-[100px]">{author.title}</span>
            </div>
          )}
          {publishedDate && (
            <span className="text-xs text-gray-400">
              {new Date(publishedDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}