import { getPosts, getCategories } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import type { Post } from '@/types'

export default async function PostsPage() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()])

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Posts</h1>
        <p className="text-gray-500 mt-1">{posts.length} post{posts.length !== 1 ? 's' : ''} total</p>
      </div>

      {/* Category filter pills */}
      {categories.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-8">
          <span className="px-3 py-1 rounded-full text-sm bg-blue-600 text-white font-medium">
            All
          </span>
          {categories.map((cat) => (
            <span
              key={cat.id}
              className="px-3 py-1 rounded-full text-sm bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 cursor-pointer transition-colors"
            >
              {cat.metadata.name}
            </span>
          ))}
        </div>
      )}

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post: Post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-gray-400">
          <p className="text-5xl mb-4">📝</p>
          <p className="text-lg">No posts found</p>
        </div>
      )}
    </div>
  )
}