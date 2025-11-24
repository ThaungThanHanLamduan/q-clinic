/**
 * Staff Dashboard
 * View all appointments and manage their status
 */

'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { appointmentsAPI } from '@/lib/api';
import {
  Alert,
  Button,
  Card,
  LoadingSpinner,
  StatusBadge,
} from '@/components/UI';
import { Appointment } from '@/types';

export default function StaffDashboard() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const router = useRouter();

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [processingId, setProcessingId] = useState<string | null>(null);

  // Redirect if not authenticated or not staff/admin
  useEffect(() => {
    if (
      !authLoading &&
      (!isAuthenticated || (user?.role !== 'staff' && user?.role !== 'admin'))
    ) {
      router.push('/login');
    }
  }, [authLoading, isAuthenticated, user, router]);

  // Load appointments
  useEffect(() => {
    if (
      isAuthenticated &&
      (user?.role === 'staff' || user?.role === 'admin')
    ) {
      loadAppointments();
    }
  }, [isAuthenticated, user]);

  const loadAppointments = async () => {
    try {
      const response = await appointmentsAPI.getAll();
      if (response.success) {
        setAppointments(response.data);
      }
    } catch (error) {
      console.error('Failed to load appointments:', error);
      setErrorMessage('Failed to load appointments');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (
    id: string,
    status: 'pending' | 'in-progress' | 'completed'
  ) => {
    setProcessingId(id);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const response = await appointmentsAPI.updateStatus(id, status);
      if (response.success) {
        setSuccessMessage(`Status updated to ${status}`);
        loadAppointments();
      } else {
        setErrorMessage(response.error || 'Failed to update status');
      }
    } catch (err: any) {
      setErrorMessage(
        err.response?.data?.error || 'Failed to update status'
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this appointment?')) {
      return;
    }

    setProcessingId(id);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const response = await appointmentsAPI.delete(id);
      if (response.success) {
        setSuccessMessage('Appointment deleted successfully');
        loadAppointments();
      } else {
        setErrorMessage(response.error || 'Failed to delete appointment');
      }
    } catch (err: any) {
      setErrorMessage(
        err.response?.data?.error || 'Failed to delete appointment'
      );
    } finally {
      setProcessingId(null);
    }
  };

  if (authLoading || !isAuthenticated) {
    return <LoadingSpinner />;
  }

  const pendingCount = appointments.filter((a) => a.status === 'pending').length;
  const inProgressCount = appointments.filter(
    (a) => a.status === 'in-progress'
  ).length;
  const completedCount = appointments.filter(
    (a) => a.status === 'completed'
  ).length;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Staff Dashboard
          </h1>
          <p className="text-gray-600 mt-2">
            Manage clinic appointments and queue
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="text-center bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="text-4xl font-bold text-blue-600">
              {appointments.length}
            </div>
            <div className="text-sm text-gray-600 mt-2">Total Appointments</div>
          </Card>
          <Card className="text-center bg-gradient-to-br from-yellow-50 to-yellow-100">
            <div className="text-4xl font-bold text-yellow-600">
              {pendingCount}
            </div>
            <div className="text-sm text-gray-600 mt-2">Pending</div>
          </Card>
          <Card className="text-center bg-gradient-to-br from-purple-50 to-purple-100">
            <div className="text-4xl font-bold text-purple-600">
              {inProgressCount}
            </div>
            <div className="text-sm text-gray-600 mt-2">In Progress</div>
          </Card>
          <Card className="text-center bg-gradient-to-br from-green-50 to-green-100">
            <div className="text-4xl font-bold text-green-600">
              {completedCount}
            </div>
            <div className="text-sm text-gray-600 mt-2">Completed</div>
          </Card>
        </div>

        {/* Alerts */}
        {successMessage && (
          <Alert
            type="success"
            message={successMessage}
            onClose={() => setSuccessMessage('')}
          />
        )}
        {errorMessage && (
          <Alert
            type="error"
            message={errorMessage}
            onClose={() => setErrorMessage('')}
          />
        )}

        {/* Appointments Table */}
        <Card>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold text-gray-800">
              Queue Management
            </h2>
            <Button
              onClick={loadAppointments}
              variant="secondary"
              className="text-sm"
            >
              🔄 Refresh
            </Button>
          </div>

          {isLoading ? (
            <LoadingSpinner text="Loading appointments..." />
          ) : appointments.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <svg
                className="mx-auto h-16 w-16 text-gray-400 mb-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
              <p className="text-lg font-medium">No appointments found</p>
              <p className="text-sm mt-2">Appointments will appear here</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b-2 border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                      Queue #
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                      Patient
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                      Phone
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                      Reason
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                      Time
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {appointments.map((appointment, index) => (
                    <tr
                      key={appointment.id}
                      className="hover:bg-gray-50 transition"
                    >
                      <td className="px-4 py-4 text-sm font-medium text-gray-900">
                        #{appointments.length - index}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-900">
                        {appointment.patient_name}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600">
                        {appointment.phone}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600 max-w-xs truncate">
                        {appointment.reason}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600">
                        {new Date(appointment.timestamp).toLocaleTimeString()}
                      </td>
                      <td className="px-4 py-4">
                        <StatusBadge status={appointment.status} />
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex space-x-2">
                          {appointment.status === 'pending' && (
                            <button
                              onClick={() =>
                                handleStatusChange(
                                  appointment.id,
                                  'in-progress'
                                )
                              }
                              disabled={processingId === appointment.id}
                              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs font-medium transition disabled:opacity-50"
                            >
                              Start
                            </button>
                          )}
                          {appointment.status === 'in-progress' && (
                            <button
                              onClick={() =>
                                handleStatusChange(appointment.id, 'completed')
                              }
                              disabled={processingId === appointment.id}
                              className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-xs font-medium transition disabled:opacity-50"
                            >
                              Complete
                            </button>
                          )}
                          <button
                            onClick={() => handleDelete(appointment.id)}
                            disabled={processingId === appointment.id}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs font-medium transition disabled:opacity-50"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
