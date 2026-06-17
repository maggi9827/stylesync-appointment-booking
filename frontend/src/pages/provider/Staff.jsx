import { useEffect, useState } from 'react';
import { apiClient } from '../../api/client';
import { Edit2, Plus, X } from 'lucide-react';

const DAYS_OF_WEEK = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];

export default function Staff() {
  const [staffList, setStaffList] = useState([]);
  const [services, setServices] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', role: '', bio: '', serviceIds: [] });
  const [schedules, setSchedules] = useState([]);

  const fetchData = async () => {
    const resStaff = await apiClient.get('/staff');
    setStaffList(resStaff.data);
    const resServ = await apiClient.get('/services');
    setServices(resServ.data);
  };
  
  useEffect(() => { fetchData(); }, []);

  const handleOpenNew = () => {
    setFormData({ name: '', role: '', bio: '', serviceIds: [] });
    setSchedules(DAYS_OF_WEEK.map(day => ({ dayOfWeek: day, active: false, startTime: '09:00', endTime: '17:00' })));
    setEditingId(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = async (s) => {
    setFormData({ name: s.name, role: s.role, bio: s.bio, serviceIds: s.serviceIds || [] });
    setEditingId(s.id);
    
    try {
      const res = await apiClient.get(`/staff/${s.id}/schedule`);
      const existing = res.data;
      const initialSchedules = DAYS_OF_WEEK.map(day => {
        const found = existing.find(ex => ex.dayOfWeek === day);
        if (found) return { dayOfWeek: day, active: true, startTime: found.startTime.substring(0,5), endTime: found.endTime.substring(0,5) };
        return { dayOfWeek: day, active: false, startTime: '09:00', endTime: '17:00' };
      });
      setSchedules(initialSchedules);
    } catch(e) {
      setSchedules(DAYS_OF_WEEK.map(day => ({ dayOfWeek: day, active: false, startTime: '09:00', endTime: '17:00' })));
    }

    setIsModalOpen(true);
  };

  const handleScheduleChange = (index, field, value) => {
    const newSched = [...schedules];
    newSched[index][field] = value;
    setSchedules(newSched);
  };

  const handleServiceToggle = (id) => {
    const ids = formData.serviceIds;
    if (ids.includes(id)) {
      setFormData({...formData, serviceIds: ids.filter(i => i !== id)});
    } else {
      setFormData({...formData, serviceIds: [...ids, id]});
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let savedId = editingId;
    if (editingId) {
      await apiClient.put(`/staff/${editingId}`, formData);
    } else {
      const res = await apiClient.post('/staff', formData);
      savedId = res.data.id;
    }

    const activeSchedules = schedules.filter(s => s.active).map(s => ({
      dayOfWeek: s.dayOfWeek,
      startTime: s.startTime + ":00",
      endTime: s.endTime + ":00"
    }));
    await apiClient.post(`/staff/${savedId}/schedule`, activeSchedules);

    setIsModalOpen(false);
    fetchData();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Staff</h2>
        <button onClick={handleOpenNew} className="bg-indigo-600 text-white px-4 py-2 rounded flex items-center gap-2 text-sm hover:bg-indigo-700">
          <Plus className="w-4 h-4"/> Add Staff
        </button>
      </div>
      <div className="bg-white border rounded-lg shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 border-b text-gray-700">
            <tr><th className="p-4">Name</th><th className="p-4">Role</th><th className="p-4 text-right">Actions</th></tr>
          </thead>
          <tbody>
            {staffList.map(s => (
              <tr key={s.id} className="border-b last:border-0 hover:bg-gray-50">
                <td className="p-4 font-medium text-gray-900">{s.name}</td>
                <td className="p-4">{s.role}</td>
                <td className="p-4 text-right">
                  <button onClick={() => handleOpenEdit(s)} className="text-indigo-600 hover:text-indigo-900"><Edit2 className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
            {staffList.length === 0 && <tr><td colSpan="3" className="p-8 text-center text-gray-500">No staff found.</td></tr>}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center p-5 border-b shrink-0">
              <h3 className="text-xl font-bold text-gray-800">{editingId ? 'Edit Staff Member' : 'Add New Staff'}</h3>
              <button type="button" onClick={() => setIsModalOpen(false)} className="p-1 hover:bg-gray-100 rounded-full transition-colors"><X className="w-6 h-6 text-gray-500" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-6 overflow-y-auto">
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                  <input required type="text" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="e.g. Jane Doe" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Job Role</label>
                  <input required type="text" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="e.g. Senior Stylist" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Biography</label>
                <textarea className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none" rows="3" placeholder="Brief description of their experience..." value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})}></textarea>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Services Provided</label>
                <div className="flex flex-wrap gap-3">
                  {services.map(srv => (
                    <label key={srv.id} className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm cursor-pointer transition-colors ${formData.serviceIds.includes(srv.id) ? 'bg-indigo-50 border-indigo-200 text-indigo-700 font-medium' : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'}`}>
                      <input 
                        type="checkbox" 
                        className="w-4 h-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                        checked={formData.serviceIds.includes(srv.id)} 
                        onChange={() => handleServiceToggle(srv.id)} 
                      />
                      {srv.name}
                    </label>
                  ))}
                  {services.length === 0 && <span className="text-sm text-gray-400 italic">No services available. Please create one first.</span>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Weekly Schedule</label>
                <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
                  {schedules.map((sched, idx) => (
                    <div key={sched.dayOfWeek} className="flex items-center justify-between p-3 border-b last:border-b-0 hover:bg-gray-50 transition-colors">
                      <label className="flex items-center gap-3 font-medium text-sm text-gray-700 cursor-pointer w-32">
                        <input type="checkbox" className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500" checked={sched.active} onChange={e => handleScheduleChange(idx, 'active', e.target.checked)} />
                        {sched.dayOfWeek}
                      </label>
                      {sched.active ? (
                        <div className="flex items-center gap-3">
                          <input type="time" className="border border-gray-300 rounded px-2 py-1.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" value={sched.startTime} onChange={e => handleScheduleChange(idx, 'startTime', e.target.value)} />
                          <span className="text-gray-400 text-sm">to</span>
                          <input type="time" className="border border-gray-300 rounded px-2 py-1.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" value={sched.endTime} onChange={e => handleScheduleChange(idx, 'endTime', e.target.value)} />
                        </div>
                      ) : (
                        <span className="text-sm font-medium text-gray-400 px-4 py-1.5 bg-gray-100 rounded-md">Off Duty</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t mt-2 flex justify-end gap-3 shrink-0">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all">Cancel</button>
                <button type="submit" className="px-5 py-2.5 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm transition-all">Save Staff Member</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
