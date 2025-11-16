import Link from 'next/link';
import {
  CheckCircleIcon,
  ChartBarIcon,
  DocumentTextIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';

export default function HomePage() {
  const features = [
    {
      icon: <ChartBarIcon className="h-6 w-6" />,
      title: 'Track Progress',
      description: 'Keep track of how many times you\'ve solved each problem',
    },
    {
      icon: <CheckCircleIcon className="h-6 w-6" />,
      title: 'Mark as Done',
      description: 'Mark problems as complete to visualize your progress',
    },
    {
      icon: <DocumentTextIcon className="h-6 w-6" />,
      title: 'Add Notes',
      description: 'Write notes for each problem to remember key concepts',
    },
    {
      icon: <UserGroupIcon className="h-6 w-6" />,
      title: 'Multi-User Support',
      description: 'Each user has their own personalized tracking dashboard',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Track Your{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              DSA Journey
            </span>
          </h1>
          <p className="text-xl text-gray-800 mb-8 max-w-2xl mx-auto font-bold">
            A comprehensive platform to track your Data Structures and Algorithms progress.
            Monitor solve counts, add notes, and achieve your coding goals.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/register"
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:via-purple-700 hover:to-pink-700 transition-all shadow-xl hover:shadow-2xl hover:scale-105 transform"
            >
              Get Started Free 🚀
            </Link>
            <Link
              href="/login"
              className="px-8 py-4 bg-white text-gray-800 rounded-xl font-semibold hover:bg-gray-50 transition-all border-2 border-indigo-200 hover:border-indigo-400 shadow-lg hover:shadow-xl"
            >
              Login
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const colors = [
              'from-indigo-500 to-purple-600',
              'from-purple-500 to-pink-600',
              'from-pink-500 to-rose-600',
              'from-blue-500 to-indigo-600',
            ];
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all border-2 border-gray-100 hover:border-indigo-200 hover:-translate-y-1 transform"
              >
                <div className={`bg-gradient-to-br ${colors[index]} text-white p-3 rounded-xl w-fit mb-4 shadow-lg`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2" style={{ color: '#111827' }}>
                  {feature.title}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed font-medium">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-24 bg-gradient-to-br from-white to-indigo-50 rounded-3xl shadow-2xl p-12 border-2 border-indigo-100">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4" style={{ color: '#111827' }}>
              Comprehensive Problem Set
            </h2>
            <p className="text-gray-800 text-lg font-bold">
              Access over 2000+ curated DSA problems from top platforms
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-indigo-100">
              <div className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                2000+
              </div>
              <div className="text-gray-800 font-bold text-lg">Problems</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-purple-100">
              <div className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                50+
              </div>
              <div className="text-gray-800 font-bold text-lg">Categories</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-pink-100">
              <div className="text-5xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent mb-2">
                Multi
              </div>
              <div className="text-gray-800 font-bold text-lg">User Support</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-24 text-center bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-16 shadow-2xl">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to start tracking?
          </h2>
          <p className="text-indigo-100 mb-8 text-lg font-medium">
            Join now and take control of your DSA preparation
          </p>
          <Link
            href="/register"
            className="inline-block px-10 py-4 bg-white text-indigo-700 rounded-xl font-bold hover:bg-indigo-50 transition-all shadow-xl hover:shadow-2xl hover:scale-105 transform text-lg"
          >
            Create Free Account ✨
          </Link>
        </div>
      </div>
    </div>
  );
}
