import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

export default function SuccessBooking() {
  return (
    <div className="max-w-md mx-auto py-20 px-6 text-center">
      <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h2>
      <p className="text-gray-600 mb-8">Your appointment has been successfully scheduled. We look forward to seeing you!</p>
      <Link to="/" className="text-indigo-600 font-medium hover:underline">
        Return to Home
      </Link>
    </div>
  );
}
