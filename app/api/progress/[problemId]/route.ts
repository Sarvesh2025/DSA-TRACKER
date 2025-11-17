import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import UserProgress from '@/models/UserProgress';
import Problem from '@/models/Problem';
import { getAuthUser } from '@/middleware/auth';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ problemId: string }> }
) {
  try {
    const authUser = getAuthUser(request);
    
    if (!authUser) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await connectDB();
    
    const { problemId } = await params;

    const progress = await UserProgress.findOne({
      userId: authUser.userId,
      problemId: problemId,
    }).lean();

    return NextResponse.json({
      success: true,
      progress: progress || {
        solveCount: 0,
        isDone: false,
        notes: '',
        lastSolvedAt: null,
      },
    });
  } catch (error: any) {
    console.error('Get progress error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch progress' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ problemId: string }> }
) {
  try {
    const authUser = getAuthUser(request);
    
    if (!authUser) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await connectDB();
    
    const { problemId } = await params;

    const { solveCount, isDone, notes } = await request.json();

    // Verify problem exists
    const problem = await Problem.findById(problemId);
    if (!problem) {
      return NextResponse.json(
        { error: 'Problem not found' },
        { status: 404 }
      );
    }

    // Update or create progress
    const updateData: any = {};
    
    if (typeof solveCount === 'number') {
      updateData.solveCount = Math.max(0, solveCount);
      updateData.lastSolvedAt = new Date();
    }
    
    if (typeof isDone === 'boolean') {
      updateData.isDone = isDone;
    }
    
    if (typeof notes === 'string') {
      updateData.notes = notes.substring(0, 2000); // Limit to 2000 chars
    }

    const progress = await UserProgress.findOneAndUpdate(
      {
        userId: authUser.userId,
        problemId: problemId,
      },
      {
        $set: updateData,
        $setOnInsert: {
          userId: authUser.userId,
          problemId: problemId,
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
    console.error('Update progress error:', error);
    return NextResponse.json(
      { error: 'Failed to update progress' },
      { status: 500 }
    );
  }
}

