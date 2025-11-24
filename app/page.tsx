/**
 * Home/Landing Page
 * Introduction to Q-Clinic with role-based navigation
 */

'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

export default function Home() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to <span className="text-blue-600">Q-Clinic</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Modern clinic queue management system for seamless appointment scheduling and efficient patient care
          </p>
          
          {isAuthenticated && user ? (
            <Link
              href={`/${user.role}`}
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-lg"
            >
              Go to Dashboard →
            </Link>
          ) : (
            <div className="flex justify-center gap-4">
              <Link
                href="/login"
                className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-lg"
              >
                Get Started
              </Link>
              <a
                href="#features"
                className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition shadow-lg border-2 border-blue-600"
              >
                Learn More
              </a>
            </div>
          )}
        </div>

        {/* Features Section */}
        <div id="features" className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="text-4xl mb-4">👥</div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-3">
              For Patients
            </h3>
            <p className="text-gray-600 mb-4">
              Book appointments easily, track your queue position, and receive real-time status updates
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>✓ Quick appointment booking</li>
              <li>✓ Real-time queue status</li>
              <li>✓ Appointment history</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="text-4xl mb-4">🏥</div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-3">
              For Staff
            </h3>
            <p className="text-gray-600 mb-4">
              Manage patient queue efficiently with intuitive controls and status management
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>✓ View all appointments</li>
              <li>✓ Update appointment status</li>
              <li>✓ Queue management tools</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="text-4xl mb-4">⚙️</div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-3">
              For Admins
            </h3>
            <p className="text-gray-600 mb-4">
              Complete system overview with user management and comprehensive analytics
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>✓ User profile management</li>
              <li>✓ System statistics</li>
              <li>✓ Full appointment overview</li>
            </ul>
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-xl shadow-lg p-12 mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">
                Sign In
              </h4>
              <p className="text-gray-600">
                Create an account or login with your credentials
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">
                Book Appointment
              </h4>
              <p className="text-gray-600">
                Fill in your details and reason for visit
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">
                Track Status
              </h4>
              <p className="text-gray-600">
                Monitor your queue position and appointment status
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        {!isAuthenticated && (
          <div className="text-center bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg p-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-blue-100 mb-8 text-lg">
              Join Q-Clinic today and experience modern healthcare management
            </p>
            <Link
              href="/login"
              className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition shadow-lg"
            >
              Login Now
            </Link>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2025 Q-Clinic. Modern queue management for modern healthcare.
          </p>
        </div>
      </footer>
    </div>
  );
}
