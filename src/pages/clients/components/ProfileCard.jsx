import React, { useEffect, useState } from 'react';
import { MuiSelectInput, FormInput } from './InputFields';

const profileFields = [
    // Biographical Info
    { name: 'firstName', label: 'First Name', type: 'text', required: true },
    { name: 'middleName', label: 'Middle Name', type: 'text' },
    { name: 'lastName', label: 'Last Name', type: 'text', required: true },
    { name: 'nickName', label: 'Nick Name', type: 'text' },
    { name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female', 'Other'], required: true },
    { name: 'dateOfBirth', label: 'Date of Birth', type: 'date', required: true },
    { name: 'age', label: 'Age', type: 'text', required: true },
    { name: 'race', label: 'Race', type: 'select', options: ['American', 'Asian', 'African', 'Latin'] },
    { name: 'occupation', label: 'Occupation', type: 'text' },
    { name: 'maritalStatus', label: 'Marital Status', type: 'select', options: ['Married', 'Single', 'Others'] },
    { name: 'phone', label: 'Phone', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'text', required: true },

    // Billing Info
    { name: 'primaryInsuarance', label: 'Primary Insurance', type: 'text' },
    { name: 'policyNumber', label: 'Policy Number', type: 'text' },
    { name: 'billingStreet', label: 'Billing Street', type: 'text' },
    { name: 'billingCity', label: 'Billing City', type: 'text' },
    { name: 'billingState', label: 'Billing State', type: 'text' },
    { name: 'billingZip', label: 'Billing ZIP Code', type: 'text' },

    // Clock-In-Care Info
    { name: 'admin', label: 'Admin', type: 'text' },
    { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'Active', 'Assigned', 'Unassigned'], required: true },
    { name: 'exeStatus', label: 'Execution Status', type: 'select', options: ['Pending', 'In Progress', 'Completed'] },
    { name: 'location', label: 'Location', type: 'text' },
    { name: 'class', label: 'Class', type: 'select', options: ['A', 'B', 'C'] },

    // Personal Address
    { name: 'street', label: 'Street', type: 'text' },
    { name: 'city', label: 'City', type: 'text' },
    { name: 'state', label: 'State', type: 'text' },
    { name: 'zip', label: 'ZIP Code', type: 'text' },
];

export const ProfileCardPop = ({ setClientData, finishedMedications }) => {
    const [inputData, setInputData] = useState(() =>
        profileFields.reduce((acc, field) => {
        acc[field.name] = '';
        return acc;
        }, {})
    );


    const handleChange = (name, value) => {
        setInputData(prev => ({
        ...prev,
        [name]: value,
        }));
    };

    useEffect(() => {
        setClientData((prev) => ({
            ...prev,
            profile: inputData
        }));
    }, [finishedMedications, inputData]);

    const renderFields = (fieldNames) =>
        profileFields
        .filter(field => fieldNames.includes(field.name))
        .map((field) =>
            field.type === 'select' ? (
            <MuiSelectInput
                key={field.name}
                label={field.label}
                name={field.name}
                value={inputData[field.name]}
                options={field.options}
                onChange={(name, newValue) => handleChange(name, newValue)}
            />
            ) : (
            <FormInput
                key={field.name}
                label={field.label}
                name={field.name}
                value={inputData[field.name]}
                onChange={(e) => handleChange(field.name, e.target.value)}
                type={field.type}
                required={field.required}
            />
        )
    );

    return (
        <div className="grid grid-cols-2 gap-4">
        {/* Biographical Info */}
        <fieldset className="col-span-2 grid grid-cols-2 gap-4 p-4 border rounded border-gray-400">
            <legend className="text-sm font-semibold text-gray-700 px-1">Biographical Information</legend>
            {renderFields([
            'firstName', 'middleName', 'lastName', 'nickName',
            'gender', 'dateOfBirth', 'age', 'race', 'occupation',
            'maritalStatus', 'phone', 'email'
            ])}
        </fieldset>

        {/* Personal Address */}
        <fieldset className="col-span-2 grid grid-cols-2 gap-4 p-4 border rounded border-gray-400">
            <legend className="text-sm font-semibold text-gray-700 px-1">Address</legend>
            {renderFields(['street', 'city', 'state', 'zip'])}
        </fieldset>

        {/* Billing Info */}
        <fieldset className="col-span-2 grid grid-cols-2 gap-4 p-4 border rounded border-gray-400">
            <legend className="text-sm font-semibold text-gray-700 px-1">Billing Information</legend>
            {renderFields([
            'primaryInsuarance', 'policyNumber',
            'billingStreet', 'billingCity', 'billingState', 'billingZip'
            ])}
        </fieldset>

        {/* Clock In Care Info */}
        <fieldset className="col-span-2 grid grid-cols-2 gap-4 p-4 border rounded border-gray-400">
            <legend className="text-sm font-semibold text-gray-700 px-1">ClockInCare Information</legend>
            {renderFields(['admin', 'status', 'exeStatus', 'location', 'class'])}
        </fieldset>
        </div>
    );
};
