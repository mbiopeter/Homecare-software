import React, { useEffect, useState } from 'react';
import { FormInput, MuiSelectInput } from '../../../clients/components/InputFields';

const profileFields = [
    // Biographical Info
    { name: 'firstName', label: 'First Name', type: 'text', required: true },
    { name: 'middleName', label: 'Middle Name', type: 'text' },
    { name: 'lastName', label: 'Last Name', type: 'text', required: true },
    { name: 'nickName', label: 'Nick Name', type: 'text' },
    { name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female', 'Other'], required: true },
    { name: 'dateOfBirth', label: 'Date of Birth', type: 'date', required: true },
    { name: 'race', label: 'Race', type: 'select', options: ['American', 'Asian', 'African', 'Latin'] },
    { name: 'nationality', label: 'Nationality', type: 'text',required: true },
    { name: 'occupation', label: 'Occupation', type: 'text' },
    { name: 'maritalStatus', label: 'Marital Status', type: 'select', options: ['Married', 'Single', 'Others'] },
    { name: 'phone', label: 'Phone', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },


    // Personal Address
    { name: 'street', label: 'Street', type: 'text',required: true },
    { name: 'city', label: 'City', type: 'text',required: true },
    { name: 'state', label: 'State', type: 'text',required: true },
    { name: 'zip', label: 'ZIP Code', type: 'text',required: true },
];

export const ProfileCaregiverPop = ({ setCaregiverData, profileData,errors  }) => {
    const [inputData, setInputData] = useState(() =>
        profileFields.reduce((acc, field) => {
        acc[field.name] = profileData?.[field.name] || '';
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
        setCaregiverData((prev) => ({
            ...prev,
            profile: inputData
        }));
    }, [inputData]);

    const renderFields = (fieldNames) =>
        profileFields
        .filter(field => fieldNames.includes(field.name))
        .map((field) =>
            field.type === 'select' ? (
            <MuiSelectInput
                key={field.name}
                label={field.label}
                name={field.name}
                value={inputData[field.name] || profileData.name}
                options={field.options}
                onChange={(name, newValue) => handleChange(name, newValue)}
                required={field.required}
                error={errors?.[field.name]} 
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
                error={errors?.[field.name]} 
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
                'gender', 'dateOfBirth', 'age', 'race','nationality', 'occupation',
                'maritalStatus', 'phone', 'email'
                ])}
            </fieldset>

            {/* Personal Address */}
            <fieldset className="col-span-2 grid grid-cols-2 gap-4 p-4 border rounded border-gray-400">
                <legend className="text-sm font-semibold text-gray-700 px-1">Address</legend>
                {renderFields(['street', 'city', 'state', 'zip'])}
            </fieldset>

        </div>
    );
};
