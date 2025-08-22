import React, { useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';

const AddCustomFields = ({ showAddCustomFields, setShowAddCustomFields }) => {
    const [date, setDate] = useState('');
    const [customFields, setCustomFields] = useState('');
    const [patientPreferences, setPatientPreferences] = useState('');
    const [caregiverNotes, setCaregiverNotes] = useState('');

    const handleSave = () => {
        const payload = {
        date,
        customFields,
        patientPreferences,
        caregiverNotes,
        };
        console.log('Custom Fields Payload:', JSON.stringify(payload,null, 4));
        // Optional: API call or state update here
    };

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showAddCustomFields ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showAddCustomFields ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'}`}>
                <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                    <ClearIcon className='text-white cursor-pointer' onClick={() => setShowAddCustomFields(false)} />
                    <h6 className='text-white text-nowrap'>Add Custom Fields</h6>
                </div>

                <div className='overflow-x-hidden'>
                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-gray-700'>Date<span className='text-red-700'>*</span></span>
                        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className='border py-2 text-gray-700 text-[14px] border-gray-200 px-2  rounded outline-none' />
                    </div>

                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-gray-700'>Custom Fields<span className='text-red-700'>*</span></span>
                        <textarea value={customFields} onChange={(e) => setCustomFields(e.target.value)} className='border h-20 resize-none py-2 text-gray-700 text-[14px] border-gray-200 px-2 rounded outline-none' />
                    </div>

                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-gray-700'>Patient Preferences</span>
                        <textarea value={patientPreferences} onChange={(e) => setPatientPreferences(e.target.value)} className='border h-20 resize-none py-2 text-gray-700 text-[14px] border-gray-200 px-2 rounded outline-none' />
                    </div>

                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-gray-700'>Caregiver Notes</span>
                        <textarea value={caregiverNotes} onChange={(e) => setCaregiverNotes(e.target.value)} className='border h-20 resize-none py-2 text-gray-700 text-[14px] border-gray-200 px-2 rounded outline-none' />
                    </div>
                </div>

                <div className="w-full p-4 shadow border-t border-t-gray-200 flex items-center justify-between">
                    <button onClick={() => setShowAddCustomFields(false)} className='w-25 p-2 bg-gray-200 hover:bg-gray-100 transition-all ease-linear duration-500 rounded border-2 border-gray-300 text-[13px] text-gray-700 cursor-pointer'>Cancel</button>
                    <button onClick={handleSave} className='w-25 p-2 bg-gray-200 hover:bg-gray-100 transition-all ease-linear duration-500 rounded border-dotted border-2 border-gray-300 text-[13px] text-gray-700 cursor-pointer'>Save</button>
                </div>
            </div>
        </div>
    );
};

export default AddCustomFields;
