import React, { useState } from 'react';
import { MuiSelectInput, FormInput } from './InputFields';

const vitalFields = [
    { name: 'bloodPressure', label: 'Blood Pressure', type: 'text', required: true },
    { name: 'heartRate', label: 'Heart Rate', type: 'text', required: true },
    { name: 'temperature', label: 'Temperature', type: 'text', required: true },
    { name: 'pulse', label: 'Pulse', type: 'text', required: true },
    { name: 'weight', label: 'Weight', type: 'text', required: true },
];

export const VitalCard = () => {
    const [inputData, setInputData] = useState(() =>
        vitalFields.reduce((acc, field) => {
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

    return (
        <div className="grid grid-cols-2 gap-4">
            {vitalFields.map((field, index) => (
                <FormInput
                    key={index}
                    label={field.label}
                    name={field.name}
                    value={inputData[field.name]}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    type={field.type}
                    required={field.required}
                />
            ))}
        </div>
    );
};
