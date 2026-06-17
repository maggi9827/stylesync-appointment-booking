import { useEffect, useState } from 'react';
import { apiClient } from '../../api/client';
import { X, Search } from 'lucide-react';

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [search, setSearch] = useState('');

  const fetchAppointments = () => apiClient.get('/appointments').then(res => setAppointments(res.data));
  
  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleCancel = async (id) => {
    if (confirm('Are you sure you want to cancel this appointment?')) {
      await apiClient.delete(`/appointments/${id}`);
      fetchAppointments();
    }
  };

  const filtered = appointments.filter(a => {
    if (statusFilter !== 'ALL' && a.status !== statusFilter) return false;
    if (search && !a.customerName.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Appointments</h2>
      
      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search by customer name..." 
            className="w-full pl-10 pr-4 py-2 border rounded-lg"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select 
          className="border rounded-lg px-4 py-2 bg-white"
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
        >
          <option value="ALL">All Statuses</option>
          <option value="BOOKED">Booked</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
      </div>

      <div className="bg-white border rounded-lg shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 border-b text-gray-700">
            <tr>
              <th className="p-4">Customer</th>
              <th className="p-4">Date/Time</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(appt => (
              <tr key={appt.id} className="border-b last:border-0 hover:bg-gray-50">
                <td className="p-4">
                  <p className="font-medium text-gray-900">{appt.customerName}</p>
                  <p className="text-xs text-gray-500">{appt.customerEmail}</p>
                </td>
                <td className="p-4">
                  <p>{new Date(appt.startTime).toLocaleDateString()}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(appt.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - 
                    {new Date(appt.endTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </p>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${appt.status === 'BOOKED' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {appt.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  {appt.status !== 'CANCELLED' && (
                    <button 
                      onClick={() => handleCancel(appt.id)} 
                      className="text-red-600 hover:text-red-800 flex items-center justify-end w-full gap-1 text-xs"
                    >
                      <X className="w-4 h-4" /> Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan="4" className="p-8 text-center text-gray-500">No appointments found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
