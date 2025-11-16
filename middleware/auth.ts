import { NextRequest } from 'next/server';
import { verifyToken } from '@/lib/auth';

export function getAuthUser(request: NextRequest): { userId: string } | null {
  const token = request.headers.get('authorization')?.replace('Bearer ', '') ||
                request.cookies.get('token')?.value;

  if (!token) {
    return null;
  }

  return verifyToken(token);
}

export function requireAuth(request: NextRequest): { userId: string } {
  const user = getAuthUser(request);
  
  if (!user) {
    throw new Error('Unauthorized');
  }

  return user;
}

