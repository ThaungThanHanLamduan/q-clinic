/**
 * Update Appointment Status API Route
 * PATCH /api/appointments/:id/status
 * Update appointment status (Staff and Admin only)
 */

import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { requireRole } from '@/lib/middleware';
import { UpdateStatusRequest, ApiResponse } from '@/types';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Require staff or admin role
    const authResult = requireRole(request, ['staff', 'admin']);
    if ('error' in authResult) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: authResult.error },
        { status: authResult.status }
      );
    }

    const { id } = await params;

    // Parse request body
    const body: UpdateStatusRequest = await request.json();
    const { status } = body;

    // Validate status field
    if (!status) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Status is required',
        },
        { status: 400 }
      );
    }

    // Validate status value
    if (!['pending', 'in-progress', 'completed'].includes(status)) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Invalid status. Must be pending, in-progress, or completed',
        },
        { status: 400 }
      );
    }

    // Check if appointment exists
    const { data: existingAppointment } = await supabase
      .from('appointments')
      .select('id')
      .eq('id', id)
      .single();

    if (!existingAppointment) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Appointment not found',
        },
        { status: 404 }
      );
    }

    // Update appointment status
    const { data: updatedAppointment, error } = await supabase
      .from('appointments')
      .update({ status })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Failed to update appointment status',
        },
        { status: 500 }
      );
    }

    return NextResponse.json<ApiResponse>(
      {
        success: true,
        data: updatedAppointment,
        message: 'Appointment status updated successfully',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Update status error:', error);
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
