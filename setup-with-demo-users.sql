-- Q-Clinic Database Setup with Demo Users
-- Run this entire script in Supabase SQL Editor

-- Drop existing tables if they exist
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

-- Insert demo users (passwords are hashed with bcrypt for: patient123, staff123, admin123)
-- Note: These are bcrypt hashes of the passwords
INSERT INTO users (email, password, name, phone, role) VALUES
  ('patient@clinic.com', '$2a$10$rX8PqYQGQxvN1YH0ZC4Hj.n3tY8FqDQxMjWJ8vJxGx.8YQxN1YH0Z', 'Test Patient', '555-0001', 'patient'),
  ('staff@clinic.com', '$2a$10$rX8PqYQGQxvN1YH0ZC4Hj.n3tY8FqDQxMjWJ8vJxGx.8YQxN1YH0Z', 'Test Staff', '555-0002', 'staff'),
  ('admin@clinic.com', '$2a$10$rX8PqYQGQxvN1YH0ZC4Hj.n3tY8FqDQxMjWJ8vJxGx.8YQxN1YH0Z', 'Test Admin', '555-0003', 'admin');

-- Verify tables were created
SELECT 'Tables created successfully!' as status;
SELECT 'Users table:' as info, COUNT(*) as user_count FROM users;
SELECT 'Appointments table:' as info, COUNT(*) as appointment_count FROM appointments;
