import { Outlet, Link } from 'react-router-dom';
import { Calendar, LayoutDashboard, Scissors, Users, Settings } from 'lucide-react';

export default function ProviderLayout() {
  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-white border-r shadow-sm flex flex-col">
        <div className="p-4 border-b">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-gray-800">
            <Scissors className="w-6 h-6 text-indigo-600" />
            StyleSync
          </Link>
          <p className="text-xs text-gray-500 mt-1">Provider Portal</p>
        </div>
        <nav className="p-4 flex flex-col gap-2 flex-1">
          <Link to="/provider/dashboard" className="flex items-center gap-2 p-2 rounded hover:bg-gray-100 text-gray-700 font-medium">
            <LayoutDashboard className="w-5 h-5" /> Dashboard
          </Link>
          <Link to="/provider/appointments" className="flex items-center gap-2 p-2 rounded hover:bg-gray-100 text-gray-700 font-medium">
            <Calendar className="w-5 h-5" /> Appointments
          </Link>
          <Link to="/provider/services" className="flex items-center gap-2 p-2 rounded hover:bg-gray-100 text-gray-700 font-medium">
            <Settings className="w-5 h-5" /> Services
          </Link>
          <Link to="/provider/staff" className="flex items-center gap-2 p-2 rounded hover:bg-gray-100 text-gray-700 font-medium">
            <Users className="w-5 h-5" /> Staff
          </Link>
        </nav>
        <div className="p-4 border-t">
          <Link to="/" className="text-sm text-gray-500 hover:text-gray-800 flex items-center gap-2">
             Back to Site
          </Link>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto p-8">
        <Outlet />
      </main>
    </div>
  );
}
