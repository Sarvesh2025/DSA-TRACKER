'use client';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  color?: 'blue' | 'green' | 'purple' | 'yellow';
}

export default function StatsCard({ title, value, icon, color = 'blue' }: StatsCardProps) {
  const colorClasses = {
    blue: {
      bg: 'bg-gradient-to-br from-indigo-500 to-blue-600',
      border: 'border-indigo-200',
      shadow: 'shadow-indigo-100',
    },
    green: {
      bg: 'bg-gradient-to-br from-emerald-500 to-green-600',
      border: 'border-emerald-200',
      shadow: 'shadow-emerald-100',
    },
    purple: {
      bg: 'bg-gradient-to-br from-purple-500 to-pink-600',
      border: 'border-purple-200',
      shadow: 'shadow-purple-100',
    },
    yellow: {
      bg: 'bg-gradient-to-br from-amber-500 to-orange-600',
      border: 'border-amber-200',
      shadow: 'shadow-amber-100',
    },
  };

  return (
    <div className={`bg-white rounded-2xl border-2 ${colorClasses[color].border} p-6 hover:shadow-xl ${colorClasses[color].shadow} transition-all transform hover:-translate-y-1`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-bold text-gray-700 uppercase tracking-wide">{title}</p>
          <p className="mt-2 text-4xl font-bold text-gray-900" style={{ color: '#111827' }}>{value}</p>
        </div>
        {icon && (
          <div className={`p-4 rounded-xl ${colorClasses[color].bg} text-white shadow-lg`}>
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}

