import React, { useState } from 'react';
import { MuiSelectInput, FormInput } from './InputFields';

const profileFields = [
    { name: 'firstName', label: 'First Name', type: 'text', required: true },
    { name: 'middleName', label: 'Middle Name', type: 'text', required: false },
    { name: 'lastName', label: 'Last Name', type: 'text', required: true },
    { name: 'nickName', label: 'Nick Name', type: 'text', required: false },
    { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'Active', 'Assigned', 'Unassigned'], required: true },
    { name: 'admin', label: 'Admin', type: 'text', required: false },
    { name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female', 'Other'], required: true },
    { name: 'dateOfBirth', label: 'Date of Birth', type: 'text', required: true },
    { name: 'age', label: 'Age', type: 'text', required: true },
    { name: 'race', label: 'Race', type: 'select', options: ['American', 'Asian', 'African', 'White'], required: false },
    { name: 'occupation', label: 'Occupation', type: 'text', required: false },
    { name: 'maritalStatus', label: 'Marital Status', type: 'select', options: ['Married', 'Single', 'Others'], required: false },
    { name: 'phone', label: 'Phone', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'text', required: true },
    { name: 'primaryInsuarance', label: 'Primary Insurance', type: 'text', required: false },
    { name: 'policyNumber', label: 'Policy Number', type: 'text', required: false },
    { name: 'location', label: 'Location', type: 'text', required: false },
    { name: 'exeStatus', label: 'Execution Status', type: 'select', options: ['Pending', 'In Progress', 'Completed'], required: false },
    { name: 'class', label: 'Class', type: 'select', options: ['A', 'B', 'C'], required: false },
    { name: 'street', label: 'Street', type: 'text', required: false },
    { name: 'city', label: 'City', type: 'text', required: false },
    { name: 'state', label: 'State', type: 'text', required: false },
    { name: 'zip', label: 'ZIP Code', type: 'text', required: false },
];

export const ProfileCardPop = () => {
    const [inputData, setInputData] = useState(() =>
        profileFields.reduce((acc, field) => {
        acc[field.name] = '';
        return acc;
        }, {})
    );

    const handleChange = (name, value) => {
        setInputData((prev) => ({
        ...prev,
        [name]: value,
        }));
    };

    const isAddressField = (name) => ['street', 'city', 'state', 'zip'].includes(name);

    return (
        <div className="grid grid-cols-2 gap-4">
        {/* Render non-address fields */}
            {profileFields
                .filter((field) => !isAddressField(field.name))
                .map((field, index) =>
                field.type === 'select' ? (
                    <MuiSelectInput
                    key={index}
                    label={field.label}
                    name={field.name}
                    value={inputData[field.name]}
                    options={field.options}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    />
                ) : (
                    <FormInput
                    key={index}
                    label={field.label}
                    name={field.name}
                    value={inputData[field.name]}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    type={field.type}
                    required={field.required}
                    />
                )
                )}
            {/* Address fields grouped in a fieldset */}
            <div className="col-span-2">
                <fieldset className="grid grid-cols-2 p-4 gap-4 border border-gray-400 rounded">
                    <legend className="text-[12px] font-[600] capitalize text-gray-700 px-1">Address</legend>
                    {profileFields
                        .filter((field) => isAddressField(field.name))
                        .map((field, index) => (
                        <FormInput
                            key={index}
                            label={field.label}
                            name={field.name}
                            value={inputData[field.name]}
                            onChange={(e) => handleChange(field.name, e.target.value)}
                            type={field.type}
                            required={field.required}/>
                    ))}
                </fieldset>
            </div>
        </div>
    );
};
