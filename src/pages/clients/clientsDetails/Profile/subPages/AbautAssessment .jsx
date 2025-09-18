import React, { useState } from 'react';
import { NewAboutAssessment } from './subPagesComponents/Popups';
import { sortData, toggleSort } from "../../../../../utils/sorting";
import { ArrowDownUp } from 'lucide-react';

const sampleAssessments = [
    {
        type: 'Pain Assessment',
        date: '2025-05-15',
        result: 'Patient reports mild pain on movement.',
        conductedBy: 'Nurse Amy',
        status: 'Completed',
    },
    {
        type: 'Fall Risk',
        date: '2025-05-10',
        result: 'Low risk; patient ambulates independently.',
        conductedBy: 'Nurse Mike',
        status: 'Completed',
    },
];

const AbautAssessment = () => {
    const [showAssessmentForm, setShowAssessmentForm] = useState(false);
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const sortedItems = sortData(sampleAssessments, sortConfig);

    const requestSort = (key) => {
        setSortConfig(toggleSort(sortConfig, key));
    };
    return (
        <div className="px-2 w-full bg-gray-100">
            <div className="flex flex-col mt-2 md:flex-row items-stretch md:items-center justify-between p-2 mb-2 border background-color">
                <h2 className="text-[14px] font-semibold text-gray-700">Assessments</h2>
                <button
                    className="retro-btn back-color text-white"
                    onClick={() => setShowAssessmentForm(true)}>
                    New
                </button>
            </div>
            <div className="flex flex-row w-full gap-6 ">
                <div className="w-full transition-all ease-linear duration-500 border overflow-auto min-h-[62vh]">
                    <div className="overflow-x-aut">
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
                                            Date
                                            <ArrowDownUp size={12} onClick={() => requestSort('date')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Result
                                            <ArrowDownUp size={12} onClick={() => requestSort('result')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Conducted By
                                            <ArrowDownUp size={12} onClick={() => requestSort('conductedBy')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Status
                                            <ArrowDownUp size={12} onClick={() => requestSort('status')} />
                                        </div>
                                    </th>
                                </tr>
                            </thead>
                            <tbody className='background-color'>
                                {sortedItems.map((entry, index) => (
                                    <tr
                                        key={index}
                                        className={`border-b last:border-none`}>
                                        <td className="px-4 py-2">{entry.type}</td>
                                        <td className="px-4 py-2">{entry.date}</td>
                                        <td className="px-4 py-2">{entry.result}</td>
                                        <td className="px-4 py-2">{entry.conductedBy}</td>
                                        <td className="px-4 py-2">{entry.status}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <NewAboutAssessment showAssessmentForm={showAssessmentForm} setShowAssessmentForm={setShowAssessmentForm} />
        </div>
    );
};

export default AbautAssessment;
