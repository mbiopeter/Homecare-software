import React, { useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';

const VisitPop = ({ isModalOpen, onClose, visitData }) => {
    const [form, setForm] = useState({
        date: visitData?.date || '',
        startTime: visitData?.startTime || '',
        endTime: visitData?.endTime || '',
        caregiver: visitData?.caregiver || '',
        service: visitData?.service || '',
    });

    const handleChange = (key, value) => {
        setForm(prev => ({ ...prev, [key]: value }));
    };

    const handleSave = () => {
        console.log('Visit Form:', form);
        onClose();
    };

    const caregivers = ['John Doe', 'Jane Smith', 'Michael Lee'];
    const services = ['Physical Therapy', 'Counseling', 'Home Visit'];

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${isModalOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all duration-300 ${isModalOpen ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'}`}>
            <div className="sticky top-0 flex justify-between items-center p-2 bg-gray-700">
            <ClearIcon className="text-white cursor-pointer" onClick={onClose} />
            <h2 className="text-white text-[16px] font-semibold">Assign Caregiver</h2>
            </div>

            <div className="p-4 space-y-6">
                <fieldset className="space-y-3 border p-3 rounded border-gray-300">
                    <legend className="text-sm font-semibold px-2 text-gray-600">Visit Details</legend>

                    {/* Caregiver - Select */}
                    <div className="flex flex-col gap-1">
                        <label className="text-[14px] text-gray-700">Caregiver</label>
                        <select
                            value={form.caregiver}
                            onChange={(e) => handleChange('caregiver', e.target.value)}
                            className="w-full border px-3 py-2 rounded text-sm text-gray-700 border-gray-300 outline-blue-700">
                            <option value="">-- Select Caregiver --</option>
                            {caregivers.map((c, i) => (
                            <option key={i} value={c}>{c}</option>
                            ))}
                        </select>
                    </div>

                    {/* Service - Select */}
                    <div className="flex flex-col gap-1">
                        <label className="text-[14px] text-gray-700">Service</label>
                        <select
                            value={form.service}
                            onChange={(e) => handleChange('service', e.target.value)}
                            className="w-full border px-3 py-2 rounded text-sm text-gray-700 border-gray-300 outline-blue-700">
                            <option value="">-- Select Service --</option>
                            {services.map((s, i) => (
                            <option key={i} value={s}>{s}</option>
                            ))}
                        </select>
                    </div>

                    {/* Date */}
                    <div className="flex flex-col gap-1">
                    <label className="text-[14px] text-gray-700">Date</label>
                    <input
                        type="date"
                        value={form.date}
                        onChange={(e) => handleChange('date', e.target.value)}
                        className="w-full border px-3 py-2 rounded text-sm text-gray-700 border-gray-300 outline-blue-700"
                    />
                    </div>

                    {/* Start and End Time */}
                    <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex flex-col gap-1 w-full">
                        <label className="text-[14px] text-gray-700">Start Time</label>
                        <input
                        type="time"
                        value={form.startTime}
                        onChange={(e) => handleChange('startTime', e.target.value)}
                        className="w-full border px-3 py-2 rounded text-sm text-gray-700 border-gray-300 outline-blue-700"
                        />
                    </div>
                    <div className="flex flex-col gap-1 w-full">
                        <label className="text-[14px] text-gray-700">End Time</label>
                        <input
                        type="time"
                        value={form.endTime}
                        onChange={(e) => handleChange('endTime', e.target.value)}
                        className="w-full border px-3 py-2 rounded text-sm text-gray-700 border-gray-300 outline-blue-700"
                        />
                    </div>
                    </div>
                </fieldset>
            </div>

            <div className="p-4 flex justify-end">
                <button onClick={onClose} className="mr-2 px-4 py-2 text-sm bg-gray-200 rounded hover:bg-gray-300">Cancel</button>
                <button onClick={handleSave} className="px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700">Save</button>
            </div>
        </div>
        </div>
    );
};

export default VisitPop;
