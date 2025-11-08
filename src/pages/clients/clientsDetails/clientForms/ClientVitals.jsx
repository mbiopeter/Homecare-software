import React, { useState, useEffect } from 'react';

const InputField = ({ label, name, value, onChange, type = 'text', required }) => (
    <div className="flex flex-col space-y-1">
        <label htmlFor={name} className="text-sm font-semibold text-gray-800">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        <input
            type={type}
            id={name}
            name={name}
            value={value || ''}
            onChange={(e) => onChange(name, e.target.value)}
            required={required}
            className="w-full border border-gray-400 px-2 py-1 text-sm focus:outline-none focus:border-black"
        />
    </div>
);

const vitalFields = [
    { name: 'bloodPressure', label: 'Blood Pressure', type: 'text', required: true },
    { name: 'heartRate', label: 'Heart Rate', type: 'text', required: true },
    { name: 'temperature', label: 'Temperature', type: 'text', required: true },
    { name: 'pulse', label: 'Pulse', type: 'text', required: true },
    { name: 'weight', label: 'Weight', type: 'text', required: true },
];

const ClientVitals = ({ setClientData, setCollectedFormData, vitalsData = {}, finishedMedications = false }) => {
    const [vitals, setVitals] = useState(() => {
        return vitalFields.reduce((acc, field) => {
            acc[field.name] = vitalsData[field.name] || '';
            return acc;
        }, {});
    });

    setCollectedFormData(prev => ({
        ...prev,
        responsibeleParties: vitals
    }));

    const handleChange = (name, value) => {
        setVitals((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    useEffect(() => {
        if (setClientData) {
            setClientData((prev) => ({
                ...prev,
                vitals,
            }));
        }
    }, [vitals, finishedMedications]);

    return (
        <section className="space-y-4">
            <h2 className="text-xl font-semibold border-b border-gray-400 pb-1">
                Current Vitals
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {vitalFields.map((field) => (
                    <InputField
                        key={field.name}
                        label={field.label}
                        name={field.name}
                        value={vitals[field.name]}
                        onChange={handleChange}
                        type={field.type}
                        required={field.required}
                    />
                ))}
            </div>
        </section>
    );
};

export default ClientVitals;
