import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Problem from '@/models/Problem';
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

    // Get unique categories
    const categories = await Problem.aggregate([
      {
        $group: {
          _id: {
            main: '$mainCategory',
            sub: '$subCategory',
          },
          count: { $sum: 1 },
        },
      },
      {
        $group: {
          _id: '$_id.main',
          subCategories: {
            $push: {
              name: '$_id.sub',
              count: '$count',
            },
          },
          totalCount: { $sum: '$count' },
        },
      },
      {
        $project: {
          _id: 0,
          name: '$_id',
          subCategories: 1,
          count: '$totalCount',
        },
      },
      {
        $sort: { name: 1 },
      },
    ]);

    return NextResponse.json({
      success: true,
      categories,
    });
  } catch (error: any) {
    console.error('Get categories error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}

