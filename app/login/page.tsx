/**
 * Login Page
 * Allows users to authenticate with email and password
 */

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { authAPI } from '@/lib/api';
import { Alert, Button, Card, InputField } from '@/components/UI';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await authAPI.login(email, password);

      if (response.success) {
        login(response.data.token, response.data.user);
      } else {
        setError(response.error || 'Login failed');
      }
    } catch (err: any) {
      setError(
        err.response?.data?.error || 'Failed to login. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-600">Sign in to access your dashboard</p>
        </div>

        <Card>
          <form onSubmit={handleSubmit}>
            {error && <Alert type="error" message={error} onClose={() => setError('')} />}

            <InputField
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              autoComplete="email"
            />

            <InputField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              autoComplete="current-password"
            />

            <Button
              type="submit"
              variant="primary"
              isLoading={isLoading}
              className="w-full"
            >
              Sign In
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <Link
                href="/register"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Register here
              </Link>
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              Demo Accounts:
            </h3>
            <div className="space-y-2 text-xs text-gray-600">
              <div className="bg-blue-50 p-3 rounded">
                <strong>Patient:</strong> patient@clinic.com / patient123
              </div>
              <div className="bg-green-50 p-3 rounded">
                <strong>Staff:</strong> staff@clinic.com / staff123
              </div>
              <div className="bg-purple-50 p-3 rounded">
                <strong>Admin:</strong> admin@clinic.com / admin123
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
