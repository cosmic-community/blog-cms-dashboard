import { getAuthors, getPosts } from '@/lib/cosmic'
import AuthorCard from '@/components/AuthorCard'

export default async function AuthorsPage() {
  const [authors, posts] = await Promise.all([getAuthors(), getPosts()])

  // Count posts per author
  const postCountByAuthor: Record<string, number> = {}
  for (const post of posts) {
    const authorId = post.metadata?.author?.id
    if (authorId) {
      postCountByAuthor[authorId] = (postCountByAuthor[authorId] ?? 0) + 1
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Authors</h1>
        <p className="text-gray-500 mt-1">{authors.length} author{authors.length !== 1 ? 's' : ''} total</p>
      </div>

      {authors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {authors.map((author) => (
            <AuthorCard
              key={author.id}
              author={author}
              postCount={postCountByAuthor[author.id] ?? 0}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-gray-400">
          <p className="text-5xl mb-4">👤</p>
          <p className="text-lg">No authors found</p>
        </div>
      )}
    </div>
  )
}