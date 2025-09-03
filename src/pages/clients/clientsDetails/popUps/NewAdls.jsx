import React, { useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';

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
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showAddAdls ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showAddAdls ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'}`}>
                
                {/* Header */}
                <div className='w-full flex gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                    <ClearIcon className='text-white cursor-pointer' onClick={() => setShowAddAdls(false)} />
                    <h6 className='text-white text-nowrap'>Add ADLs Record</h6>
                </div>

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
                                    className={`border resize-none h-20 py-2 text-[14px] px-2 rounded outline-none ${errors[input.name] ? 'border-red-500' : 'border-gray-200'}`}
                                />
                            ) : (
                                <input
                                    type={input.type}
                                    name={input.name}
                                    value={formData[input.name]}
                                    onChange={handleInputChange}
                                    className={`border py-2 text-[14px] px-2 rounded outline-none ${errors[input.name] ? 'border-red-500' : 'border-gray-200'}`}
                                />
                            )}
                            {errors[input.name] && (
                                <span className='text-red-500 text-xs mt-1'>{errors[input.name]}</span>
                            )}
                        </div>
                    ))}
                </div>

                {/* Footer */}
                <div className="w-full p-4 shadow border-t border-t-gray-200 flex items-center justify-between">
                    <button
                        onClick={() => setShowAddAdls(false)}
                        className='p-2 bg-gray-200 hover:bg-gray-100 rounded border-2 border-gray-300 text-[13px] text-gray-700 transition-colors duration-200'>
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        className='p-2 bg-gray-200 hover:bg-gray-100 rounded border-dotted border-2 border-gray-300 text-[13px] text-gray-700 transition-colors duration-200'>
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddAdls;