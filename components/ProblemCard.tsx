'use client';

import { useState } from 'react';
import { 
  CheckCircleIcon, 
  PlusCircleIcon, 
  PencilSquareIcon,
  LinkIcon 
} from '@heroicons/react/24/outline';
import { CheckCircleIcon as CheckCircleSolidIcon } from '@heroicons/react/24/solid';

interface Problem {
  _id: string;
  title: string;
  url: string;
  subCategory: string;
  progress: {
    solveCount: number;
    isDone: boolean;
    notes: string;
  };
}

interface ProblemCardProps {
  problem: Problem;
  onUpdate: () => void;
}

export default function ProblemCard({ problem, onUpdate }: ProblemCardProps) {
  const [showNotes, setShowNotes] = useState(false);
  const [notes, setNotes] = useState(problem.progress.notes || '');
  const [saving, setSaving] = useState(false);

  const handleIncrement = async () => {
    try {
      const response = await fetch('/api/progress/increment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problemId: problem._id }),
        credentials: 'include',
      });

      if (response.ok) {
        onUpdate();
      }
    } catch (error) {
      console.error('Failed to increment solve count:', error);
    }
  };

  const handleToggleDone = async () => {
    try {
      const response = await fetch(`/api/progress/${problem._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isDone: !problem.progress.isDone }),
        credentials: 'include',
      });

      if (response.ok) {
        onUpdate();
      }
    } catch (error) {
      console.error('Failed to toggle done status:', error);
    }
  };

  const handleSaveNotes = async () => {
    setSaving(true);
    try {
      const response = await fetch(`/api/progress/${problem._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notes }),
        credentials: 'include',
      });

      if (response.ok) {
        onUpdate();
        setShowNotes(false);
      }
    } catch (error) {
      console.error('Failed to save notes:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={`bg-white rounded-xl border-2 transition-all hover:shadow-xl hover:-translate-y-1 transform ${
      problem.progress.isDone 
        ? 'border-emerald-400 bg-gradient-to-br from-emerald-50 to-green-50 shadow-lg shadow-emerald-100' 
        : 'border-gray-200 hover:border-indigo-300'
    }`}>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-bold text-gray-900 truncate" style={{ color: '#111827' }}>
              {problem.title}
            </h3>
            <p className="text-xs font-bold mt-1.5 bg-indigo-100 px-2 py-1 rounded-md inline-block" style={{ color: '#4338ca' }}>
              {problem.subCategory}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleDone}
              className={`p-2 rounded-xl transition-all transform hover:scale-110 ${
                problem.progress.isDone
                  ? 'text-emerald-600 bg-emerald-100 hover:bg-emerald-200 shadow-md'
                  : 'text-gray-400 hover:bg-indigo-100 hover:text-indigo-600'
              }`}
              title={problem.progress.isDone ? 'Mark as undone' : 'Mark as done'}
            >
              {problem.progress.isDone ? (
                <CheckCircleSolidIcon className="h-6 w-6" />
              ) : (
                <CheckCircleIcon className="h-6 w-6" />
              )}
            </button>

            <a
              href={problem.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-indigo-600 hover:bg-indigo-100 rounded-xl transition-all transform hover:scale-110"
              title="Open problem"
            >
              <LinkIcon className="h-6 w-6" />
            </a>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 flex-wrap">
          <button
            onClick={handleIncrement}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-sm font-semibold rounded-lg transition-all shadow-md hover:shadow-lg transform hover:scale-105"
          >
            <PlusCircleIcon className="h-5 w-5" />
            <span>Solved</span>
          </button>

          <div className="px-4 py-2 bg-gradient-to-r from-pink-100 to-rose-100 text-pink-800 text-sm font-bold rounded-lg border-2 border-pink-200">
            {problem.progress.solveCount}x
          </div>

          <button
            onClick={() => setShowNotes(!showNotes)}
            className={`p-2 rounded-lg transition-all transform hover:scale-110 ${
              problem.progress.notes
                ? 'text-amber-600 bg-amber-100 hover:bg-amber-200 shadow-md'
                : 'text-gray-400 hover:bg-gray-100 hover:text-gray-600'
            }`}
            title="Add/edit notes"
          >
            <PencilSquareIcon className="h-5 w-5" />
          </button>
        </div>

        {showNotes && (
          <div className="mt-4 pt-4 border-t-2 border-gray-200">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add your notes here... 📝"
              className="w-full px-4 py-3 text-sm border-2 border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-indigo-50/50"
              rows={4}
              maxLength={2000}
            />
            <div className="mt-3 flex justify-between items-center">
              <span className="text-xs text-indigo-600 font-semibold bg-indigo-100 px-2 py-1 rounded">
                {notes.length}/2000 characters
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setShowNotes(false);
                    setNotes(problem.progress.notes || '');
                  }}
                  className="px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 rounded-lg transition-all border-2 border-gray-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveNotes}
                  disabled={saving}
                  className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 rounded-lg transition-all disabled:opacity-50 shadow-md"
                >
                  {saving ? 'Saving...' : 'Save Notes'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

