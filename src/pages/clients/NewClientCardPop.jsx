import React, { useState, useRef } from 'react';

// Page structure and field configuration
const pages = ['profile','medications', 'treatment', 'vital', 'document'];

const pageFields = {
    profile: ['name', 'status', 'admin', 'gender', 'phone', 'email','caregiver','primaryInsuarance','policyNumber', 'location', 'exeStatus', 'class', 'respParty1', 'respParty2','Preference'],
    medications: ['medications', 'dosage', 'shedule','reason','instructions'],
    treatment: ['date','title','treatmentName', 'treatedBy', 'description'],
    vital: ['bloodPressure', 'heartRate', 'temperature', 'pulse', 'weight'],
    document: ['documentFile']
};

const selectOptions = {
    status: ['Pending', 'Active', 'Assigned', 'Unassigned'],
    gender: ['Male', 'Female', 'Other'],
    exeStatus: ['Pending', 'In Progress', 'Completed'],
    class: ['A', 'B', 'C']
};

// Reusable input renderer
const FormInput = ({ field, value, onChange, fileRef, onFileChange, dropHandlers, dragOver }) => {
    const label = field === 'documentFile' ? 'Upload Document' : field;
    if (field === 'documentFile') {
        return (
        <div className="col-span-2 flex flex-col" key={field}>
            <label className="text-[13px] mb-[5px] text-gray-700 capitalize">{label}</label>
            <div
            ref={dropHandlers.ref}
            onDragOver={dropHandlers.onDragOver}
            onDragLeave={dropHandlers.onDragLeave}
            onDrop={dropHandlers.onDrop}
            onClick={() => fileRef.current.click()}
            className={`flex items-center justify-center h-40 border-2 border-dashed rounded cursor-pointer transition ${dragOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}>
            <span className="text-sm text-gray-700">
                {value ? value.name : 'Click or drag & drop file here'}
            </span>
            <input
                ref={fileRef}
                type="file"
                accept=".pdf,.doc,.docx,.jpg,.png"
                onChange={(e) => onFileChange(e.target.files[0])}
                className="hidden"
            />
            </div>
        </div>
        );
    }

    if (selectOptions[field]) {
        return (
        <div className="flex flex-col" key={field}>
            <label className="text-[13px] mb-[5px] text-gray-700 capitalize">{label}</label>
            <select
            name={field}
            value={value}
            onChange={onChange}
            className="border border-gray-300 rounded p-2 text-sm focus:outline-none focus:border-blue-500"
            >
            <option value="">Select {field}</option>
            {selectOptions[field].map(option => (
                <option key={option} value={option}>{option}</option>
            ))}
            </select>
        </div>
        );
    }

    return (
        <div className="flex flex-col" key={field}>
        <label className="text-[13px] mb-[5px] text-gray-700 capitalize">{label}</label>
        <input
            type={field.toLowerCase().includes('email') ? 'email':label === 'date' ? 'date' : 'text'}
            name={field}
            value={value}
            onChange={onChange}
            placeholder={`Enter ${field}`}
            className="border border-gray-300 rounded p-2 text-sm focus:outline-none focus:border-blue-500"/>
        </div>
    );
};

const NewClientCardPop = ({ onClose, onSave }) => {
    const [currentPage, setCurrentPage] = useState(0);
    const [clientData, setClientData] = useState(
        Object.fromEntries(Object.values(pageFields).flat().map(field => [field, field === 'documentFile' ? null : '']))
    );

    const fileInputRef = useRef(null);
    const dropRef = useRef(null);
    const [dragOver, setDragOver] = useState(false);

    // Event Handlers
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setClientData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (file) => {
        setClientData(prev => ({ ...prev, documentFile: file }));
    };

    const dropHandlers = {
        ref: dropRef,
        onDragOver: (e) => { e.preventDefault(); setDragOver(true); },
        onDragLeave: () => setDragOver(false),
        onDrop: (e) => {
        e.preventDefault();
        setDragOver(false);
        if (e.dataTransfer.files.length) handleFileChange(e.dataTransfer.files[0]);
        }
    };

    const isCurrentPageValid = () => {
        const fields = pageFields[pages[currentPage]];
        return fields.every(field => {
        const val = clientData[field];
        return field === 'documentFile' ? val instanceof File : val?.trim() !== '';
        });
    };

    const handleNext = () => setCurrentPage(p => p + 1);
    const handlePrevious = () => setCurrentPage(p => p - 1);
    const handleSubmit = () => onSave(clientData);

    const progressPercent = ((currentPage + 1) / pages.length) * 100;

    return (
        <div className="w-full max-w-[700px] h-[90vh] bg-white rounded shadow-lg mx-auto flex flex-col justify-between overflow-hidden">
        <div className="h-[80%]">
            <div className="bg-gray-100 p-4 border-b border-gray-300">
            <h2 className="text-lg font-semibold text-gray-800">New Client - {pages[currentPage].toUpperCase()}</h2>
            <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div style={{ width: `${progressPercent}%` }} className="h-full bg-blue-500 transition-all duration-300" />
            </div>
            </div>

            <div className="p-5 h-[90%] flex flex-col gap-5 justify-start overflow-y-auto">
            {pageFields[pages[currentPage]].map(field => (
                <FormInput
                key={field}
                field={field}
                value={clientData[field]}
                onChange={handleInputChange}
                fileRef={fileInputRef}
                onFileChange={handleFileChange}
                dropHandlers={dropHandlers}
                dragOver={dragOver}
                />
            ))}
            </div>
        </div>

        <div className="flex justify-between items-center mt-4 px-5 my-6">
            <button
            onClick={handlePrevious}
            disabled={currentPage === 0}
            className={`px-4 py-2 text-sm rounded ${currentPage === 0 ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-blue-500 text-white hover:bg-blue-600'}`}>
            Previous
            </button>

            <div className="flex gap-5">
            {currentPage === pages.length - 1 ? (
                <button
                onClick={handleSubmit}
                disabled={!isCurrentPageValid()}
                className={`px-4 py-2 text-sm rounded ${!isCurrentPageValid() ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-green-600 text-white hover:bg-green-700'}`}>
                Submit
                </button>
            ) : (
                <button
                onClick={handleNext}
                disabled={!isCurrentPageValid()}
                className={`px-4 py-2 text-sm rounded ${!isCurrentPageValid() ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-blue-500 text-white hover:bg-blue-600'}`}>
                Next
                </button>
            )}
            <button
                onClick={onClose}
                className="bg-[#cc2b2b] text-sm rounded text-white px-4 py-2 shadow hover:bg-gray-300">
                Cancel
            </button>
            </div>
        </div>
        </div>
    );
};

export default NewClientCardPop;
