/**
 * Patient Dashboard
 * Create appointments and view their status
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
  InputField,
  TextAreaField,
  LoadingSpinner,
  StatusBadge,
} from '@/components/UI';
import { PrivacyNotice } from '@/components/PrivacyNotice';
import { Appointment } from '@/types';

export default function PatientDashboard() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const router = useRouter();

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [reason, setReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoadingAppointments, setIsLoadingAppointments] = useState(true);

  // Redirect if not authenticated or not a patient
  useEffect(() => {
    if (!authLoading && (!isAuthenticated || user?.role !== 'patient')) {
      router.push('/login');
    }
  }, [authLoading, isAuthenticated, user, router]);

  // Load user's appointments
  useEffect(() => {
    if (isAuthenticated && user?.role === 'patient') {
      loadAppointments();
      // Pre-fill name and phone from user data
      if (user.name) setPatientName(user.name);
      if (user.phone) setPhone(user.phone);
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
    } finally {
      setIsLoadingAppointments(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    setIsSubmitting(true);

    try {
      const response = await appointmentsAPI.create({
        patient_name: patientName,
        phone,
        reason,
      });

      if (response.success) {
        setSuccessMessage(
          'Appointment created successfully! You are in the queue.'
        );
        setReason(''); // Clear only the reason field
        loadAppointments(); // Refresh appointments list
      } else {
        setErrorMessage(response.error || 'Failed to create appointment');
      }
    } catch (err: any) {
      setErrorMessage(
        err.response?.data?.error ||
          'Failed to create appointment. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (authLoading || !isAuthenticated) {
    return <LoadingSpinner />;
  }

  const pendingCount = appointments.filter((a) => a.status === 'pending').length;
  const inProgressCount = appointments.filter(
    (a) => a.status === 'in-progress'
  ).length;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Patient Dashboard
          </h1>
          <p className="text-gray-600 mt-2">
            Book your appointment and track your queue status
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Appointment Form */}
          <div>
            <Card>
              <h2 className="text-2xl font-semibold mb-6 text-gray-800">
                Book Appointment
              </h2>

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

              <form onSubmit={handleSubmit}>
                <InputField
                  label="Patient Name"
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                />

                <InputField
                  label="Phone Number"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g., 555-1234"
                  required
                />

                <TextAreaField
                  label="Reason for Visit"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Please describe your symptoms or reason for appointment"
                  rows={4}
                  required
                />

                <PrivacyNotice />

                <Button
                  type="submit"
                  variant="primary"
                  isLoading={isSubmitting}
                  className="w-full mt-4"
                >
                  Book Appointment
                </Button>
              </form>
            </Card>

            {/* Queue Status Summary */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <Card className="text-center bg-yellow-50">
                <div className="text-3xl font-bold text-yellow-600">
                  {pendingCount}
                </div>
                <div className="text-sm text-gray-600 mt-1">Waiting</div>
              </Card>
              <Card className="text-center bg-blue-50">
                <div className="text-3xl font-bold text-blue-600">
                  {inProgressCount}
                </div>
                <div className="text-sm text-gray-600 mt-1">In Progress</div>
              </Card>
            </div>
          </div>

          {/* My Appointments */}
          <div>
            <Card>
              <h2 className="text-2xl font-semibold mb-6 text-gray-800">
                My Appointments
              </h2>

              {isLoadingAppointments ? (
                <LoadingSpinner text="Loading your appointments..." />
              ) : appointments.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-400 mb-4"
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
                  <p>No appointments yet</p>
                  <p className="text-sm mt-2">
                    Create your first appointment using the form
                  </p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[600px] overflow-y-auto">
                  {appointments.map((appointment, index) => (
                    <div
                      key={appointment.id}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            Queue #{appointments.length - index}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {new Date(appointment.timestamp).toLocaleString()}
                          </p>
                        </div>
                        <StatusBadge status={appointment.status} />
                      </div>
                      <div className="space-y-1 text-sm">
                        <p>
                          <span className="font-medium text-gray-700">
                            Patient:
                          </span>{' '}
                          {appointment.patient_name}
                        </p>
                        <p>
                          <span className="font-medium text-gray-700">
                            Phone:
                          </span>{' '}
                          {appointment.phone}
                        </p>
                        <p>
                          <span className="font-medium text-gray-700">
                            Reason:
                          </span>{' '}
                          {appointment.reason}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
