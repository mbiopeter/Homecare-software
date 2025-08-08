import React, { useEffect, useState } from 'react';
import { FormInput, MuiSelectInput } from './InputFields';
import { Delete } from '@mui/icons-material';

const medicationFields = [
    { name: 'medicationName', label: 'Medication Name', type: 'text', required: true },
    { name: 'dateFilled', label: 'Date Filled', type: 'date', required: true },
    { name: 'strengthValue', label: 'Strength Value', type: 'text', required: true },
    { name: 'strengthUnit', label: 'Strength Unit', type: 'select', options: ['mg', 'g', 'ml', 'mcg'], required: true },
    { name: 'dosageValue', label: 'Dosage Value', type: 'text', required: true },
    { name: 'dosageUnit', label: 'Dosage Unit', type: 'select', options: ['Tablet', 'Capsule', 'Syrup', 'Injection'], required: true },
    { name: 'frequency', label: 'Frequency', type: 'select', options: ['QD(Once daily)', 'BID(Twice daily)', 'TID(Thrice daily)', 'QID(Four times daily)', 'PRN(Take when needed)'], required: true },
    { name: 'time', label: 'Time', type: 'time' },
    { name: 'route', label: 'Route', type: 'select', options: ['Oral', 'Injection'], required: true },
    { name: 'duration', label: 'Duration', type: 'text' },
    { name: 'dateDiscontinued', label: 'Date Discontinued', type: 'date' },
    { name: 'enterPrescription', label: 'Enter Prescription Info', type: 'select', options: ['True', 'False'] },
    { name: 'genericName', label: 'Generic Name', type: 'text' },
    { name: 'sideEffect', label: 'Side Effect', type: 'text' },
    { name: 'notes', label: 'Notes', type: 'text' }
];

const Medications = ({ setClientData, medicalData = [], finishedMedications = false, errors = {} }) => {
    const [medications, setMedications] = useState(() => {
        if (Array.isArray(medicalData) && medicalData.length > 0) {
            return medicalData.map(entry => {
                const filled = {};
                medicationFields.forEach(field => {
                    filled[field.name] = entry[field.name] ?? '';
                });
                return filled;
            });
        } else {
            return [
                medicationFields.reduce((acc, field) => {
                    acc[field.name] = '';
                    return acc;
                }, {})
            ];
        }
    });

    const handleChange = (index, name, value) => {
        const updated = [...medications];
        updated[index][name] = value;
        setMedications(updated);
    };

    const handleAdd = () => {
        setMedications(prev => [...prev, medicationFields.reduce((acc, field) => {
            acc[field.name] = '';
            return acc;
        }, {})]);
    };

    const handleRemove = (index) => {
        setMedications(prev => prev.filter((_, i) => i !== index));
    };

    useEffect(() => {
        setClientData(prev => ({
            ...prev,
            medications
        }));
    }, [medications, finishedMedications]);

    return (
        <div className="flex flex-col gap-4">
            {medications.map((med, index) => (
                <fieldset key={index} className="relative border border-gray-300 p-4 rounded grid grid-cols-2 gap-3">
                    <legend className="text-sm font-semibold text-gray-700 px-1">Medication {index + 1}</legend>

                    {medicationFields.map(field => {
                        const fieldError = errors?.[index]?.[field.name];
                        if (field.type === 'select') {
                            return (
                                <MuiSelectInput
                                    key={field.name}
                                    label={field.label}
                                    name={field.name}
                                    value={med[field.name]}
                                    options={field.options}
                                    onChange={(name, value) => handleChange(index, name, value)}
                                    required={field.required}
                                    error={fieldError}
                                />
                            );
                        } else {
                            return (
                                <FormInput
                                    key={field.name}
                                    label={field.label}
                                    name={field.name}
                                    value={med[field.name]}
                                    onChange={e => handleChange(index, field.name, e.target.value)}
                                    type={field.type}
                                    required={field.required}
                                    error={fieldError}
                                />
                            );
                        }
                    })}

                    {index !== 0 && (
                        <button
                            onClick={() => handleRemove(index)}
                            className="text-red-500 text-sm absolute top-2 right-2"
                        >
                            <Delete />
                        </button>
                    )}
                </fieldset>
            ))}

            <button
                onClick={handleAdd}
                className="self-start px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
            >
                + Add Medication
            </button>
        </div>
    );
};

export default Medications;
