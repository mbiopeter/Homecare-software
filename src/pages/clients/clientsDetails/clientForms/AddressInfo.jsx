import React from 'react';

const InputField = ({ label, name, value, onChange }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-700">
      {label}
    </label>
    <input
      type="text"
      name={name}
      id={name}
      value={value}
      onChange={(e) => onChange(name, e.target.value)}
      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
    />
  </div>
);

const AddressInfo = ({ formData, handleNestedChange }) => {
  return (
    <section className="border border-gray-200 p-6 rounded-lg bg-white">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Address Information</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField 
          label="Street Address" 
          name="street" 
          value={formData.street} 
          onChange={handleNestedChange} 
        />
        <InputField 
          label="Apartment/Suite" 
          name="apartment" 
          value={formData.apartment} 
          onChange={handleNestedChange} 
        />
        <InputField 
          label="City" 
          name="city" 
          value={formData.city} 
          onChange={handleNestedChange} 
        />
        <InputField 
          label="State/Province" 
          name="state" 
          value={formData.state} 
          onChange={handleNestedChange} 
        />
        <InputField 
          label="Postal Code/Zip" 
          name="postalCode" 
          value={formData.postalCode} 
          onChange={handleNestedChange} 
        />
        <InputField 
          label="Country" 
          name="country" 
          value={formData.country} 
          onChange={handleNestedChange} 
        />
      </div>
    </section>
  );
};

export default AddressInfo;