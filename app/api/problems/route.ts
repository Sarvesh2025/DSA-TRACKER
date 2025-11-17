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

    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const subCategory = searchParams.get('subCategory');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');

    // Build query
    let query: any = {};
    
    if (category && category !== 'all') {
      query.mainCategory = category;
    }
    
    if (subCategory && subCategory !== 'all') {
      query.subCategory = subCategory;
    }
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { subCategory: { $regex: search, $options: 'i' } },
      ];
    }

    // Get problems with pagination
    const skip = (page - 1) * limit;
    const problems = await Problem.find(query)
      .sort({ createdAt: 1 })
      .limit(limit)
      .skip(skip)
      .lean();

    const total = await Problem.countDocuments(query);

    // Get user progress for these problems
    const problemIds = problems.map(p => p._id);
    const progressData = await UserProgress.find({
      userId: authUser.userId,
      problemId: { $in: problemIds },
    }).lean();

    // Create a map of problemId -> progress
    const progressMap = new Map();
    progressData.forEach(p => {
      progressMap.set(p.problemId.toString(), p);
    });

    // Merge problems with progress
    const problemsWithProgress = problems.map((problem: any) => {
      const progress = progressMap.get(problem._id.toString());
      return {
        ...problem,
        progress: progress ? {
          solveCount: progress.solveCount,
          isDone: progress.isDone,
          notes: progress.notes,
          lastSolvedAt: progress.lastSolvedAt,
        } : {
          solveCount: 0,
          isDone: false,
          notes: '',
          lastSolvedAt: null,
        },
      };
    });

    return NextResponse.json({
      success: true,
      problems: problemsWithProgress,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error: any) {
    console.error('Get problems error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch problems' },
      { status: 500 }
    );
  }
}

