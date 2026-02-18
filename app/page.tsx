import Link from 'next/link'
import { getPosts, getAuthors, getCategories } from '@/lib/cosmic'
import StatsCard from '@/components/StatsCard'
import PostCard from '@/components/PostCard'

export default async function DashboardPage() {
  const [posts, authors, categories] = await Promise.all([
    getPosts(),
    getAuthors(),
    getCategories(),
  ])

  const recentPosts = posts.slice(0, 3)

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome to your Blog CMS Dashboard</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <StatsCard
          label="Total Posts"
          value={posts.length}
          icon="📝"
          href="/posts"
          color="blue"
        />
        <StatsCard
          label="Authors"
          value={authors.length}
          icon="👤"
          href="/authors"
          color="green"
        />
        <StatsCard
          label="Categories"
          value={categories.length}
          icon="🏷️"
          href="/categories"
          color="purple"
        />
      </div>

      {/* Recent Posts */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">Recent Posts</h2>
        <Link
          href="/posts"
          className="text-sm text-blue-600 hover:text-blue-800 font-medium"
        >
          View all →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recentPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {posts.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-5xl mb-4">📝</p>
          <p className="text-lg">No posts yet. Add some in Cosmic!</p>
        </div>
      )}
    </div>
  )
}