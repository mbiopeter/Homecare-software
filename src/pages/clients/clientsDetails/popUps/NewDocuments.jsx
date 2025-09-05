import React, { useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';
import { RetroModal } from '../../../../components/RetroModal';

const AddDocuments = ({ setShowAddDocuments, showAddDocuments }) => {
    const [formData, setFormData] = useState({
        documentType: '',
        date: '',
        verificationStatus: '',
        uploadedBy: '',
        remarks: '',
    });
    const [errors, setErrors] = useState({});

    const formInputs = [
        { name: 'documentType', label: 'Document Type', required: true, type: 'text' },
        { name: 'date', label: 'Date', required: true, type: 'date' },
        { name: 'verificationStatus', label: 'Verification Status', required: true, type: 'select', options: ['Verified', 'Pending', 'Rejected'] },
        { name: 'uploadedBy', label: 'Uploaded By', required: true, type: 'text' },
        { name: 'remarks', label: 'Remarks', required: false, type: 'textarea' },
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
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
        
        console.log('Form Submission Payload:', formData);
        setShowAddDocuments(false);
    };

    return (
        <RetroModal open={showAddDocuments} onClose={() => setShowAddDocuments(false)} onSave={handleSave} title="Documents">
            <div className='overflow-x-hidden'>
                {formInputs.map((input) => (
                    <div key={input.name} className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-gray-700'>
                            {input.label} {input.required && <span className='text-red-700'>*</span>}
                        </span>
                        {input.type === 'select' ? (
                            <select
                                name={input.name}
                                value={formData[input.name]}
                                onChange={handleInputChange}
                                className={`retro-input ${errors[input.name] && 'border-red-500'}`}>
                                <option value="">Select</option>
                                {input.options.map(option => (
                                    <option key={option} value={option}>{option}</option>
                                ))}
                            </select>
                        ) : input.type === 'textarea' ? (
                            <textarea
                                name={input.name}
                                value={formData[input.name]}
                                onChange={handleInputChange}
                                className={`retro-input ${errors[input.name] && 'border-red-500'}`}
                            />
                        ) : (
                            <input
                                type={input.type}
                                name={input.name}
                                value={formData[input.name]}
                                onChange={handleInputChange}
                                className={`retro-input ${errors[input.name] && 'border-red-500'}`}
                            />
                        )}
                        {errors[input.name] && <p className="text-red-500 text-xs mt-1">{errors[input.name]}</p>}
                    </div>
                ))}
            </div>

        </RetroModal>
    );
};

export default AddDocuments;