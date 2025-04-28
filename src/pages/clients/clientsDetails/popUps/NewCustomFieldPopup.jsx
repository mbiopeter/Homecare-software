import React, { useState } from 'react';

const NewCustomFieldPopup = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({
    visitHours: 'Morning',
    specialNotes: '',
    date: new Date().toISOString().split('T')[0],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      id: Date.now(), // Generate a unique ID
      icons: null, // This will be handled by IconsLayout in the parent component
      visitHours: formData.visitHours,
      specialNotes: formData.specialNotes,
      date: formData.date,
    });
    onClose();
  };

  return (
    <>
      <div className="bg-gray-100 p-4 border-b border-gray-300 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">Add New Custom Field</h2>
        <button 
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700 focus:outline-none"
          aria-label="Close"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
      <div className="p-[20px]">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="visitHours" className="text-[13px] mb-[5px] text-gray-700 block">
              Preferred Visit Hours
            </label>
            <select
              id="visitHours"
              name="visitHours"
              value={formData.visitHours}
              onChange={handleChange}
              className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500 w-full"
            >
              <option value="Morning">Morning</option>
              <option value="Afternoon">Afternoon</option>
              <option value="Night">Night</option>
            </select>
          </div>
          
          <div className="mb-4">
            <label htmlFor="specialNotes" className="text-[13px] mb-[5px] text-gray-700 block">
              Special Notes from Family
            </label>
            <textarea
              id="specialNotes"
              name="specialNotes"
              rows="3"
              value={formData.specialNotes}
              onChange={handleChange}
              className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500 w-full"
              placeholder="Enter special notes from family..."
            />
          </div>
          
          <div className="mb-4">
            <label htmlFor="date" className="text-[13px] mb-[5px] text-gray-700 block">
              Date
            </label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500 w-full"
            />
          </div>
          
          <div className="flex justify-end mt-[20px] gap-[10px]">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-200 text-[12px] rounded-[2px] font-[500] w-[100px] text-gray-700 cursor-pointer px-[6px] py-[5px] shadow-md hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-500 text-[12px] rounded-[2px] font-[500] w-[100px] text-white cursor-pointer px-[6px] py-[5px] shadow-md hover:bg-blue-600"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default NewCustomFieldPopup;
