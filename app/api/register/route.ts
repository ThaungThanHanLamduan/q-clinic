/**
 * User Registration API Route
 * POST /api/register
 * Creates a new user account (patient, staff, or admin)
 */

import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { hashPassword, generateToken } from '@/lib/auth';
import { RegisterRequest, ApiResponse } from '@/types';

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body: RegisterRequest = await request.json();
    const { email, password, name, phone, role } = body;

    // Validate required fields
    if (!email || !password || !name || !role) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Missing required fields: email, password, name, and role are required',
        },
        { status: 400 }
      );
    }

    // Validate role
    if (!['patient', 'staff', 'admin'].includes(role)) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Invalid role. Must be patient, staff, or admin',
        },
        { status: 400 }
      );
    }

    // Check if user already exists
    const { data: existingUser } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .single();

    if (existingUser) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'User with this email already exists',
        },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user in database
    const { data: newUser, error } = await supabase
      .from('users')
      .insert({
        email,
        password: hashedPassword,
        name,
        phone: phone || null,
        role,
      })
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Failed to create user',
        },
        { status: 500 }
      );
    }

    // Generate JWT token
    const token = generateToken({
      userId: newUser.id,
      email: newUser.email,
      role: newUser.role,
    });

    // Return success response with token and user data
    return NextResponse.json<ApiResponse>(
      {
        success: true,
        data: {
          token,
          user: {
            id: newUser.id,
            email: newUser.email,
            name: newUser.name,
            phone: newUser.phone,
            role: newUser.role,
          },
        },
        message: 'User registered successfully',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
