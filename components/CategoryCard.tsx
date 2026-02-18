import type { Category } from '@/types'

interface CategoryCardProps {
  category: Category
  postCount: number
}

const categoryColors = [
  { bg: 'bg-blue-50', border: 'border-blue-100', badge: 'bg-blue-100 text-blue-700', icon: '💙' },
  { bg: 'bg-purple-50', border: 'border-purple-100', badge: 'bg-purple-100 text-purple-700', icon: '💜' },
  { bg: 'bg-green-50', border: 'border-green-100', badge: 'bg-green-100 text-green-700', icon: '💚' },
  { bg: 'bg-orange-50', border: 'border-orange-100', badge: 'bg-orange-100 text-orange-700', icon: '🧡' },
  { bg: 'bg-pink-50', border: 'border-pink-100', badge: 'bg-pink-100 text-pink-700', icon: '💗' },
]

export default function CategoryCard({ category, postCount }: CategoryCardProps) {
  // Pick a color deterministically based on slug
  const colorIndex =
    category.slug
      .split('')
      .reduce((acc, char) => acc + char.charCodeAt(0), 0) % categoryColors.length
  
  const colors = categoryColors[colorIndex] ?? categoryColors[0]

  return (
    <div
      className={`rounded-xl border p-6 hover:shadow-md transition-shadow ${colors?.bg} ${colors?.border}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{colors?.icon}</span>
          <h3 className="text-lg font-semibold text-gray-900">{category.title}</h3>
        </div>
        <span
          className={`px-2 py-0.5 rounded-full text-xs font-medium ${colors?.badge}`}
        >
          {postCount} post{postCount !== 1 ? 's' : ''}
        </span>
      </div>

      {category.metadata?.description && (
        <p className="text-sm text-gray-600 line-clamp-2">{category.metadata.description}</p>
      )}

      <div className="mt-4 pt-3 border-t border-gray-200">
        <p className="text-xs text-gray-400">
          Slug: <code className="bg-white px-1 py-0.5 rounded text-gray-600">{category.slug}</code>
        </p>
      </div>
    </div>
  )
}