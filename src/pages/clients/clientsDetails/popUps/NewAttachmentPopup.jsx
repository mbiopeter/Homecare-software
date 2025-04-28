// NewAttachmentPopup.jsx
import React, { useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';

const NewAttachmentPopup = ({ show, onClose, onAdd }) => {
    const [newPatientName, setNewPatientName] = useState("");
    const [newPatientDocuments, setNewPatientDocuments] = useState(null);
    const [newPhotosUploaded, setNewPhotosUploaded] = useState(null);
    const [newConsentForms, setNewConsentForms] = useState(null);

    const resetForm = () => {
        setNewPatientName("");
        setNewPatientDocuments(null);
        setNewPhotosUploaded(null);
        setNewConsentForms(null);
    };

    const handleClosePopup = () => {
        resetForm();
        onClose();
    };

    const handleFileChange = (e, setterFunction) => {
        if (e.target.files && e.target.files[0]) {
            setterFunction(e.target.files[0]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Create form data object to pass to parent component
        const formData = {
            name: newPatientName,
            patientDocuments: newPatientDocuments,
            photosUploaded: newPhotosUploaded,
            consentForms: newConsentForms,
            date: new Date().toISOString().split('T')[0]
        };
        
        // Call the onAdd function passed from parent
        onAdd(formData);
        
        // Close popup and reset form
        handleClosePopup();
    };

    if (!show) return null;

    return (
        <>
            <div className="bg-gray-100 p-4 border-b border-gray-300 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-800">Add New Attachment</h2>
                <button 
                    onClick={handleClosePopup}
                    className="text-gray-500 hover:text-gray-700">
                    <CloseIcon />
                </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-[20px]">
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="patientName">
                        Patient Name
                    </label>
                    <input 
                        type="text" 
                        id="patientName"
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        value={newPatientName}
                        onChange={(e) => setNewPatientName(e.target.value)}
                        required
                    />
                </div>
                
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="patientDocuments">
                        Patient Medical Forms
                    </label>
                    <input 
                        type="file" 
                        id="patientDocuments"
                        accept=".pdf, .doc, .docx"
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        onChange={(e) => handleFileChange(e, setNewPatientDocuments)}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                        {newPatientDocuments ? newPatientDocuments.name : "No file selected"}
                    </p>
                </div>
                
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="photosUploaded">
                        Photos
                    </label>
                    <input 
                        type="file" 
                        id="photosUploaded"
                        accept=".jpg, .jpeg, .png"
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        onChange={(e) => handleFileChange(e, setNewPhotosUploaded)}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                        {newPhotosUploaded ? newPhotosUploaded.name : "No file selected"}
                    </p>
                </div>
                
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="consentForms">
                        Signed Consent Forms
                    </label>
                    <input 
                        type="file" 
                        id="consentForms"
                        accept=".pdf, .doc, .docx"
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        onChange={(e) => handleFileChange(e, setNewConsentForms)}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                        {newConsentForms ? newConsentForms.name : "No file selected"}
                    </p>
                </div>
                
                <div className="flex justify-end mt-6">
                    <button
                        type="button"
                        onClick={handleClosePopup}
                        className="bg-gray-200 text-[12px] rounded-[2px] font-[500] w-[100px] text-gray-700 cursor-pointer px-[6px] py-[5px] shadow-md hover:bg-gray-300 mr-2">
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="bg-blue-500 text-[12px] rounded-[2px] font-[500] w-[100px] text-white cursor-pointer px-[6px] py-[5px] shadow-md hover:bg-blue-600">
                        Add Attachment
                    </button>
                </div>
            </form>
        </>
    );
};

export default NewAttachmentPopup;