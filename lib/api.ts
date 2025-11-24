/**
 * API Service
 * Centralized API calls using Axios with authentication
 */

import axios from 'axios';
import { AppointmentStatus } from '@/types';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Authentication API
export const authAPI = {
  register: async (data: {
    email: string;
    password: string;
    name: string;
    phone?: string;
    role: 'patient' | 'staff' | 'admin';
  }) => {
    const response = await api.post('/api/register', data);
    return response.data;
  },

  login: async (email: string, password: string) => {
    const response = await api.post('/api/login', { email, password });
    return response.data;
  },
};

// Appointments API
export const appointmentsAPI = {
  create: async (data: {
    patient_name: string;
    phone: string;
    reason: string;
  }) => {
    const response = await api.post('/api/appointments', data);
    return response.data;
  },

  getAll: async () => {
    const response = await api.get('/api/appointments');
    return response.data;
  },

  updateStatus: async (id: string, status: AppointmentStatus) => {
    const response = await api.patch(`/api/appointments/${id}/status`, {
      status,
    });
    return response.data;
  },

  delete: async (id: string) => {
    const response = await api.delete(`/api/appointments/${id}`);
    return response.data;
  },
};

// Admin API
export const adminAPI = {
  getProfiles: async (role?: 'patient' | 'staff' | 'admin') => {
    const params = role ? { role } : {};
    const response = await api.get('/api/admin/profiles', { params });
    return response.data;
  },
};

export default api;
