/**
 * Admin Dashboard
 * View all user profiles and appointments overview
 */

'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { adminAPI, appointmentsAPI } from '@/lib/api';
import { Alert, Card, LoadingSpinner, Button, StatusBadge } from '@/components/UI';
import { Appointment } from '@/types';

interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: 'patient' | 'staff' | 'admin';
  created_at: string;
}

export default function AdminDashboard() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const router = useRouter();

  const [users, setUsers] = useState<User[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(true);
  const [isLoadingAppointments, setIsLoadingAppointments] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'appointments'>('overview');

  // Redirect if not authenticated or not admin
  useEffect(() => {
    if (!authLoading && (!isAuthenticated || user?.role !== 'admin')) {
      router.push('/login');
    }
  }, [authLoading, isAuthenticated, user, router]);

  // Load data
  useEffect(() => {
    if (isAuthenticated && user?.role === 'admin') {
      loadUsers();
      loadAppointments();
    }
  }, [isAuthenticated, user]);

  const loadUsers = async () => {
    try {
      const response = await adminAPI.getProfiles();
      if (response.success) {
        setUsers(response.data.all);
      }
    } catch (error: any) {
      setErrorMessage(error.response?.data?.error || 'Failed to load users');
    } finally {
      setIsLoadingUsers(false);
    }
  };

  const loadAppointments = async () => {
    try {
      const response = await appointmentsAPI.getAll();
      if (response.success) {
        setAppointments(response.data);
      }
    } catch (error: any) {
      setErrorMessage(error.response?.data?.error || 'Failed to load appointments');
    } finally {
      setIsLoadingAppointments(false);
    }
  };

  if (authLoading || !isAuthenticated) {
    return <LoadingSpinner />;
  }

  const patientCount = users.filter((u) => u.role === 'patient').length;
  const staffCount = users.filter((u) => u.role === 'staff').length;
  const adminCount = users.filter((u) => u.role === 'admin').length;

  const pendingAppointments = appointments.filter((a) => a.status === 'pending').length;
  const inProgressAppointments = appointments.filter((a) => a.status === 'in-progress').length;
  const completedAppointments = appointments.filter((a) => a.status === 'completed').length;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Manage users, appointments, and system overview
          </p>
        </div>

        {errorMessage && (
          <Alert
            type="error"
            message={errorMessage}
            onClose={() => setErrorMessage('')}
          />
        )}

        {/* Tab Navigation */}
        <div className="mb-6 border-b border-gray-200">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('overview')}
              className={`pb-4 px-2 font-medium transition ${
                activeTab === 'overview'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`pb-4 px-2 font-medium transition ${
                activeTab === 'users'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Users ({users.length})
            </button>
            <button
              onClick={() => setActiveTab('appointments')}
              className={`pb-4 px-2 font-medium transition ${
                activeTab === 'appointments'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Appointments ({appointments.length})
            </button>
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div>
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">
              System Overview
            </h2>
            
            {/* User Statistics */}
            <div className="mb-8">
              <h3 className="text-lg font-medium text-gray-700 mb-4">User Statistics</h3>
              <div className="grid md:grid-cols-4 gap-6">
                <Card className="text-center bg-gradient-to-br from-purple-50 to-purple-100">
                  <div className="text-4xl font-bold text-purple-600">{users.length}</div>
                  <div className="text-sm text-gray-600 mt-2">Total Users</div>
                </Card>
                <Card className="text-center bg-gradient-to-br from-blue-50 to-blue-100">
                  <div className="text-4xl font-bold text-blue-600">{patientCount}</div>
                  <div className="text-sm text-gray-600 mt-2">Patients</div>
                </Card>
                <Card className="text-center bg-gradient-to-br from-green-50 to-green-100">
                  <div className="text-4xl font-bold text-green-600">{staffCount}</div>
                  <div className="text-sm text-gray-600 mt-2">Staff</div>
                </Card>
                <Card className="text-center bg-gradient-to-br from-red-50 to-red-100">
                  <div className="text-4xl font-bold text-red-600">{adminCount}</div>
                  <div className="text-sm text-gray-600 mt-2">Admins</div>
                </Card>
              </div>
            </div>

            {/* Appointment Statistics */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-4">Appointment Statistics</h3>
              <div className="grid md:grid-cols-4 gap-6">
                <Card className="text-center bg-gradient-to-br from-indigo-50 to-indigo-100">
                  <div className="text-4xl font-bold text-indigo-600">{appointments.length}</div>
                  <div className="text-sm text-gray-600 mt-2">Total</div>
                </Card>
                <Card className="text-center bg-gradient-to-br from-yellow-50 to-yellow-100">
                  <div className="text-4xl font-bold text-yellow-600">{pendingAppointments}</div>
                  <div className="text-sm text-gray-600 mt-2">Pending</div>
                </Card>
                <Card className="text-center bg-gradient-to-br from-blue-50 to-blue-100">
                  <div className="text-4xl font-bold text-blue-600">{inProgressAppointments}</div>
                  <div className="text-sm text-gray-600 mt-2">In Progress</div>
                </Card>
                <Card className="text-center bg-gradient-to-br from-green-50 to-green-100">
                  <div className="text-4xl font-bold text-green-600">{completedAppointments}</div>
                  <div className="text-sm text-gray-600 mt-2">Completed</div>
                </Card>
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <Card>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">User Profiles</h2>
              <Button onClick={loadUsers} variant="secondary" className="text-sm">
                🔄 Refresh
              </Button>
            </div>

            {isLoadingUsers ? (
              <LoadingSpinner text="Loading users..." />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b-2 border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Name</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Email</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Phone</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Role</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Joined</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {users.map((u) => (
                      <tr key={u.id} className="hover:bg-gray-50 transition">
                        <td className="px-4 py-4 text-sm font-medium text-gray-900">{u.name}</td>
                        <td className="px-4 py-4 text-sm text-gray-600">{u.email}</td>
                        <td className="px-4 py-4 text-sm text-gray-600">{u.phone || 'N/A'}</td>
                        <td className="px-4 py-4 text-sm">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              u.role === 'admin'
                                ? 'bg-red-100 text-red-800'
                                : u.role === 'staff'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}
                          >
                            {u.role}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600">
                          {new Date(u.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        )}

        {/* Appointments Tab */}
        {activeTab === 'appointments' && (
          <Card>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">All Appointments</h2>
              <Button onClick={loadAppointments} variant="secondary" className="text-sm">
                🔄 Refresh
              </Button>
            </div>

            {isLoadingAppointments ? (
              <LoadingSpinner text="Loading appointments..." />
            ) : appointments.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <p className="text-lg font-medium">No appointments found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b-2 border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Queue #</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Patient</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Phone</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Reason</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Time</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {appointments.map((appointment, index) => (
                      <tr key={appointment.id} className="hover:bg-gray-50 transition">
                        <td className="px-4 py-4 text-sm font-medium text-gray-900">
                          #{appointments.length - index}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-900">{appointment.patient_name}</td>
                        <td className="px-4 py-4 text-sm text-gray-600">{appointment.phone}</td>
                        <td className="px-4 py-4 text-sm text-gray-600 max-w-xs truncate">
                          {appointment.reason}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600">
                          {new Date(appointment.timestamp).toLocaleString()}
                        </td>
                        <td className="px-4 py-4">
                          <StatusBadge status={appointment.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        )}
      </div>
    </div>
  );
}
