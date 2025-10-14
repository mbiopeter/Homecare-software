import React from 'react';

const InputField = ({ label, name, value, onChange, type = 'text' }) => (
    <div className="flex flex-col space-y-1">
        <label htmlFor={name} className="text-sm font-semibold text-gray-800">
            {label}
        </label>
        <input
            type={type}
            id={name}
            name={name}
            value={value || ''}
            onChange={(e) => onChange(name, e.target.value)}
            className="w-full border border-gray-400 px-2 py-1 text-sm focus:outline-none focus:border-black"
        />
    </div>
);

const AddressInfo = ({ formData, handleNestedChange }) => {
    return (
        <section className="space-y-4">
            <h2 className="text-xl font-semibold border-b border-gray-400 pb-1">
                Address Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <InputField
                    label="Street Address"
                    name="street"
                    value={formData.street}
                    onChange={handleNestedChange}
                />
                <InputField
                    label="Apartment / Suite"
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
                    label="State / Province"
                    name="state"
                    value={formData.state}
                    onChange={handleNestedChange}
                />
                <InputField
                    label="Postal Code / Zip"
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
