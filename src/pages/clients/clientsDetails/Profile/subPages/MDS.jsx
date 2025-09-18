import React, { useState } from 'react';
import { NewMDS } from './subPagesComponents/Popups';
import { sortData, toggleSort } from "../../../../../utils/sorting";
import { ArrowDownUp } from 'lucide-react';


const assessments = [
    {
        residentName: 'John Doe',
        dob: '1950-04-12',
        gender: 'Male',
        admissionDate: '2023-10-01',
        cognitiveStatus: 'Alert, oriented',
        adlFunction: 'Needs assistance with bathing and dressing',
        mood: 'Stable',
        treatments: 'Oxygen therapy',
        assessmentDate: '2024-05-10T10:30',
        completedBy: 'Jane Smith',
        position: 'RN',
    },
];



const MDS = () => {
    const [showMDS, setShowMDS] = useState(false);

    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const sortedItems = sortData(assessments, sortConfig);

    const requestSort = (key) => {
        setSortConfig(toggleSort(sortConfig, key));
    };

    return (
        <div className="px-2 w-full bg-gray-100">
            <div className="flex flex-col mt-2 md:flex-row items-stretch md:items-center justify-between p-2 mb-2 border background-color">
                <h2 className="text-[14px] font-semibold text-gray-700">MDS Assessments</h2>
                <button className='retro-btn back-color text-white' onClick={() => setShowMDS(true)}>New</button>
            </div>
            <div className="w-full border overflow-auto min-h-[62vh]">
                <div className="overflow-x-auto ">
                    <table className="min-w-full text-sm text-gray-800">
                        <thead className="back-color text-white text-[14px] capitalize sticky top-0 z-20">
                            <tr>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Resident
                                            <ArrowDownUp size={12} onClick={() => requestSort('residentName')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Cognitive
                                            <ArrowDownUp size={12} onClick={() => requestSort('cognitiveStatus')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            ADL
                                            <ArrowDownUp size={12} onClick={() => requestSort('adlFunction')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Mood
                                            <ArrowDownUp size={12} onClick={() => requestSort('mood')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Treatment
                                            <ArrowDownUp size={12} onClick={() => requestSort('traetments')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Assesment Date
                                            <ArrowDownUp size={12} onClick={() => requestSort('assessmentDate')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Completed By
                                            <ArrowDownUp size={12} onClick={() => requestSort('immunization')} />
                                        </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody className='background-color'>
                            {sortedItems.map((entry, index) => (
                                <tr key={index} className={`border-b `}>
                                    <td className="px-4 py-2">{entry.residentName}</td>
                                    <td className="px-4 py-2">{entry.cognitiveStatus}</td>
                                    <td className="px-4 py-2">{entry.adlFunction}</td>
                                    <td className="px-4 py-2">{entry.mood}</td>
                                    <td className="px-4 py-2">{entry.treatments}</td>
                                    <td className="px-4 py-2">{new Date(entry.assessmentDate).toLocaleString()}</td>
                                    <td className="px-4 py-2">{entry.completedBy} ({entry.position})</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            <NewMDS showMDS={showMDS} setShowMDS={setShowMDS} />
        </div>
    );
};

export default MDS;
