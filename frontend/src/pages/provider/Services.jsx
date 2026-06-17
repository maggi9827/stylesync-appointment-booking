import { useEffect, useState } from 'react';
import { apiClient } from '../../api/client';
import { Edit2, Plus, X } from 'lucide-react';

export default function Services() {
  const [services, setServices] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', durationMinutes: 30, price: 0, description: '' });

  const fetchServices = () => apiClient.get('/services').then(res => setServices(res.data));
  useEffect(() => { fetchServices(); }, []);

  const handleOpenNew = () => {
    setFormData({ name: '', durationMinutes: 30, price: 0, description: '' });
    setEditingId(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (s) => {
    setFormData({ name: s.name, durationMinutes: s.durationMinutes, price: s.price, description: s.description });
    setEditingId(s.id);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await apiClient.put(`/services/${editingId}`, formData);
    } else {
      await apiClient.post('/services', formData);
    }
    setIsModalOpen(false);
    fetchServices();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Services</h2>
        <button onClick={handleOpenNew} className="bg-indigo-600 text-white px-4 py-2 rounded flex items-center gap-2 text-sm hover:bg-indigo-700">
          <Plus className="w-4 h-4"/> Add Service
        </button>
      </div>
      <div className="bg-white border rounded-lg shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 border-b text-gray-700">
            <tr><th className="p-4">Name</th><th className="p-4">Duration</th><th className="p-4">Price</th><th className="p-4 text-right">Actions</th></tr>
          </thead>
          <tbody>
            {services.map(s => (
              <tr key={s.id} className="border-b last:border-0 hover:bg-gray-50">
                <td className="p-4 font-medium text-gray-900">{s.name}</td>
                <td className="p-4">{s.durationMinutes} min</td>
                <td className="p-4">${s.price.toFixed(2)}</td>
                <td className="p-4 text-right">
                  <button onClick={() => handleOpenEdit(s)} className="text-indigo-600 hover:text-indigo-900"><Edit2 className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
            {services.length === 0 && <tr><td colSpan="4" className="p-8 text-center text-gray-500">No services found.</td></tr>}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center p-5 border-b shrink-0">
              <h3 className="text-xl font-bold text-gray-800">{editingId ? 'Edit Service' : 'Add New Service'}</h3>
              <button type="button" onClick={() => setIsModalOpen(false)} className="p-1 hover:bg-gray-100 rounded-full transition-colors"><X className="w-6 h-6 text-gray-500" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-6 overflow-y-auto">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Service Name</label>
                <input required type="text" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="e.g. Men's Haircut" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Duration (mins)</label>
                  <input required type="number" min="5" step="5" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" value={formData.durationMinutes} onChange={e => setFormData({...formData, durationMinutes: parseInt(e.target.value)})} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Price ($)</label>
                  <input required type="number" min="0" step="0.01" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" value={formData.price} onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                <textarea className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none" rows="3" placeholder="Describe the service..." value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
              </div>
              <div className="pt-6 border-t mt-2 flex justify-end gap-3 shrink-0">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all">Cancel</button>
                <button type="submit" className="px-5 py-2.5 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm transition-all">Save Service</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
