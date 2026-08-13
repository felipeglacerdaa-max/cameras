'use client'

interface StatCardProps {
  title: string
  value: string
  icon: React.ReactNode
  color: 'blue' | 'green' | 'red' | 'violet'
}

const colorMap = {
  blue: 'bg-blue-500 bg-opacity-10 text-blue-400',
  green: 'bg-green-500 bg-opacity-10 text-green-400',
  red: 'bg-red-500 bg-opacity-10 text-red-400',
  violet: 'bg-violet-500 bg-opacity-10 text-violet-400',
}

export default function StatCard({ title, value, icon, color }: StatCardProps) {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm mb-1">{title}</p>
          <p className="text-3xl font-bold">{value}</p>
        </div>
        <div className={`text-4xl p-3 rounded-lg ${colorMap[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  )
}
