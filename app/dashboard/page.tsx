'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import ProblemCard from '@/components/ProblemCard';
import StatsCard from '@/components/StatsCard';
import {
  ChartBarIcon,
  CheckCircleIcon,
  FireIcon,
  DocumentTextIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
} from '@heroicons/react/24/outline';

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [problems, setProblems] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSubCategory, setSelectedSubCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user, selectedCategory, selectedSubCategory, searchQuery, page]);

  const fetchData = async () => {
    try {
      setLoading(true);

      // Fetch problems
      const problemsUrl = new URL('/api/problems', window.location.origin);
      if (selectedCategory !== 'all') {
        problemsUrl.searchParams.set('category', selectedCategory);
      }
      if (selectedSubCategory !== 'all') {
        problemsUrl.searchParams.set('subCategory', selectedSubCategory);
      }
      if (searchQuery) {
        problemsUrl.searchParams.set('search', searchQuery);
      }
      problemsUrl.searchParams.set('page', page.toString());

      const [problemsRes, categoriesRes, statsRes] = await Promise.all([
        fetch(problemsUrl, { credentials: 'include' }),
        fetch('/api/problems/categories', { credentials: 'include' }),
        fetch('/api/stats', { credentials: 'include' }),
      ]);

      if (problemsRes.ok) {
        const problemsData = await problemsRes.json();
        setProblems(problemsData.problems);
      }

      if (categoriesRes.ok) {
        const categoriesData = await categoriesRes.json();
        setCategories(categoriesData.categories);
      }

      if (statsRes.ok) {
        const statsData = await statsRes.json();
        setStats(statsData.stats);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    );
  }

  const selectedCategoryData = categories.find(c => c.name === selectedCategory);
  const subCategories = selectedCategoryData?.subCategories || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 bg-white p-6 rounded-2xl shadow-lg border-2 border-indigo-100">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Welcome back, {user.name}! 👋
          </h1>
          <p className="text-gray-800 mt-2 text-lg font-bold">Track your DSA problem-solving journey</p>
        </div>

        {/* Stats Grid */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              title="Total Problems"
              value={stats.totalProblems}
              icon={<ChartBarIcon className="h-6 w-6" />}
              color="blue"
            />
            <StatsCard
              title="Solved"
              value={stats.solvedProblems}
              icon={<CheckCircleIcon className="h-6 w-6" />}
              color="green"
            />
            <StatsCard
              title="Total Solves"
              value={stats.totalSolveCount}
              icon={<FireIcon className="h-6 w-6" />}
              color="purple"
            />
            <StatsCard
              title="With Notes"
              value={stats.problemsWithNotes}
              icon={<DocumentTextIcon className="h-6 w-6" />}
              color="yellow"
            />
          </div>
        )}

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-xl border-2 border-indigo-100 p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <FunnelIcon className="h-6 w-6 text-indigo-600" />
            <h2 className="text-xl font-bold text-gray-900">Filters</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             {/* Search */}
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-indigo-600" />
              <input
                type="text"
                placeholder="Search problems..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                className="w-full pl-12 pr-4 py-3 border-2 border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 font-semibold"
                style={{ color: '#1f2937' }}
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setSelectedSubCategory('all');
                setPage(1);
              }}
              className="px-4 py-3 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 font-semibold"
              style={{ color: '#1f2937' }}
            >
              <option value="all" style={{ color: '#1f2937', fontWeight: 600 }}>📁 All Categories</option>
              {categories.map((cat) => (
                <option key={cat.name} value={cat.name} style={{ color: '#1f2937', fontWeight: 600 }}>
                  {cat.name} ({cat.count})
                </option>
              ))}
            </select>

            {/* Sub Category Filter */}
            <select
              value={selectedSubCategory}
              onChange={(e) => {
                setSelectedSubCategory(e.target.value);
                setPage(1);
              }}
              disabled={selectedCategory === 'all'}
              className="px-4 py-3 border-2 border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
              style={{ color: '#1f2937' }}
            >
              <option value="all" style={{ color: '#1f2937', fontWeight: 600 }}>📂 All Subcategories</option>
              {subCategories.map((sub: any) => (
                <option key={sub.name} value={sub.name} style={{ color: '#1f2937', fontWeight: 600 }}>
                  {sub.name} ({sub.count})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Problems Grid */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4 bg-white px-4 py-3 rounded-xl inline-block shadow-md border-2 border-indigo-100">
            📚 Problems {problems.length > 0 && `(${problems.length})`}
          </h2>

          {loading ? (
            <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent"></div>
              <p className="mt-4 text-gray-700 font-semibold">Loading problems...</p>
            </div>
          ) : problems.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl shadow-lg border-2 border-gray-200">
              <p className="text-gray-600 text-lg font-medium">
                No problems found. Try adjusting your filters. 🔍
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {problems.map((problem) => (
                <ProblemCard
                  key={problem._id}
                  problem={problem}
                  onUpdate={fetchData}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

