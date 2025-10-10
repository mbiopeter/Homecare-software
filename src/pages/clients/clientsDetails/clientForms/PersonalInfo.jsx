import React from 'react';

const InputField = ({ label, name, type = 'text', value, onChange }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-700">
      {label}
    </label>
    <input
      type={type}
      name={name}
      id={name}
      value={value}
      onChange={onChange}
      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
      required={name === 'firstName' || name === 'lastName' || name === 'email'} // Basic validation
    />
  </div>
);

const PersonalInfo = ({ formData, handleChange }) => {
  return (
    <section className="border border-gray-200 p-6 rounded-lg bg-white">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Personal Information</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <InputField 
          label="First Name" 
          name="firstName" 
          value={formData.firstName} 
          onChange={handleChange} 
        />
        <InputField 
          label="Middle Name" 
          name="middleName" 
          value={formData.middleName} 
          onChange={handleChange} 
        />
        <InputField 
          label="Last Name" 
          name="lastName" 
          value={formData.lastName} 
          onChange={handleChange} 
        />
        <InputField 
          label="Email (Username)" 
          name="email" 
          type="email" 
          value={formData.email} 
          onChange={handleChange} 
        />
        <InputField 
          label="Phone" 
          name="phone" 
          type="tel" 
          value={formData.phone} 
          onChange={handleChange} 
        />
        <InputField 
          label="Date of Birth" 
          name="dateOfBirth" 
          type="date" 
          value={formData.dateOfBirth} 
          onChange={handleChange} 
        />
        {/* Gender Dropdown/Select */}
        <div>
          <label htmlFor="gender" className="block text-sm font-medium text-gray-700">
            Gender
          </label>
          <select
            id="gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border bg-white"
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        {/* Additional fields like Time Zone, Password, Chat Name could be added here */}
      </div>
    </section>
  );
};

export default PersonalInfo;