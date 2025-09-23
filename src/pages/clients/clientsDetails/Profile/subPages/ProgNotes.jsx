import React, { useState } from 'react';
import { NewProgNote } from './subPagesComponents/Popups';
import { sortData, toggleSort } from "../../../../../utils/sorting";
import { ArrowDownUp } from 'lucide-react';

const initialGoals = [
    {
        patient: 'Patient',
        category: 'Wound Care',
        status: 'Not Started',
        title: 'Reduce wound size by 50% within 4 weeks',
        details: 'Baseline: 4 cm² - Target: 2 cm² - Due: 10/2/2025',
        progress: 0,
        lastProgress: 'Last: —',
        createdBy: 'RN Taylor',
        createdAt: '2025-09-06'
    },
    {
        patient: 'Patient',
        category: 'Medication Adherence',
        status: 'In Progress',
        signed: 'Signed',
        title: 'Take insulin as ordered before meals for 14 consecutive days',
        details: 'Baseline: 60 % - Target: 100 % - Due: 9/20/2025',
        progress: 50,
        lastProgress: 'Last: 85%',
        createdBy: 'RN Drew',
        createdAt: '2025-09-03'
    },
    {
        patient: 'Patient',
        category: 'Mobility',
        status: 'In Progress',
        signed: 'Signed',
        title: 'Ambulate 50m with cane without dizziness by 09/30',
        details: 'Baseline: 10 m - Target: 50 m - Due: 9/30/2025',
        progress: 75,
        lastProgress: 'Last: 30 m',
        createdBy: 'RN Taylor',
        createdAt: '2025-09-01'
    }
];

const ProgNotes = () => {
    const [notes, setNotes] = useState(initialGoals);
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
                                            Category
                                            <ArrowDownUp size={12} onClick={() => requestSort('category')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Title
                                            <ArrowDownUp size={12} onClick={() => requestSort('title')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Status
                                            <ArrowDownUp size={12} onClick={() => requestSort('status')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Details
                                            <ArrowDownUp size={12} onClick={() => requestSort('details')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Progress
                                            <ArrowDownUp size={12} onClick={() => requestSort('progress')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Last Progress
                                            <ArrowDownUp size={12} onClick={() => requestSort('lastProgress')} />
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
                                            <ArrowDownUp size={12} onClick={() => requestSort('createdAt')} />
                                        </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody className='background-color'>
                            {sortedItems.map((entry, idx) => (
                                <tr key={idx} className={` border-b`}>
                                    <td className="px-4 py-2">{entry.category}</td>
                                    <td className="px-4 py-2">{entry.title}</td>
                                    <td className="px-4 py-2">{entry.status}</td>
                                    <td className="px-4 py-2">{entry.details}</td>
                                    <td className="px-4 py-2">{entry.progress}%</td>
                                    <td className="px-4 py-2">{entry.lastProgress}</td>
                                    <td className="px-4 py-2">{entry.createdBy}</td>
                                    <td className="px-4 py-2">{entry.createdAt}</td>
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
