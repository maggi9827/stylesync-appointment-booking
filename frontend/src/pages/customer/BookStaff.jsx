import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { apiClient } from '../../api/client';

export default function BookStaff() {
  const [searchParams] = useSearchParams();
  const serviceId = searchParams.get('serviceId');
  const navigate = useNavigate();

  const [staffList, setStaffList] = useState([]);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [slots, setSlots] = useState([]);
  const [sessionId, setSessionId] = useState(null);

  useEffect(() => {
    apiClient.post('/sessions/start').then(res => setSessionId(res.data.id));
  }, []);

  useEffect(() => {
    apiClient.get('/staff').then(res => {
      const availableStaff = res.data.filter(s => s.serviceIds.includes(parseInt(serviceId)));
      setStaffList(availableStaff);
    });
  }, [serviceId]);

  useEffect(() => {
    if (selectedStaff && date) {
      apiClient.get(`/staff/${selectedStaff}/availability?date=${date}&serviceId=${serviceId}`)
        .then(res => setSlots(res.data));
    }
  }, [selectedStaff, date, serviceId]);

  const handleSlotSelect = (slot) => {
    navigate(`/confirm?serviceId=${serviceId}&staffId=${selectedStaff}&startTime=${slot.startTime}&sessionId=${sessionId}`);
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-6">
      <h2 className="text-2xl font-bold mb-6">Select Professional & Time</h2>
      
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-3">1. Choose a Professional</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {staffList.map(staff => (
            <div key={staff.id} 
                 onClick={() => setSelectedStaff(staff.id)}
                 className={`p-4 rounded-lg border cursor-pointer ${selectedStaff === staff.id ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-indigo-300'}`}>
              <h4 className="font-bold text-gray-800">{staff.name}</h4>
              <p className="text-sm text-gray-500">{staff.role}</p>
            </div>
          ))}
        </div>
      </div>

      {selectedStaff && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-3">2. Choose a Date</h3>
          <input type="date" value={date} min={new Date().toISOString().split('T')[0]}
                 onChange={e => setDate(e.target.value)}
                 className="p-2 border border-gray-300 rounded-md w-full sm:w-auto" />
        </div>
      )}

      {selectedStaff && date && (
        <div>
          <h3 className="text-lg font-semibold mb-3">3. Available Time Slots</h3>
          {slots.length === 0 ? (
            <p className="text-gray-500">No available slots for this date.</p>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {slots.map((slot, idx) => {
                const timeStr = new Date(slot.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
                return (
                  <button key={idx} onClick={() => handleSlotSelect(slot)}
                          className="py-2 px-4 bg-white border border-gray-200 rounded text-center hover:bg-indigo-600 hover:text-white transition-colors text-sm font-medium">
                    {timeStr}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
