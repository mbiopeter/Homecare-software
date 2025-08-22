import React, { useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';

const AddAdls = ({ showAddAdls, setShowAddAdls }) => {
    const [incidentType, setIncidentType] = useState('');
    const [date, setDate] = useState('');
    const [dailyTasksCompleted, setDailyTasksCompleted] = useState('');
    const [mobilityStatus, setMobilityStatus] = useState('');
    const [assistanceRequired, setAssistanceRequired] = useState('');
    const [cognitiveFunctioning, setCognitiveFunctioning] = useState('');
    const [caregiverComment, setCaregiverComment] = useState('');

    const handleSave = () => {
        const payload = {
            incidentType,
            date,
            dailyTasksCompleted,
            mobilityStatus,
            assistanceRequired,
            cognitiveFunctioning,
            caregiverComment,
        };
        console.log('ADL Payload:', JSON.stringify(payload, null, 4));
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
                <div className='overflow-x-hidden'>
                    {/* Incident Type */}
                    <div className='flex flex-col gap-1 p-4'>
                        <label className='text-[12px] text-gray-700'>Incident Type</label>
                        <input
                            type="text"
                            value={incidentType}
                            onChange={(e) => setIncidentType(e.target.value)}
                            className='border py-2 text-[14px] border-gray-200 px-2 rounded outline-none'
                        />
                    </div>

                    {/* Date */}
                    <div className='flex flex-col gap-1 p-4'>
                        <label className='text-[12px] text-gray-700'>Date</label>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className='border py-2 text-[14px] border-gray-200 px-2 rounded outline-none'
                        />
                    </div>

                    {/* Daily Tasks Completed */}
                    <div className='flex flex-col gap-1 p-4'>
                        <label className='text-[12px] text-gray-700'>Daily Tasks Completed</label>
                        <input
                            type="text"
                            value={dailyTasksCompleted}
                            onChange={(e) => setDailyTasksCompleted(e.target.value)}
                            className='border py-2 text-[14px] border-gray-200 px-2 rounded outline-none'
                        />
                    </div>

                    {/* Mobility Status */}
                    <div className='flex flex-col gap-1 p-4'>
                        <label className='text-[12px] text-gray-700'>Mobility Status</label>
                        <input
                            type="text"
                            value={mobilityStatus}
                            onChange={(e) => setMobilityStatus(e.target.value)}
                            className='border py-2 text-[14px] border-gray-200 px-2 rounded outline-none'
                        />
                    </div>

                    {/* Assistance Required */}
                    <div className='flex flex-col gap-1 p-4'>
                        <label className='text-[12px] text-gray-700'>Assistance Required</label>
                        <input
                            type="text"
                            value={assistanceRequired}
                            onChange={(e) => setAssistanceRequired(e.target.value)}
                            className='border py-2 text-[14px] border-gray-200 px-2 rounded outline-none'
                        />
                    </div>

                    {/* Cognitive Functioning */}
                    <div className='flex flex-col gap-1 p-4'>
                        <label className='text-[12px] text-gray-700'>Cognitive Functioning</label>
                        <input
                            type="text"
                            value={cognitiveFunctioning}
                            onChange={(e) => setCognitiveFunctioning(e.target.value)}
                            className='border py-2 text-[14px] border-gray-200 px-2 rounded outline-none'
                        />
                    </div>

                    {/* Caregiver Comment */}
                    <div className='flex flex-col gap-1 p-4'>
                        <label className='text-[12px] text-gray-700'>Caregiver Comment</label>
                        <textarea
                            value={caregiverComment}
                            onChange={(e) => setCaregiverComment(e.target.value)}
                            className='border resize-none h-20 py-2 text-[14px] border-gray-200 px-2 rounded outline-none'
                        />
                    </div>
                </div>

                {/* Footer */}
                <div className="w-full p-4 shadow border-t border-t-gray-200 flex items-center justify-between">
                    <button
                        onClick={() => setShowAddAdls(false)}
                        className='p-2 bg-gray-200 hover:bg-gray-100 rounded border-2 border-gray-300 text-[13px] text-gray-700'>
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        className='p-2 bg-gray-200 hover:bg-gray-100 rounded border-dotted border-2 border-gray-300 text-[13px] text-gray-700'>
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddAdls;
