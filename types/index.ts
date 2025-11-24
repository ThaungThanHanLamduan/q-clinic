/**
 * Type Definitions
 * Defines data structures for users, appointments, and API responses
 */

// User roles in the system
export type UserRole = 'patient' | 'staff' | 'admin';

// Appointment status states
export type AppointmentStatus = 'pending' | 'in-progress' | 'completed';

// User entity
export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  phone?: string;
  role: UserRole;
  created_at: string;
}

// Appointment entity
export interface Appointment {
  id: string;
  patient_name: string;
  phone: string;
  reason: string;
  status: AppointmentStatus;
  timestamp: string;
  created_by: string; // User ID who created the appointment
}

// API Response wrapper
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// JWT Payload
export interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
}

// Request body types
export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  phone?: string;
  role: UserRole;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface CreateAppointmentRequest {
  patient_name: string;
  phone: string;
  reason: string;
}

export interface UpdateStatusRequest {
  status: AppointmentStatus;
}
