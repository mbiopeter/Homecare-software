import React, { useEffect, useState } from 'react';
import { MuiSelectInput, FormInput } from './InputFields';

const vitalFields = [
    { name: 'bloodPressure', label: 'Blood Pressure', type: 'text', required: true },
    { name: 'heartRate', label: 'Heart Rate', type: 'text', required: true },
    { name: 'temperature', label: 'Temperature', type: 'text', required: true },
    { name: 'pulse', label: 'Pulse', type: 'text', required: true },
    { name: 'weight', label: 'Weight', type: 'text', required: true },
];

export const VitalCard = ({setClientData, finishedMedications}) => {
    const [vitals, setVitals] = useState(() =>
        vitalFields.reduce((acc, field) => {
            acc[field.name] = '';
            return acc;
        }, {})
    );

    const handleChange = (name, value) => {
        setVitals((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    useEffect(() => {
        setClientData((prev) => ({
            ...prev,
            vitals: vitals
        }));
    }, [finishedMedications, vitals]);

    return (
        <fieldset className="grid grid-cols-2 gap-4 p-4 border rounded border-gray-400">
            <legend className="text-sm font-semibold text-gray-700 px-1">Current Vitals</legend>
            {vitalFields.map((field, index) => (
                <FormInput
                    key={index}
                    label={field.label}
                    name={field.name}
                    value={vitals[field.name]}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    type={field.type}
                    required={field.required}
                />
            ))}
        </fieldset>
    );
};
