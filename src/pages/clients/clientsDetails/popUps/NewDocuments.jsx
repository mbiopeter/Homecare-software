import React, { useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';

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
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showAddDocuments ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showAddDocuments ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'}`}>
                <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                    <ClearIcon className='text-white cursor-pointer' onClick={() => setShowAddDocuments(false)} />
                    <h6 className='text-white text-nowrap'>Add Document</h6>
                </div>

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
                                    className={`border text-gray-700 text-[14px] px-2 py-2 rounded outline-none ${errors[input.name] ? 'border-red-500' : 'border-gray-200'}`}
                                >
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
                                    className={`border h-20 resize-none py-2 text-gray-700 text-[14px] px-2 rounded outline-none ${errors[input.name] ? 'border-red-500' : 'border-gray-200'}`}
                                />
                            ) : (
                                <input
                                    type={input.type}
                                    name={input.name}
                                    value={formData[input.name]}
                                    onChange={handleInputChange}
                                    className={`border py-2 text-gray-700 text-[14px] px-2 rounded outline-none ${errors[input.name] ? 'border-red-500' : 'border-gray-200'}`}
                                />
                            )}
                            {errors[input.name] && <p className="text-red-500 text-xs mt-1">{errors[input.name]}</p>}
                        </div>
                    ))}
                </div>

                <div className="w-full p-4 shadow border-t border-t-gray-200 flex items-center justify-between">
                    <button onClick={() => setShowAddDocuments(false)} className='w-25 p-2 bg-gray-200 hover:bg-gray-100 transition-all ease-linear duration-500 rounded border-2 border-gray-300 text-[13px] text-gray-700 cursor-pointer'>
                        Cancel
                    </button>
                    <button onClick={handleSave} className='w-25 p-2 bg-gray-200 hover:bg-gray-100 transition-all ease-linear duration-500 rounded border-dotted border-2 border-gray-300 text-[13px] text-gray-700 cursor-pointer'>
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddDocuments;