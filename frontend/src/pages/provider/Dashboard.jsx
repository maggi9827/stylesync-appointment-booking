import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { apiClient } from '../../api/client';
import { Calendar } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [upcoming, setUpcoming] = useState([]);

  useEffect(() => {
    apiClient.get('/dashboard/stats').then(res => setStats(res.data));
    apiClient.get('/appointments').then(res => {
      const now = new Date();
      const future = res.data.filter(a => a.status === 'BOOKED' && new Date(a.startTime) > now);
      future.sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
      setUpcoming(future.slice(0, 5));
    });
  }, []);

  if (!stats) return <div className="p-4">Loading...</div>;

  const serviceData = Object.entries(stats.bookingsPerService).map(([id, count]) => ({
    name: `Service ${id}`,
    bookings: count
  }));

  const dayData = Object.entries(stats.bookingsPerDay).map(([day, count]) => ({
    name: day,
    bookings: count
  }));

  const hourData = Object.entries(stats.bookingsPerHour).map(([hour, count]) => ({
    name: `${hour}:00`,
    bookings: count
  }));

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Provider Dashboard</h2>
      
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">Total Bookings</p>
          <p className="text-3xl font-bold text-gray-900">{stats.totalBookings}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">Avg Time to Book</p>
          <p className="text-3xl font-bold text-indigo-600">{Math.round(stats.avgTimeToBookSeconds)}s</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">Abandoned Attempts</p>
          <p className="text-3xl font-bold text-red-500">{stats.abandonedAttempts}</p>
        </div>
      </div>
      
      <div className="bg-white border rounded-lg shadow-sm mb-8 overflow-hidden">
        <div className="bg-gray-50 p-4 border-b flex items-center gap-2 text-gray-800 font-semibold">
          <Calendar className="w-5 h-5 text-indigo-600"/> Upcoming Appointments
        </div>
        <div className="p-0">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-white border-b text-gray-700">
              <tr>
                <th className="p-4">Customer</th>
                <th className="p-4">Date/Time</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {upcoming.map(appt => (
                <tr key={appt.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="p-4">
                    <p className="font-medium text-gray-900">{appt.customerName}</p>
                  </td>
                  <td className="p-4">
                    <p className="font-medium">{new Date(appt.startTime).toLocaleDateString()}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(appt.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </p>
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                      {appt.status}
                    </span>
                  </td>
                </tr>
              ))}
              {upcoming.length === 0 && <tr><td colSpan="3" className="p-4 text-center text-gray-500">No upcoming appointments.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 h-80 flex flex-col">
          <h3 className="text-lg font-semibold mb-4">Bookings per Service</h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={serviceData}>
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="bookings" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 h-80 flex flex-col">
          <h3 className="text-lg font-semibold mb-4">Bookings by Day</h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dayData}>
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="bookings" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 h-80 flex flex-col">
          <h3 className="text-lg font-semibold mb-4">Bookings by Hour</h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hourData}>
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="bookings" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
