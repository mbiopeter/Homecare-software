import React, { useState } from 'react';

const vitalFields = ['date', 'time', 'bp', 'pulse', 'temp', 'weightLbs'];

const FormInput = ({ field, value, onChange }) => {
    const label = field === 'bp' ? 'Blood Pressure (e.g., 120/80)' :
                    field === 'pulse' ? 'Pulse (BPM)' :
                    field === 'temp' ? 'Temperature (e.g., 98.6°F)' :
                    field === 'weightLbs' ? 'Weight (lbs)' : 
                    field.charAt(0).toUpperCase() + field.slice(1);

    const inputType = ['date', 'time'].includes(field) ? field : 'text';

    return (
        <div className="flex flex-col" key={field}>
        <label className="text-[13px] mb-[5px] text-gray-700">{label}</label>
        <input
            type={inputType}
            name={field}
            value={value}
            onChange={onChange}
            placeholder={`Enter ${label}`}
            className="border border-gray-300 rounded p-2 text-sm focus:outline-none focus:border-blue-500"
        />
        </div>
    );
};

const VitalCardPop = ({ onClose, onSave }) => {
    const [vitalData, setVitalData] = useState({
        date: '',
        time: '',
        bp: '',
        pulse: '',
        temp: '',
        weightLbs: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setVitalData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = () => {
        onSave(vitalData);
        onClose(); // Optionally close modal after saving
    };

    const isFormValid = vitalFields.every(field => vitalData[field]?.toString().trim());

    return (
        <div className="w-full max-w-[500px] bg-white rounded shadow-lg mx-auto flex flex-col justify-between overflow-hidden">
        <div className="p-6 flex flex-col gap-5">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Add Vital Record</h2>

            {vitalFields.map(field => (
            <FormInput
                key={field}
                field={field}
                value={vitalData[field]}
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
            Save Vitals
            </button>
        </div>
        </div>
    );
};

export default VitalCardPop;
