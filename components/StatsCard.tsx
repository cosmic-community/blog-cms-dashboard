import Link from 'next/link'

interface StatsCardProps {
  label: string
  value: number
  icon: string
  href: string
  color: 'blue' | 'green' | 'purple'
}

const colorMap = {
  blue: {
    bg: 'bg-blue-50',
    iconBg: 'bg-blue-100',
    text: 'text-blue-600',
    border: 'border-blue-100',
  },
  green: {
    bg: 'bg-green-50',
    iconBg: 'bg-green-100',
    text: 'text-green-600',
    border: 'border-green-100',
  },
  purple: {
    bg: 'bg-purple-50',
    iconBg: 'bg-purple-100',
    text: 'text-purple-600',
    border: 'border-purple-100',
  },
}

export default function StatsCard({ label, value, icon, href, color }: StatsCardProps) {
  const colors = colorMap[color]

  return (
    <Link
      href={href}
      className={`block p-6 rounded-xl border ${colors.bg} ${colors.border} hover:shadow-md transition-shadow`}
    >
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 ${colors.iconBg} rounded-xl flex items-center justify-center text-2xl`}>
          {icon}
        </div>
        <div>
          <p className="text-sm text-gray-500 font-medium">{label}</p>
          <p className={`text-3xl font-bold ${colors.text}`}>{value}</p>
        </div>
      </div>
    </Link>
  )
}