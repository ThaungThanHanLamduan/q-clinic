/**
 * Admin Profiles API Route
 * GET /api/admin/profiles
 * View all user profiles (Admin only)
 */

import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { requireRole } from '@/lib/middleware';
import { ApiResponse } from '@/types';

export async function GET(request: NextRequest) {
  try {
    // Require admin role only
    const authResult = requireRole(request, ['admin']);
    if ('error' in authResult) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: authResult.error },
        { status: authResult.status }
      );
    }

    // Get role filter from query params (optional)
    const { searchParams } = new URL(request.url);
    const roleFilter = searchParams.get('role');

    // Build query
    let query = supabase
      .from('users')
      .select('id, email, name, phone, role, created_at')
      .order('created_at', { ascending: false });

    // Filter by role if specified
    if (roleFilter && ['patient', 'staff', 'admin'].includes(roleFilter)) {
      query = query.eq('role', roleFilter);
    }

    const { data: users, error } = await query;

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Failed to fetch user profiles',
        },
        { status: 500 }
      );
    }

    // Group users by role for better organization
    const groupedUsers = {
      patients: users.filter((u) => u.role === 'patient'),
      staff: users.filter((u) => u.role === 'staff'),
      admins: users.filter((u) => u.role === 'admin'),
    };

    return NextResponse.json<ApiResponse>(
      {
        success: true,
        data: {
          all: users,
          grouped: groupedUsers,
          total: users.length,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get profiles error:', error);
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
