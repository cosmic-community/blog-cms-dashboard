import type { Author } from '@/types'

interface AuthorCardProps {
  author: Author
  postCount: number
}

export default function AuthorCard({ author, postCount }: AuthorCardProps) {
  const { metadata } = author
  const profilePhoto = metadata?.profile_photo

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 flex gap-4 hover:shadow-md transition-shadow">
      {/* Avatar */}
      {profilePhoto ? (
        <img
          src={`${profilePhoto.imgix_url}?w=128&h=128&fit=crop&auto=format,compress`}
          alt={author.title}
          className="w-16 h-16 rounded-full object-cover flex-shrink-0"
          width={64}
          height={64}
        />
      ) : (
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center flex-shrink-0">
          <span className="text-2xl">👤</span>
        </div>
      )}

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h3 className="text-base font-semibold text-gray-900 mb-0.5">{author.title}</h3>

        {metadata?.email && (
          <p className="text-xs text-blue-600 mb-2 truncate">{metadata.email}</p>
        )}

        {metadata?.bio && (
          <p className="text-sm text-gray-500 line-clamp-2 mb-3">{metadata.bio}</p>
        )}

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-blue-50 text-blue-700 font-medium border border-blue-100">
            📝 {postCount} post{postCount !== 1 ? 's' : ''}
          </span>
        </div>
      </div>
    </div>
  )
}