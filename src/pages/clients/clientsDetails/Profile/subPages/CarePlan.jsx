import React, { useState } from 'react';
import { NewCarePlan } from './subPagesComponents/Popups';
import { sortData, toggleSort } from "../../../../../utils/sorting";
import { ArrowDownUp } from 'lucide-react';

const carePlans = [
    {
        goal: 'Improve mobility',
        problem: 'Limited range of motion in left knee',
        intervention: 'Daily physical therapy',
        outcome: 'Walk unaided within 4 weeks',
        responsibleParty: 'Physiotherapist',
        startDate: '2024-04-15',
        reviewDate: '2024-05-15',
        status: 'Ongoing',
    },
    {
        goal: 'Improve dietary habits',
        problem: 'Poor nutrition intake',
        intervention: 'Dietician consultation and monitoring',
        outcome: 'Meet daily calorie requirement consistently',
        responsibleParty: 'Dietician',
        startDate: '2024-04-10',
        reviewDate: '2024-05-10',
        status: 'Ongoing',
    },
];

const CarePlan = () => {
    const [showCarePlan, setShowCarePlan] = useState(false);

    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const sortedItems = sortData(carePlans, sortConfig);

    const requestSort = (key) => {
        setSortConfig(toggleSort(sortConfig, key));
    };

    return (
        <div className="px-2 w-full">
            <div className="flex flex-col mt-2 md:flex-row items-stretch md:items-center justify-between p-2 mb-2 border background-color">
                <h2 className="text-[14px] font-semibold text-gray-700">Care Plan</h2>
                <button
                    className=' text-white back-color retro-btn'
                    onClick={() => setShowCarePlan(true)}>
                    New
                </button>
            </div>
            <div className="flex flex-row w-full gap-6 ">
                <div className="w-full transition-all ease-linear duration-500 border overflow-auto min-h-[62vh]">
                    <div className="overflow-x-auto ">
                        <table className="min-w-full text-sm text-gray-800">
                            <thead className="back-color text-white text-[14px] capitalize sticky top-0 z-20">
                                <tr>
                                    <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Goal
                                            <ArrowDownUp size={12} onClick={() => requestSort('goal')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Problem
                                            <ArrowDownUp size={12} onClick={() => requestSort('problem')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Intervention
                                            <ArrowDownUp size={12} onClick={() => requestSort('intervention')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left">Outcome</th>
                                    <th className="px-4 py-2 text-left text-nowrap">
                                        <div className='flex gap-2 items-center'>
                                            Responsible Party
                                            <ArrowDownUp size={12} onClick={() => requestSort('responsibleParty')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left text-nowrap">
                                        <div className='flex gap-2 items-center'>
                                            Start Date
                                            <ArrowDownUp size={12} onClick={() => requestSort('startDate')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left text-nowrap">
                                        <div className='flex gap-2 items-center'>
                                            Reviw Date
                                            <ArrowDownUp size={12} onClick={() => requestSort('reviewDate')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left text-nowrap">
                                        <div className='flex gap-2 items-center'>
                                            Status
                                            <ArrowDownUp size={12} onClick={() => requestSort('status')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left text-nowrap">Action</th>
                                </tr>
                            </thead>
                            <tbody className='background-color'>
                                {sortedItems.map((entry, index) => (
                                    <tr key={index} className={` border-b  last:border-none`}>
                                        <td className="px-4 py-2">{entry.goal}</td>
                                        <td className="px-4 py-2">{entry.problem}</td>
                                        <td className="px-4 py-2">{entry.intervention}</td>
                                        <td className="px-4 py-2">{entry.outcome}</td>
                                        <td className="px-4 py-2">{entry.responsibleParty}</td>
                                        <td className="px-4 py-2">{entry.startDate}</td>
                                        <td className="px-4 py-2">{entry.reviewDate}</td>
                                        <td className="px-4 py-2">{entry.status}</td>
                                        <td>
                                            <div className='flex flex-row gap-3 items-center justify-center'>
                                                <button className='retro-btn bg-[#ff9822] text-white font-bold text-[14px]'>
                                                    Discontinue
                                                </button>
                                                <button className='retro-btn bg-[#ff4444] text-white font-bold text-[14px]'>
                                                    Remove
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <NewCarePlan showCarePlan={showCarePlan} setShowCarePlan={setShowCarePlan} />
        </div>
    );
};

export default CarePlan;
