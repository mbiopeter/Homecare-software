import React, { useState } from 'react';
import { NewProgNote } from './subPagesComponents/Popups';

const initialNotes = [
    {
        type: 'Follow-up',
        followUpTo: 'Initial assessment on 5/15',
        carePlanItem: 'Medication adherence',
        effectiveDate: '2025-05-18T10:30',
        notes: 'Patient is responding well to medication. Continue monitoring.',
        shiftReport: true,
        report24h: false,
        communicationReport: true,
        editCarePlan: false,
        position: 'RN',
        createdBy: 'Nurse Joy',
        createdDate: '2025-05-18',
    }
];

const ProgNotes = () => {
    const [notes, setNotes] = useState(initialNotes);
    const [showForm, setShowForm] = useState(false);

    return (
        <div className="px-6 w-full bg-gray-100">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-[14px] font-semibold text-gray-700">Progress Notes</h2>
                <button
                    className="py-1 px-2 rounded-sm bg-[#3B5998] text-white font-bold text-[14px]"
                    onClick={() => setShowForm(true)}>
                    New
                </button>
            </div>
            <div className="w-full bg-white rounded-sm shadow-md overflow-auto">
                <div className="overflow-x-auto md:max-h-60">
                    <table className="min-w-full text-sm text-gray-800">
                        <thead className="bg-[#3B5998] text-white text-[14px] capitalize sticky top-0 z-20">
                            <tr>
                                <th className="px-4 py-2 text-left">Type</th>
                                <th className="px-4 py-2 text-left">Follow-up To</th>
                                <th className="px-4 py-2 text-left">Care Plan Item</th>
                                <th className="px-4 py-2 text-left">Effective Date</th>
                                <th className="px-4 py-2 text-left">Show on Shift</th>
                                <th className="px-4 py-2 text-left">24hr Report</th>
                                <th className="px-4 py-2 text-left">Created By</th>
                                <th className="px-4 py-2 text-left">Created Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {notes.map((entry, idx) => (
                                <tr key={idx} className={`${idx % 2 === 1 && 'bg-gray-200'} border-b border-gray-300`}>
                                    <td className="px-4 py-2">{entry.type}</td>
                                    <td className="px-4 py-2">{entry.followUpTo}</td>
                                    <td className="px-4 py-2">{entry.carePlanItem}</td>
                                    <td className="px-4 py-2">{entry.effectiveDate}</td>
                                    <td className="px-4 py-2">{entry.shiftReport ? 'Yes' : 'No'}</td>
                                    <td className="px-4 py-2">{entry.report24h ? 'Yes' : 'No'}</td>
                                    <td className="px-4 py-2">{entry.createdBy} ({entry.position})</td>
                                    <td className="px-4 py-2">{entry.createdDate}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            <NewProgNote showForm={showForm} setShowForm={setShowForm} addNote={note => setNotes(prev => [...prev, note])} />
        </div>
    );
};

export default ProgNotes;
