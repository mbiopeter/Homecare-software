import React, { useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';

const AddNoteList = ({ showAddNoteList, setShowAddNoteList }) => {
    const [date, setDate] = useState('');
    const [notes, setNotes] = useState('');
    const [tags, setTags] = useState('');
    const [caregiverSignature, setCaregiverSignature] = useState('');

    const handleSave = () => {
        const payload = {
        date,
        notes,
        tags,
        caregiverSignature,
        };
        console.log('Note List Payload:', JSON.stringify(payload, null, 4));
        // Add saving logic here
    };

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showAddNoteList ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showAddNoteList ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'}`}>
                <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                    <ClearIcon className='text-white cursor-pointer' onClick={() => setShowAddNoteList(false)} />
                    <h6 className='text-white text-nowrap'>Add Note</h6>
                </div>

                <div className='overflow-x-hidden'>
                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-gray-700'>Date<span className='text-red-700'>*</span></span>
                        <input type="date" value={date} onChange={e => setDate(e.target.value)} className='border py-2 text-gray-700 text-[14px] border-gray-200 px-2 rounded outline-none' />
                    </div>

                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-gray-700'>Notes<span className='text-red-700'>*</span></span>
                        <textarea value={notes} onChange={e => setNotes(e.target.value)} className='border h-24 resize-none py-2 text-gray-700 text-[14px] border-gray-200 px-2 rounded outline-none' />
                    </div>

                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-gray-700'>Tags</span>
                        <input type="text" value={tags} onChange={e => setTags(e.target.value)} className='border py-2 text-gray-700 text-[14px] border-gray-200 px-2 rounded outline-none' placeholder="#Restlessness #NightCare" />
                    </div>

                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-gray-700'>Caregiver Signature</span>
                        <input type="text" value={caregiverSignature} onChange={e => setCaregiverSignature(e.target.value)} className='border py-2 text-gray-700 text-[14px] border-gray-200 px-2 rounded outline-none' placeholder="Signed by: Nurse Amy" />
                    </div>
                </div>

                <div className="w-full p-4 shadow border-t border-t-gray-200 flex items-center justify-between">
                    <button onClick={() => setShowAddNoteList(false)} className='w-25 p-2 bg-gray-200 hover:bg-gray-100 transition-all ease-linear duration-500 rounded border-2 border-gray-300 text-[13px] text-gray-700 cursor-pointer'>Cancel</button>
                    <button onClick={handleSave} className='w-25 p-2 bg-gray-200 hover:bg-gray-100 transition-all ease-linear duration-500 rounded border-dotted border-2 border-gray-300 text-[13px] text-gray-700 cursor-pointer'>Save</button>
                </div>
            </div>
        </div>
    );
};

export default AddNoteList;
