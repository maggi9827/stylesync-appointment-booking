import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { apiClient } from '../../api/client';

export default function ConfirmBooking() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await apiClient.post('/appointments', {
        serviceId: searchParams.get('serviceId'),
        staffId: searchParams.get('staffId'),
        startTime: searchParams.get('startTime'),
        sessionId: searchParams.get('sessionId'),
        customerName: form.name,
        customerEmail: form.email,
        customerPhone: form.phone
      });
      navigate('/success');
    } catch (err) {
      console.error(err);
      alert('Failed to book appointment.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto py-12 px-6">
      <h2 className="text-2xl font-bold mb-6">Your Details</h2>
      <div className="bg-blue-50 p-4 rounded-md mb-6 text-sm text-blue-800">
        Booking for: {new Date(searchParams.get('startTime')).toLocaleString([], {dateStyle: 'full', timeStyle: 'short'})}
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Full Name</label>
          <input required type="text" className="mt-1 block w-full p-2 border border-gray-300 rounded" 
                 value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Email Address</label>
          <input required type="email" className="mt-1 block w-full p-2 border border-gray-300 rounded" 
                 value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Phone Number</label>
          <input required type="tel" className="mt-1 block w-full p-2 border border-gray-300 rounded" 
                 value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
        </div>
        <button disabled={loading} type="submit" 
                className="w-full bg-indigo-600 text-white font-bold py-3 rounded hover:bg-indigo-700 transition">
          {loading ? 'Confirming...' : 'Confirm Booking'}
        </button>
      </form>
    </div>
  );
}
