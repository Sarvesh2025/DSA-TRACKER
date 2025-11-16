import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Problem from '@/models/Problem';
import UserProgress from '@/models/UserProgress';
import { getAuthUser } from '@/middleware/auth';

export async function GET(request: NextRequest) {
  try {
    const authUser = getAuthUser(request);
    
    if (!authUser) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await connectDB();

    // Get total problems
    const totalProblems = await Problem.countDocuments();

    // Get user stats
    const userProgress = await UserProgress.find({ userId: authUser.userId });
    
    const solvedProblems = userProgress.filter(p => p.isDone).length;
    const totalSolveCount = userProgress.reduce((sum, p) => sum + p.solveCount, 0);
    const problemsWithNotes = userProgress.filter(p => p.notes && p.notes.length > 0).length;

    // Get category-wise stats
    const categoryStats = await UserProgress.aggregate([
      { $match: { userId: authUser.userId } },
      {
        $lookup: {
          from: 'problems',
          localField: 'problemId',
          foreignField: '_id',
          as: 'problem',
        },
      },
      { $unwind: '$problem' },
      {
        $group: {
          _id: '$problem.subCategory',
          solved: {
            $sum: { $cond: ['$isDone', 1, 0] },
          },
          totalSolves: { $sum: '$solveCount' },
        },
      },
      { $sort: { solved: -1 } },
      { $limit: 5 },
    ]);

    return NextResponse.json({
      success: true,
      stats: {
        totalProblems,
        solvedProblems,
        totalSolveCount,
        problemsWithNotes,
        completionPercentage: totalProblems > 0 ? ((solvedProblems / totalProblems) * 100).toFixed(1) : 0,
        categoryStats,
      },
    });
  } catch (error: any) {
    console.error('Get stats error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch statistics' },
      { status: 500 }
    );
  }
}

