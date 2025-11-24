/**
 * Authentication Utilities
 * Handles JWT token generation, password hashing, and verification
 */

import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

// Get JWT secret from environment
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

/**
 * Hash a plain text password
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

/**
 * Compare plain text password with hashed password
 */
export async function comparePassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

/**
 * Generate JWT token for authenticated user
 */
export function generateToken(payload: {
  userId: string;
  email: string;
  role: 'patient' | 'staff' | 'admin';
}): string {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: '7d', // Token expires in 7 days
  });
}

/**
 * Verify and decode JWT token
 */
export function verifyToken(token: string): {
  userId: string;
  email: string;
  role: 'patient' | 'staff' | 'admin';
} | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as {
      userId: string;
      email: string;
      role: 'patient' | 'staff' | 'admin';
    };
    return decoded;
  } catch (error) {
    return null;
  }
}
