import React, { useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';

const NewCaregiverPopup = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    status: 'Active',
    background: '',
    role: '',
    phone: '',
    email: '',
    address: '',
    certifications: '',
    administrator: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <div className="flex flex-col rounded-lg overflow-hidden">
      <div className="bg-gray-100 p-4 border-b border-gray-300 flex items-center">
        <h2 className="text-lg font-semibold text-gray-800">Add New Caregiver</h2>
      </div>
      <div className="p-[20px] overflow-y-auto">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[10px]">
            <div className="col-span-2">
              <label className="text-[13px] mb-[5px] text-gray-700 block">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500 w-full"
                required
              />
            </div>
            
            <div className="flex flex-col">
              <label className="text-[13px] mb-[5px] text-gray-700">
                Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
            
            <div className="flex flex-col">
              <label className="text-[13px] mb-[5px] text-gray-700">
                Role
              </label>
              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                required
              />
            </div>
            
            <div className="flex flex-col">
              <label className="text-[13px] mb-[5px] text-gray-700">
                Phone
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                required
              />
            </div>
            
            <div className="flex flex-col">
              <label className="text-[13px] mb-[5px] text-gray-700">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                required
              />
            </div>
            
            <div className="col-span-2 flex flex-col">
              <label className="text-[13px] mb-[5px] text-gray-700">
                Mailing Address
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
                required
              />
            </div>
            
            <div className="flex flex-col">
              <label className="text-[13px] mb-[5px] text-gray-700">
                Certifications
              </label>
              <input
                type="text"
                name="certifications"
                value={formData.certifications}
                onChange={handleChange}
                className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
              />
            </div>
            
            <div className="flex flex-col">
              <label className="text-[13px] mb-[5px] text-gray-700">
                Administrator
              </label>
              <input
                type="text"
                name="administrator"
                value={formData.administrator}
                onChange={handleChange}
                className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500"
              />
            </div>
            
            <div className="col-span-2 flex flex-col">
              <label className="text-[13px] mb-[5px] text-gray-700">
                Background
              </label>
              <textarea
                name="background"
                value={formData.background}
                onChange={handleChange}
                rows="4"
                className="border-[1px] border-gray-300 rounded-[2px] p-[8px] text-[13px] focus:outline-none focus:border-blue-500 w-full"
              ></textarea>
            </div>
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
              Save Caregiver
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewCaregiverPopup;