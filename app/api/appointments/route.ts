/**
 * Appointments API Routes
 * POST /api/appointments - Create new appointment (Patient, Staff, Admin)
 * GET /api/appointments - Get appointments list (filtered by role)
 */

import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { requireAuth } from '@/lib/middleware';
import { CreateAppointmentRequest, ApiResponse } from '@/types';

/**
 * POST /api/appointments
 * Create a new appointment
 * Accessible by: Patient, Staff, Admin
 */
export async function POST(request: NextRequest) {
  try {
    // Authenticate user
    const authResult = requireAuth(request);
    if ('error' in authResult) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: authResult.error },
        { status: authResult.status }
      );
    }

    const { user } = authResult;

    // Parse request body
    const body: CreateAppointmentRequest = await request.json();
    const { patient_name, phone, reason } = body;

    // Validate required fields
    if (!patient_name || !phone || !reason) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Missing required fields: patient_name, phone, and reason are required',
        },
        { status: 400 }
      );
    }

    // Create appointment in database
    const { data: appointment, error } = await supabase
      .from('appointments')
      .insert({
        patient_name,
        phone,
        reason,
        status: 'pending',
        timestamp: new Date().toISOString(),
        created_by: user.userId,
      })
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Failed to create appointment',
        },
        { status: 500 }
      );
    }

    return NextResponse.json<ApiResponse>(
      {
        success: true,
        data: appointment,
        message: 'Appointment created successfully',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create appointment error:', error);
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/appointments
 * Get list of appointments
 * - Patients: see only their own appointments
 * - Staff & Admin: see all appointments
 */
export async function GET(request: NextRequest) {
  try {
    // Authenticate user
    const authResult = requireAuth(request);
    if ('error' in authResult) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: authResult.error },
        { status: authResult.status }
      );
    }

    const { user } = authResult;

    // Build query based on role
    let query = supabase
      .from('appointments')
      .select('*')
      .order('timestamp', { ascending: false });

    // Patients can only see their own appointments
    if (user.role === 'patient') {
      query = query.eq('created_by', user.userId);
    }
    // Staff and Admin can see all appointments

    const { data: appointments, error } = await query;

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Failed to fetch appointments',
        },
        { status: 500 }
      );
    }

    return NextResponse.json<ApiResponse>(
      {
        success: true,
        data: appointments,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get appointments error:', error);
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
