/**
 * Privacy Notice Component
 * PDPA-compliant privacy notice for clinic queue booking
 */

'use client';

export function PrivacyNotice() {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-gray-700">
      <h3 className="font-semibold text-blue-900 mb-2">📋 Privacy Notice</h3>
      <p className="leading-relaxed">
        We collect your personal data (name, phone number, and reason for visit) to register your queue position, 
        contact you when it's your turn, and manage our clinic operations efficiently. Your information will only 
        be retained for the duration of your booking and appointment process. By submitting this form, you consent 
        to our data collection, and you may request deletion of your data at any time by contacting our clinic staff.
      </p>
    </div>
  );
}
