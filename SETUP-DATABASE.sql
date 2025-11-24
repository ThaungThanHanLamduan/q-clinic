-- Q-Clinic Complete Database Setup
-- Copy this ENTIRE script and run it in Supabase SQL Editor
-- This will create tables and insert demo users

-- Step 1: Drop existing tables if they exist
DROP TABLE IF EXISTS appointments CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Step 2: Create users table
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  role VARCHAR(20) NOT NULL CHECK (role IN ('patient', 'staff', 'admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Step 3: Create appointments table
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

-- Step 4: Create indexes for better query performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_appointments_status ON appointments(status);
CREATE INDEX idx_appointments_created_by ON appointments(created_by);
CREATE INDEX idx_appointments_timestamp ON appointments(timestamp DESC);

-- Step 5: Insert demo users with hashed passwords
INSERT INTO users (email, password, name, phone, role) VALUES
  ('patient@clinic.com', '$2b$10$oZO2sNQNHtd3l3OL26R49e2oXwcuOh/usZtrH.3vk1eoTtfjwaTJK', 'Test Patient', '555-0001', 'patient'),
  ('staff@clinic.com', '$2b$10$.ag781Xaa5dE0yypR82Fo.blXE48Cy27D0XiUz41QH.owGboAok.a', 'Test Staff', '555-0002', 'staff'),
  ('admin@clinic.com', '$2b$10$ba2s.kKc02vgaN2gnhzTFO6lLZ2Cx6oR.SbRotAF3FFr8fFq7fp7W', 'Test Admin', '555-0003', 'admin');

-- Step 6: Verify setup
SELECT 'Setup completed successfully!' as status;
SELECT 'Total users created:' as info, COUNT(*) as count FROM users;
SELECT email, name, role FROM users ORDER BY role;
