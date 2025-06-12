import React, { useState } from 'react';
import { Delete as DeleteIcon } from '@mui/icons-material';

const CaregiverCertifications = () => {
    const [showCompleted, setShowCompleted] = useState(false);

    const [certifications, setCertifications] = useState([
        { type: '', date: '', frequency: '7 Days', note: '' },
    ]);

    const [evaluations, setEvaluations] = useState([
        { type: '', date: '', frequency: '7 Days', note: '' },
    ]);

    const [careAcademy, setCareAcademy] = useState({
        status: '', location: '', enrolledDate: '', lastActivity: ''
    });

    const toggleCompleted = () => setShowCompleted(!showCompleted);

    const handleChange = (setFunc, list, index, field, value) => {
        const updated = [...list];
        updated[index][field] = value;
        setFunc(updated);
    };

    const addField = (setFunc, list) => {
        setFunc([...list, { type: '', date: '', frequency: '7 Days', note: '' }]);
    };

    const removeField = (setFunc, list, index) => {
        const updated = list.filter((_, i) => i !== index);
        setFunc(updated);
    };

    const collectData = () => {
        const payload = {
            certifications,
            evaluations,
            careAcademy: {
                status: 'In Progress',
                location: 'Online',
                enrolledDate: '2024-12-01',
                lastActivity: '2025-06-10',
            },
        };

    };

    return (
        <div className="py-6 w-full px-10 mx-auto space-y-6 h-[70vh] overflow-auto">
            <div className='flex flex-row justify-end items-center'>
                <div >
                    <button
                        onClick={collectData}
                        className="bg-[#2b2279] text-white px-4 py-2 rounded hover:bg-green-700">
                        Submit
                    </button>
                </div>
            </div>


            {/* Certifications Section */}
            <section className='border border-gray-200 shadow-md p-4'>
                <div className='border-b border-b-gray-300 mb-2'>
                    <h2 className="text-[16px] font-semibold mb-2 text-gray-700">Caregiver Certifications</h2>
                </div>
                
                {certifications.map((item, index) => (
                    <div key={index} className="flex flex-wrap items-center gap-5 mb-2 relative bg-gray-50 py-2">
                        <div className='flex flex-row gap-2 items-center'>
                            <label className='text-[14px] text-gray-500'>NAME</label>
                            <select
                                value={item.type}
                                onChange={(e) => handleChange(setCertifications, certifications, index, 'type', e.target.value)}
                                className="border border-gray-300 outline-blue-400 p-2 rounded w-60 text-gray-700">
                                <option value="">Select a Certification...</option>
                                <option value="CPR">CPR</option>
                                <option value="First Aid">First Aid</option>
                                <option value="HIPAA">HIPAA</option>
                            </select>
                        </div>
                        <div className='flex flex-row gap-2 items-center'>
                            <label className='text-[14px] text-gray-500'>EXP. DATE</label>
                            <input
                                className='border border-gray-300 outline-blue-400 p-2 rounded text-gray-700'
                                type="date"
                                value={item.date}
                                onChange={(e) => handleChange(setCertifications, certifications, index, 'date', e.target.value)}/>
                        </div>
                        <div className='flex flex-row gap-2 items-center'>
                            <label className='text-[14px] text-gray-500'>REMINDER</label>
                            <select
                                className='border border-gray-300 outline-blue-400 p-2 rounded text-gray-700'
                                value={item.frequency}
                                onChange={(e) => handleChange(setCertifications, certifications, index, 'frequency', e.target.value)}>
                                <option>7 Days</option>
                                <option>14 Days</option>
                                <option>30 Days</option>
                            </select>
                        </div>
                        <div className='flex flex-row gap-2 items-center'>
                            <label className='text-[14px] text-gray-500'>NOTE</label>
                            <input
                                type="text"
                                value={item.note}
                                placeholder="Note"
                                onChange={(e) => handleChange(setCertifications, certifications, index, 'note', e.target.value)}
                                className="border p-2 border-gray-300 outline-blue-400 rounded flex-1 text-gray-700"/>
                        </div>
                        {index > 0 && (
                            <DeleteIcon
                                onClick={() => removeField(setCertifications, certifications, index)}
                                className="text-red-500 cursor-pointer hover:text-red-700"/>
                        )}
                    </div>
                ))}
                <button
                    onClick={() => addField(setCertifications, certifications)}
                    className="bg-[#2d21ce] cursor-pointer text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
                    + Add another certification
                </button>
            </section>

            {/* Evaluations Section */}
            <section className='border border-gray-200 shadow-md p-4'>
                <div className='border-b border-b-gray-300 mb-2'>
                    <h2 className="text-[16px] font-semibold mb-2 text-gray-700">Caregiver Evaluations</h2>
                </div>
                {evaluations.map((item, index) => (
                    <div key={index} className="flex flex-wrap items-center gap-5 mb-2 relative bg-gray-50 py-2">
                        <div className='flex flex-row gap-2 items-center'>
                            <label className='text-[14px] text-gray-500'>NAME</label>
                            <select
                                value={item.type}
                                onChange={(e) => handleChange(setEvaluations, evaluations, index, 'type', e.target.value)}
                                className="border p-2 rounded w-60 border-gray-300 outline-blue-400 text-gray-700 ">
                                <option value="">Select an Evaluation...</option>
                                <option value="Quarterly Review">Quarterly Review</option>
                                <option value="Annual Evaluation">Annual Evaluation</option>
                            </select>
                        </div>
                        <div className='flex flex-row gap-2 items-center'>
                            <label className='text-[14px] text-gray-500'>EXP. DATE</label>
                            <input
                                type="date"
                                value={item.date}
                                onChange={(e) => handleChange(setEvaluations, evaluations, index, 'date', e.target.value)}
                                className="border p-2 rounded  border-gray-300 outline-blue-400 text-gray-700"/>
                        </div>
                        <div className='flex flex-row gap-2 items-center'>
                            <label className='text-[14px] text-gray-500'>REMINDER</label>
                            <select
                                value={item.frequency}
                                onChange={(e) => handleChange(setEvaluations, evaluations, index, 'frequency', e.target.value)}
                                className="border p-2 rounded  border-gray-300 outline-blue-400 text-gray-700">
                                <option>7 Days</option>
                                <option>14 Days</option>
                                <option>30 Days</option>
                            </select>
                        </div>
                        <div className='flex flex-row gap-2 items-center'>
                            <label className='text-[14px] text-gray-500'>NOTE</label>
                            <input
                                type="text"
                                value={item.note}
                                placeholder="Note"
                                onChange={(e) => handleChange(setEvaluations, evaluations, index, 'note', e.target.value)}
                                className="border p-2 rounded flex-1 border-gray-300 outline-blue-400 text-gray-700"/>
                        </div>
                        {index > 0 && (
                            <DeleteIcon
                                onClick={() => removeField(setEvaluations, evaluations, index)}
                                className="text-red-500 cursor-pointer hover:text-red-700"/>
                        )}
                    </div>
                ))}
                <button
                    onClick={() => addField(setEvaluations, evaluations)}
                    className="bg-[#2d21ce] cursor-pointer text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
                    + Add another evaluation
                </button>
            </section>

            {/* Care Plan Signatures */}
            <section className='border border-gray-200 shadow-md p-4'>
                <div className='border-b border-b-gray-300 mb-2'>
                    <h2 className="text-[16px] font-semibold mb-2 text-gray-700">Care Plan Signatures</h2>
                </div>
                <div className="border border-gray-300 p-3 text-center rounded-md text-gray-500 text-[14px] italic">
                    No signatures stored (or no care plans found)
                </div>
            </section>

            {/* CareAcademy Section */}
            <section className='border border-gray-200 shadow-md p-4'>
                <div className='border-b border-b-gray-300 mb-2'>
                    <h2 className="text-[16px] font-semibold mb-2 text-gray-700">CareAcademy</h2>
                </div>

                <div className="flex flex-wrap gap-x-12 gap-y-4 bg-gray-50 py-4 px-2">
                    <div className='flex flex-row gap-2 items-center w-[45%]'>
                        <label className='text-[14px] text-gray-500 w-28'>STATUS</label>
                        <select
                            value={careAcademy.status}
                            onChange={(e) => setCareAcademy({ ...careAcademy, status: e.target.value })}
                            className="border p-2 rounded w-full border-gray-300 outline-blue-400 text-gray-700">
                            <option value="">Select status</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                            <option value="Not Started">Not Started</option>
                        </select>
                    </div>

                    <div className='flex flex-row gap-2 items-center w-[45%]'>
                        <label className='text-[14px] text-gray-500 w-28'>LOCATION</label>
                        <input
                            type="text"
                            value={careAcademy.location}
                            onChange={(e) => setCareAcademy({ ...careAcademy, location: e.target.value })}
                            placeholder="e.g. Online"
                            className="border p-2 rounded w-full border-gray-300 outline-blue-400 text-gray-700"/>
                    </div>

                    <div className='flex flex-row gap-2 items-center w-[45%]'>
                        <label className='text-[14px] text-gray-500 w-28'>ENROLLED</label>
                        <input
                            type="date"
                            value={careAcademy.enrolledDate}
                            onChange={(e) => setCareAcademy({ ...careAcademy, enrolledDate: e.target.value })}
                            className="border p-2 rounded w-full border-gray-300 outline-blue-400 text-gray-700"/>
                    </div>

                    <div className='flex flex-row gap-2 items-center w-[45%]'>
                        <label className='text-[14px] text-gray-500 w-28'>LAST ACTIVITY</label>
                        <input
                            type="date"
                            value={careAcademy.lastActivity}
                            onChange={(e) => setCareAcademy({ ...careAcademy, lastActivity: e.target.value })}
                            className="border p-2 rounded w-full border-gray-300 outline-blue-400 text-gray-700"/>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CaregiverCertifications;
