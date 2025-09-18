import React, { useState } from 'react';
import { NewProgNote } from './subPagesComponents/Popups';
import { sortData, toggleSort } from "../../../../../utils/sorting";
import { ArrowDownUp } from 'lucide-react';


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
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const sortedItems = sortData(notes, sortConfig);

    const requestSort = (key) => {
        setSortConfig(toggleSort(sortConfig, key));
    };
    return (
        <div className="px-2 w-full bg-gray-100">
            <div className="flex flex-col mt-2 md:flex-row items-stretch md:items-center justify-between p-2 mb-2 border background-color">
                <h2 className="text-[14px] font-semibold text-gray-700">Progress Notes</h2>
                <button
                    className="retro-btn back-color text-white"
                    onClick={() => setShowForm(true)}>
                    New
                </button>
            </div>
            <div className="w-full border overflow-auto min-h-[62vh]">
                <div className="overflow-x-auto">
                    <table className="min-w-full text-sm text-gray-800">
                        <thead className="back-color text-white text-[14px] capitalize sticky top-0 z-20">
                            <tr>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Type
                                            <ArrowDownUp size={12} onClick={() => requestSort('type')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Follow up To
                                            <ArrowDownUp size={12} onClick={() => requestSort('followUpTo')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Care Plan Ite
                                            <ArrowDownUp size={12} onClick={() => requestSort('carePlanItem')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Effective Dates
                                            <ArrowDownUp size={12} onClick={() => requestSort('effectiveDate')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Show On Shift
                                            <ArrowDownUp size={12} onClick={() => requestSort('shiftReport')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            24 hr Report
                                            <ArrowDownUp size={12} onClick={() => requestSort('report24h')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Created By
                                            <ArrowDownUp size={12} onClick={() => requestSort('createdBy')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Created Date
                                            <ArrowDownUp size={12} onClick={() => requestSort('createdData')} />
                                        </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody className='background-color'>
                            {sortedItems.map((entry, idx) => (
                                <tr key={idx} className={` border-b`}>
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
