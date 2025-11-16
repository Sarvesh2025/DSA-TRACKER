import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import UserProgress from '@/models/UserProgress';
import Problem from '@/models/Problem';
import { getAuthUser } from '@/middleware/auth';

export async function POST(request: NextRequest) {
  try {
    const authUser = getAuthUser(request);
    
    if (!authUser) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await connectDB();

    const { problemId } = await request.json();

    if (!problemId) {
      return NextResponse.json(
        { error: 'Problem ID is required' },
        { status: 400 }
      );
    }

    // Verify problem exists
    const problem = await Problem.findById(problemId);
    if (!problem) {
      return NextResponse.json(
        { error: 'Problem not found' },
        { status: 404 }
      );
    }

    // Increment solve count
    const progress = await UserProgress.findOneAndUpdate(
      {
        userId: authUser.userId,
        problemId,
      },
      {
        $inc: { solveCount: 1 },
        $set: { lastSolvedAt: new Date() },
        $setOnInsert: {
          userId: authUser.userId,
          problemId,
          isDone: false,
          notes: '',
        },
      },
      {
        upsert: true,
        new: true,
      }
    );

    return NextResponse.json({
      success: true,
      progress,
    });
  } catch (error: any) {
    console.error('Increment solve count error:', error);
    return NextResponse.json(
      { error: 'Failed to increment solve count' },
      { status: 500 }
    );
  }
}

