/**
 * Authentication Middleware
 * Handles JWT verification and role-based access control
 */

import { NextRequest } from 'next/server';
import { verifyToken } from './auth';
import { UserRole } from '@/types';

/**
 * Extract JWT token from Authorization header
 */
export function extractToken(request: NextRequest): string | null {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.substring(7); // Remove 'Bearer ' prefix
}

/**
 * Verify JWT token and return user data
 */
export function authenticateRequest(request: NextRequest): {
  userId: string;
  email: string;
  role: UserRole;
} | null {
  const token = extractToken(request);
  if (!token) {
    return null;
  }

  const decoded = verifyToken(token);
  return decoded;
}

/**
 * Check if user has required role(s)
 */
export function hasRole(
  userRole: UserRole,
  allowedRoles: UserRole[]
): boolean {
  return allowedRoles.includes(userRole);
}

/**
 * Middleware to require authentication
 */
export function requireAuth(request: NextRequest) {
  const user = authenticateRequest(request);
  if (!user) {
    return {
      error: 'Unauthorized. Please provide a valid token.',
      status: 401,
    };
  }
  return { user };
}

/**
 * Middleware to require specific role(s)
 */
export function requireRole(request: NextRequest, allowedRoles: UserRole[]) {
  const authResult = requireAuth(request);
  if ('error' in authResult) {
    return authResult;
  }

  if (!hasRole(authResult.user.role, allowedRoles)) {
    return {
      error: 'Forbidden. You do not have permission to access this resource.',
      status: 403,
    };
  }

  return { user: authResult.user };
}
