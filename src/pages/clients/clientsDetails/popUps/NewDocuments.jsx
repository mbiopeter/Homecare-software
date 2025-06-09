import React, { useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';

const AddDocuments = ({ setShowAddDocuments, showAddDocuments }) => {
    const [documentType, setDocumentType] = useState('');
    const [date, setDate] = useState('');
    const [verificationStatus, setVerificationStatus] = useState('');
    const [uploadedBy, setUploadedBy] = useState('');
    const [remarks, setRemarks] = useState('');

    const handleSave = () => {
        const payload = {
            documentType,
            date,
            verificationStatus,
            uploadedBy,
            remarks,
        };
        console.log('Form Submission Payload:', payload);
    };

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showAddDocuments ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showAddDocuments ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'}`}>
                <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                    <ClearIcon className='text-white cursor-pointer' onClick={() => setShowAddDocuments(false)} />
                    <h6 className='text-white text-nowrap'>Add Document</h6>
                </div>

                <div className='overflow-x-hidden'>

                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-gray-700'>Document Type <span className='text-red-700'>*</span></span>
                        <input
                            type="text"
                            value={documentType}
                            onChange={(e) => setDocumentType(e.target.value)}
                            className='border py-2 text-gray-700 text-[14px] border-gray-200 px-2  rounded outline-none'
                        />
                    </div>

                    <div className='flex flex-col gap-1 px-4'>
                        <span className='text-[12px] text-gray-700'>Date <span className='text-red-700'>*</span></span>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className='border py-2 text-gray-700 text-[14px] border-gray-200 px-2 rounded outline-none'
                        />
                    </div>

                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-gray-700'>Verification Status <span className='text-red-700'>*</span></span>
                        <select
                            value={verificationStatus}
                            onChange={(e) => setVerificationStatus(e.target.value)}
                            className='border text-gray-700 text-[14px] border-gray-200 px-2 py-2 rounded outline-none'
                        >
                            <option value="">Select</option>
                            <option value="Verified">Verified</option>
                            <option value="Pending">Pending</option>
                            <option value="Rejected">Rejected</option>
                        </select>
                    </div>

                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-gray-700'>Uploaded By <span className='text-red-700'>*</span></span>
                        <input
                            type="text"
                            value={uploadedBy}
                            onChange={(e) => setUploadedBy(e.target.value)}
                            className='border py-2 text-gray-700 text-[14px] border-gray-200 px-2 rounded outline-none'
                        />
                    </div>

                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-gray-700'>Remarks</span>
                        <textarea
                            value={remarks}
                            onChange={(e) => setRemarks(e.target.value)}
                            className='border h-20 resize-none py-2 text-gray-700 text-[14px] border-gray-200 px-2 rounded outline-none'
                        />
                    </div>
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
