-- Clinic Queue Management System - Database Schema
-- Run this SQL in your Supabase SQL Editor

-- Drop existing tables if they exist (be careful in production!)
DROP TABLE IF EXISTS appointments CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Create users table
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  role VARCHAR(20) NOT NULL CHECK (role IN ('patient', 'staff', 'admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create appointments table
CREATE TABLE appointments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_name VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  reason TEXT NOT NULL,
  status VARCHAR(20) NOT NULL CHECK (status IN ('pending', 'in-progress', 'completed')),
  timestamp TIMESTAMP WITH TIME ZONE NOT NULL,
  created_by UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_appointments_status ON appointments(status);
CREATE INDEX idx_appointments_created_by ON appointments(created_by);
CREATE INDEX idx_appointments_timestamp ON appointments(timestamp DESC);

-- Add comments for documentation
COMMENT ON TABLE users IS 'Stores user accounts with role-based access (patient, staff, admin)';
COMMENT ON TABLE appointments IS 'Stores appointment/queue information';

COMMENT ON COLUMN users.role IS 'User role: patient, staff, or admin';
COMMENT ON COLUMN appointments.status IS 'Appointment status: pending, in-progress, or completed';
COMMENT ON COLUMN appointments.timestamp IS 'When the appointment is scheduled';
COMMENT ON COLUMN appointments.created_by IS 'User ID who created the appointment';

-- Enable Row Level Security (RLS) - Optional but recommended
-- ALTER TABLE users ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Note: Since we're using the anon key and handling auth with JWT in the API,
-- we don't need to set up RLS policies. The API layer handles all authorization.
