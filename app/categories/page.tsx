import { getCategories, getPosts } from '@/lib/cosmic'
import CategoryCard from '@/components/CategoryCard'

export default async function CategoriesPage() {
  const [categories, posts] = await Promise.all([getCategories(), getPosts()])

  // Count posts per category
  const postCountByCategory: Record<string, number> = {}
  for (const post of posts) {
    const categoryId = post.metadata?.category?.id
    if (categoryId) {
      postCountByCategory[categoryId] = (postCountByCategory[categoryId] ?? 0) + 1
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Categories</h1>
        <p className="text-gray-500 mt-1">{categories.length} categor{categories.length !== 1 ? 'ies' : 'y'} total</p>
      </div>

      {categories.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              postCount={postCountByCategory[category.id] ?? 0}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-gray-400">
          <p className="text-5xl mb-4">🏷️</p>
          <p className="text-lg">No categories found</p>
        </div>
      )}
    </div>
  )
}