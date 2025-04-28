import React, { useState, useEffect } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const AddVisitPopup = ({ onClose, onSave, visitData, isEditing }) => {
  const [formData, setFormData] = useState({
    title: '',
    start: new Date(),
    end: new Date(new Date().setHours(new Date().getHours() + 1)),
    clientName: '',
    caregiverName: '',
    visitType: 'Check-up',
    status: 'Scheduled',
    location: 'In-home',
    duration: '1 hour',
    notes: '',
    notificationReminder: '30 minutes before'
  });

  // Pre-fill form with visit data if editing
  useEffect(() => {
    if (visitData) {
      setFormData(visitData);
    }
  }, [visitData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleDateChange = (date, field) => {
    setFormData({ ...formData, [field]: date });
    
    if (field === 'start') {
      // Update the end time to be 1 hour after the new start time
      const newEnd = new Date(date);
      newEnd.setHours(date.getHours() + 1);
      setFormData(prev => ({ ...prev, end: newEnd }));
      
      // Also update the duration
      const durationHours = Math.ceil((newEnd - date) / (1000 * 60 * 60));
      setFormData(prev => ({ ...prev, duration: `${durationHours} hour${durationHours > 1 ? 's' : ''}` }));
    } else if (field === 'end') {
      // Update the duration when the end time changes
      const durationHours = Math.ceil((date - formData.start) / (1000 * 60 * 60));
      setFormData(prev => ({ ...prev, duration: `${durationHours} hour${durationHours > 1 ? 's' : ''}` }));
    }
  };

  const handleVisitTypeChange = (e) => {
    const visitType = e.target.value;
    // Update the title based on the visit type
    setFormData({ 
      ...formData, 
      visitType,
      title: `${visitType} Visit`
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30 flex items-center justify-center z-50 py-16">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 max-h-full overflow-y-auto my-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">
            {isEditing ? `Edit Visit - ${formData.clientName}` : 'Schedule New Visit'}
          </h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Visit Type</label>
              <select
                name="visitType"
                value={formData.visitType}
                onChange={handleVisitTypeChange}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Check-up">Check-up</option>
                <option value="Personal Care">Personal Care</option>
                <option value="Family Visit">Family Visit</option>
                <option value="Emergency Visit">Emergency Visit</option>
              </select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Start Date & Time</label>
                <DatePicker
                  selected={formData.start}
                  onChange={(date) => handleDateChange(date, 'start')}
                  showTimeSelect
                  dateFormat="MMMM d, yyyy h:mm aa"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">End Date & Time</label>
                <DatePicker
                  selected={formData.end}
                  onChange={(date) => handleDateChange(date, 'end')}
                  showTimeSelect
                  dateFormat="MMMM d, yyyy h:mm aa"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Duration</label>
              <input
                type="text"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                readOnly
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Client Name</label>
                <input
                  type="text"
                  name="clientName"
                  value={formData.clientName}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Caregiver Name</label>
                <input
                  type="text"
                  name="caregiverName"
                  value={formData.caregiverName}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Visit Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="Scheduled">Scheduled</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Location</label>
                <select
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="In-home">In-home</option>
                  <option value="Facility">Facility</option>
                  <option value="Hospital">Hospital</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows="3"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              ></textarea>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Notification Reminder</label>
              <select
                name="notificationReminder"
                value={formData.notificationReminder}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="15 minutes before">15 minutes before</option>
                <option value="30 minutes before">30 minutes before</option>
                <option value="1 hour before">1 hour before</option>
                <option value="2 hours before">2 hours before</option>
                <option value="1 day before">1 day before</option>
              </select>
            </div>
          </div>
          
          <div className="mt-6 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              {isEditing ? 'Update Visit' : 'Schedule Visit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddVisitPopup;