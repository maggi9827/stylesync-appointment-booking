import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../../api/client';
import { Clock, DollarSign } from 'lucide-react';

export default function Home() {
  const [services, setServices] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    apiClient.get('/services').then(res => setServices(res.data));
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Welcome to StyleSync</h1>
        <p className="text-lg text-gray-600">Choose a service to book your next appointment.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {services.map(service => (
          <div key={service.id} 
               onClick={() => navigate(`/book?serviceId=${service.id}`)}
               className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer">
            <h3 className="text-xl font-bold text-gray-800 mb-2">{service.name}</h3>
            <p className="text-gray-600 mb-4 h-12 overflow-hidden">{service.description}</p>
            <div className="flex gap-4 text-sm font-medium text-gray-500">
              <span className="flex items-center gap-1"><Clock className="w-4 h-4"/> {service.durationMinutes} min</span>
              <span className="flex items-center gap-1"><DollarSign className="w-4 h-4"/> ${service.price.toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
