import React, { useEffect, useState } from 'react';
import { MuiSelectInput, FormInput } from './InputFields';

const profileFields = [
    // Biographical Info
    { name: 'firstName', label: 'First Name', type: 'text', required: true },
    { name: 'middleName', label: 'Middle Name', type: 'text', required: false },
    { name: 'lastName', label: 'Last Name', type: 'text', required: true },
    { name: 'nickName', label: 'Nick Name', type: 'text', required: false },
    { name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female', 'Other'], required: true },
    { name: 'dateOfBirth', label: 'Date of Birth', type: 'text', required: true },
    { name: 'age', label: 'Age', type: 'text', required: true },
    { name: 'race', label: 'Race', type: 'select', options: ['American', 'Asian', 'African', 'Latin'], required: false },
    { name: 'occupation', label: 'Occupation', type: 'text', required: false },
    { name: 'maritalStatus', label: 'Marital Status', type: 'select', options: ['Married', 'Single', 'Others'], required: false },
    { name: 'phone', label: 'Phone', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'text', required: true },

    // Billing Info
    { name: 'primaryInsuarance', label: 'Primary Insurance', type: 'text', required: false },
    { name: 'policyNumber', label: 'Policy Number', type: 'text', required: false },
    { name: 'billingStreet', label: 'Billing Street', type: 'text', required: false },
    { name: 'billingCity', label: 'Billing City', type: 'text', required: false },
    { name: 'billingState', label: 'Billing State', type: 'text', required: false },
    { name: 'billingZip', label: 'Billing ZIP Code', type: 'text', required: false },

    // Clock-In-Care Info
    { name: 'admin', label: 'Admin', type: 'text', required: false },
    { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'Active', 'Assigned', 'Unassigned'], required: true },
    { name: 'exeStatus', label: 'Execution Status', type: 'select', options: ['Pending', 'In Progress', 'Completed'], required: false },
    { name: 'location', label: 'Location', type: 'text', required: false },
    { name: 'class', label: 'Class', type: 'select', options: ['A', 'B', 'C'], required: false },

    // Personal Address
    { name: 'street', label: 'Street', type: 'text', required: false },
    { name: 'city', label: 'City', type: 'text', required: false },
    { name: 'state', label: 'State', type: 'text', required: false },
    { name: 'zip', label: 'ZIP Code', type: 'text', required: false },
    ];

    export const ProfileCardPop = ({setProfileData}) => {
    const [inputData, setInputData] = useState(() =>
        profileFields.reduce((acc, field) => {
        acc[field.name] = '';
        return acc;
        }, {})
    );
    //console.log(inputData);

    const handleChange = (name, value) => {
        setInputData((prev) => ({
        ...prev,
        [name]: value,
        }));
    };

    useEffect(() => {
        setProfileData(inputData);
    },[])

    const renderFields = (names) =>
        profileFields
        .filter((field) => names.includes(field.name))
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
        );

    return (
        <div className="grid grid-cols-2 gap-4">
            {/* Biographical Info */}
            <div className="col-span-2">
                <fieldset className="grid grid-cols-2 gap-4 p-4 border rounded border-gray-400">
                <legend className="text-sm font-semibold text-gray-700 px-1">Biographical Information</legend>
                {renderFields([
                    'firstName', 'middleName', 'lastName', 'nickName',
                    'gender', 'dateOfBirth', 'age', 'race', 'occupation',
                    'maritalStatus', 'phone', 'email'
                ])}
                </fieldset>
            </div>

            {/* Personal Address */}
            <div className="col-span-2">
                <fieldset className="grid grid-cols-2 gap-4 p-4 border rounded border-gray-400">
                <legend className="text-sm font-semibold text-gray-700 px-1">Address</legend>
                {renderFields(['street', 'city', 'state', 'zip'])}
                </fieldset>
            </div>

            {/* Billing Info */}
            <div className="col-span-2">
                <fieldset className="grid grid-cols-2 gap-4 p-4 border rounded border-gray-400">
                <legend className="text-sm font-semibold text-gray-700 px-1">Billing Information</legend>
                {renderFields([
                    'primaryInsuarance', 'policyNumber',
                    'billingStreet', 'billingCity', 'billingState', 'billingZip'
                ])}
                </fieldset>
            </div>

            {/* Clock In Care Info */}
            <div className="col-span-2">
                <fieldset className="grid grid-cols-2 gap-4 p-4 border rounded border-gray-400">
                    <legend className="text-sm font-semibold text-gray-700 px-1">ClockInCare Information</legend>
                    {renderFields(['admin', 'status', 'exeStatus', 'location', 'class'])}
                </fieldset>
            </div>
        </div>
    );
};
