/**
 * Delete Appointment API Route
 * DELETE /api/appointments/:id
 * Delete an appointment (Staff and Admin only)
 */

import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { requireRole } from '@/lib/middleware';
import { ApiResponse } from '@/types';

export async function DELETE(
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

    // Delete appointment
    const { error } = await supabase
      .from('appointments')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Failed to delete appointment',
        },
        { status: 500 }
      );
    }

    return NextResponse.json<ApiResponse>(
      {
        success: true,
        message: 'Appointment deleted successfully',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Delete appointment error:', error);
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
