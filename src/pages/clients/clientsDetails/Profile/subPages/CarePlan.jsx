import React, { useState } from 'react';
import { NewCarePlan } from './subPagesComponents/Popups';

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

    return (
        <div className="px-6 w-full bg-gray-100">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-[14px] font-semibold text-gray-700">Care Plan</h2>
                <button
                    className='py-1 px-2 rounded-sm bg-[#3B5998] cursor-pointer text-white font-bold text-[14px]'
                    onClick={() => setShowCarePlan(true)}>
                    New
                </button>
            </div>
            <div className="flex flex-row w-full gap-6">
                <div className="w-full bg-white transition-all ease-linear duration-500 rounded-sm shadow-md overflow-auto">
                    <div className="overflow-x-auto md:max-h-40">
                        <table className="min-w-full text-sm text-gray-800">
                            <thead className="bg-[#3B5998] text-white text-[14px] capitalize sticky top-0 z-20">
                                <tr>
                                    <th className="px-4 py-2 text-left">Goal</th>
                                    <th className="px-4 py-2 text-left">Problem</th>
                                    <th className="px-4 py-2 text-left">Intervention</th>
                                    <th className="px-4 py-2 text-left">Outcome</th>
                                    <th className="px-4 py-2 text-left text-nowrap">Responsible Party</th>
                                    <th className="px-4 py-2 text-left text-nowrap">Start Date</th>
                                    <th className="px-4 py-2 text-left text-nowrap">Review Date</th>
                                    <th className="px-4 py-2 text-left text-nowrap">Status</th>
                                    <th className="px-4 py-2 text-left text-nowrap">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {carePlans.map((entry, index) => (
                                    <tr key={index} className={`${index % 2 === 1 ? 'bg-gray-200' : ''} border-b border-b-gray-300 last:border-none`}>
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
                                                <button className='py-1 px-2 rounded-sm bg-[#ff9822] cursor-pointer text-white font-bold text-[14px]'>
                                                    Discontinue
                                                </button>
                                                <button className='py-1 px-2 rounded-sm bg-[#ff4444] cursor-pointer text-white font-bold text-[14px]'>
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
