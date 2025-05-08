import React, { useState, useRef } from 'react';

const medicationFields = ['name', 'dosage', 'frequency', 'purpose', 'instructions'];

const FormInput = ({ field, value, onChange }) => {
    return (
        <div className="flex flex-col" key={field}>
        <label className="text-[13px] mb-[5px] text-gray-700 capitalize">{field}</label>
        <input
            type="text"
            name={field}
            value={value}
            onChange={onChange}
            placeholder={`Enter ${field}`}
            className="border border-gray-300 rounded p-2 text-sm focus:outline-none focus:border-blue-500"
        />
        </div>
    );
};

const RefillMedicationCardPop = ({ onClose, onSave }) => {
    const [medicationData, setMedicationData] = useState({
        name: '',
        dosage: '',
        frequency: '',
        purpose: '',
        instructions: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setMedicationData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = () => {
        onSave(medicationData);
        onClose(); // Optionally close after saving
    };

    const isFormValid = medicationFields.every(field => medicationData[field]?.trim());

    return (
        <div className="w-full max-w-[500px] h-auto bg-white rounded shadow-lg mx-auto flex flex-col justify-between overflow-hidden">
        <div className="p-6 flex flex-col gap-5">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Add New Medication</h2>

            {medicationFields.map(field => (
            <FormInput
                key={field}
                field={field}
                value={medicationData[field]}
                onChange={handleInputChange}
            />
            ))}
        </div>

        <div className="flex justify-end gap-4 px-6 py-4 border-t">
            <button
            onClick={onClose}
            className="bg-gray-300 text-sm rounded text-gray-800 px-4 py-2 hover:bg-gray-400">
            Cancel
            </button>
            <button
            onClick={handleSubmit}
            disabled={!isFormValid}
            className={`px-4 py-2 text-sm rounded ${!isFormValid ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-green-600 text-white hover:bg-green-700'}`}>
            Save Medication
            </button>
        </div>
        </div>
    );
};

export default RefillMedicationCardPop;
