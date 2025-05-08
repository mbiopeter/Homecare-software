import React, { useState, useRef } from 'react';

// Define form structure
const pages = ['basic', 'qualifications','patients'];

const pageFields = {
  basic: ['fastName','lastName','ID', 'status', 'role','gender', 'phone', 'email', 'address','city','state','zip', 'administrator'],
  qualifications: ['certification', 'issueOrg', 'issueDate', 'expiryDate', 'qualificationStatus', 'primarySpeciality','Language', 'skills'],
  patients:['ID','patient','startDate','careType','schedule']
};

const selectOptions = {
  status: ['Active', 'Inactive'],
  gender:['Male','Female','Others'],
  qualificationStatus: ['Active', 'Inactive'],
  Language:['English', 'French', 'Spanish'],

};

// Reusable input renderer
const FormInput = ({ field, value, onChange }) => {
  const label = field.replace(/([A-Z])/g, ' $1');

  if (selectOptions[field]) {
    return (
      <div className="flex flex-col" key={field}>
        <label className="text-[13px] mb-[5px] text-gray-700 capitalize">{label}</label>
        <select
          name={field}
          value={value}
          onChange={onChange}
          className="border border-gray-300 rounded p-2 text-sm focus:outline-none focus:border-blue-500">
          <option value="">Select {label}</option>
          {selectOptions[field].map(option => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <div className="flex flex-col" key={field}>
      <label className="text-[13px] mb-[5px] text-gray-700 capitalize">{label}</label>
      <input
        type={field.toLowerCase().includes('email') ? 'email' : field.toLowerCase().includes('date') ? 'date' : 'text'}
        name={field}
        value={value}
        onChange={onChange}
        placeholder={`Enter ${label}`}
        className="border border-gray-300 rounded p-2 text-sm focus:outline-none focus:border-blue-500"/>
    </div>
  );
};

const NewCaregiverPopup = ({ onClose, onSave }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [caregiverData, setCaregiverData] = useState(
    Object.fromEntries(Object.values(pageFields).flat().map(field => [field, '']))
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCaregiverData(prev => ({ ...prev, [name]: value }));
  };

  const isCurrentPageValid = () => {
    const fields = pageFields[pages[currentPage]];
    return fields.every(field => caregiverData[field]?.trim() !== '');
  };

  const handleNext = () => setCurrentPage(p => p + 1);
  const handlePrevious = () => setCurrentPage(p => p - 1);
  const handleSubmit = () => onSave(caregiverData);

  const progressPercent = ((currentPage + 1) / pages.length) * 100;

  return (
    <div className="w-full max-w-[700px] h-[90vh] bg-white rounded shadow-lg mx-auto flex flex-col justify-between overflow-hidden">
      <div className="h-[80%]">
        <div className="bg-gray-100 p-4 border-b border-gray-300">
          <h2 className="text-lg font-semibold text-gray-800">New Caregiver - {pages[currentPage].toUpperCase()}</h2>
          <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div style={{ width: `${progressPercent}%` }} className="h-full bg-blue-500 transition-all duration-300" />
          </div>
        </div>

        <div className="p-5 h-[90%] flex flex-col gap-5 justify-start overflow-y-auto">
          <div className="flex flex-col gap-[10px]">
            {pageFields[pages[currentPage]].map(field => (
              <FormInput
                key={field}
                field={field}
                value={caregiverData[field]}
                onChange={handleInputChange}/>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mt-4 px-5 my-6">
        <button
          onClick={handlePrevious}
          disabled={currentPage === 0}
          className={`px-4 py-2 text-sm rounded ${currentPage === 0 ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-blue-500 text-white hover:bg-blue-600'}`}>
          Previous
        </button>

        <div className="flex gap-5">
          {currentPage === pages.length - 1 ? (
            <button
              onClick={handleSubmit}
              disabled={!isCurrentPageValid()}
              className={`px-4 py-2 text-sm rounded ${!isCurrentPageValid() ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-green-600 text-white hover:bg-green-700'}`}>
              Submit
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={!isCurrentPageValid()}
              className={`px-4 py-2 text-sm rounded ${!isCurrentPageValid() ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-blue-500 text-white hover:bg-blue-600'}`}>
              Next
            </button>
          )}
          <button
            onClick={onClose}
            className="bg-[#cc2b2b] text-sm rounded text-white px-4 py-2 shadow hover:bg-gray-300">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewCaregiverPopup;
