import { Link } from 'react-router-dom';
import { Scissors } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm border-b px-6 py-4 flex justify-between items-center">
      <Link to="/" className="flex items-center gap-2 text-xl font-bold text-gray-800">
        <Scissors className="w-6 h-6 text-indigo-600" />
        StyleSync
      </Link>
      <Link to="/provider" className="text-sm font-medium text-gray-500 hover:text-indigo-600">Provider Access</Link>
    </nav>
  );
}
