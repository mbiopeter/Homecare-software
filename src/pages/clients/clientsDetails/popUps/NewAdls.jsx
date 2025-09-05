import React, { useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';
import { RetroModal } from '../../../../components/RetroModal';


const AddAdls = ({ showAddAdls, setShowAddAdls }) => {
    const [formData, setFormData] = useState({
        incidentType: '',
        date: '',
        dailyTasksCompleted: '',
        mobilityStatus: '',
        assistanceRequired: '',
        cognitiveFunctioning: '',
        caregiverComment: '',
    });
    const [errors, setErrors] = useState({});

    const formInputs = [
        { name: 'incidentType', label: 'Incident Type', required: true, type: 'text' },
        { name: 'date', label: 'Date', required: true, type: 'date' },
        { name: 'dailyTasksCompleted', label: 'Daily Tasks Completed', required: false, type: 'text' },
        { name: 'mobilityStatus', label: 'Mobility Status', required: false, type: 'text' },
        { name: 'assistanceRequired', label: 'Assistance Required', required: false, type: 'text' },
        { name: 'cognitiveFunctioning', label: 'Cognitive Functioning', required: false, type: 'text' },
        { name: 'caregiverComment', label: 'Caregiver Comment', required: false, type: 'textarea' },
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear the error for the input being changed
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        let isValid = true;
        formInputs.forEach(input => {
            if (input.required && !formData[input.name].toString().trim()) {
                newErrors[input.name] = `${input.label} is required.`;
                isValid = false;
            }
        });
        setErrors(newErrors);
        return isValid;
    };

    const handleSave = () => {
        if (!validateForm()) {
            return;
        }

        console.log('ADL Payload:', JSON.stringify(formData, null, 4));

        // Reset the form on successful save
        setFormData({
            incidentType: '',
            date: '',
            dailyTasksCompleted: '',
            mobilityStatus: '',
            assistanceRequired: '',
            cognitiveFunctioning: '',
            caregiverComment: '',
        });

        // Close the modal
        setShowAddAdls(false);
    };

    return (
        <RetroModal open={showAddAdls} onClose={() => setShowAddAdls(false)} onSave={handleSave} title="Adls">
            {/* Body */}
            <div className='overflow-x-hidden flex-grow'>
                {formInputs.map(input => (
                    <div key={input.name} className='flex flex-col gap-1 p-4'>
                        <label className='text-[12px] text-gray-700'>
                            {input.label}
                            {input.required && <span className='text-red-700'> *</span>}
                        </label>
                        {input.type === 'textarea' ? (
                            <textarea
                                name={input.name}
                                value={formData[input.name]}
                                onChange={handleInputChange}
                                className={`retro-input ${errors[input.name] && 'border-red-500'}`}/>
                        ) : (
                            <input
                                type={input.type}
                                name={input.name}
                                value={formData[input.name]}
                                onChange={handleInputChange}
                                className={`retro-input ${errors[input.name] && 'border-red-500'}`}
                            />
                        )}
                        {errors[input.name] && (
                            <span className='text-red-500 text-xs mt-1'>{errors[input.name]}</span>
                        )}
                    </div>
                ))}
            </div>

        </RetroModal>
    );
};

export default AddAdls;