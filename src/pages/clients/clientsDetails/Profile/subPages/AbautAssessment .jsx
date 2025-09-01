import React, { useState } from 'react';
import { NewAboutAssessment } from './subPagesComponents/Popups';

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

    return (
        <div className="px-6 w-full bg-gray-100">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-[14px] font-semibold text-gray-700">Assessments</h2>
                <button
                    className="py-1 px-2 rounded-sm bg-[#3B5998] cursor-pointer text-white font-bold text-[14px]"
                    onClick={() => setShowAssessmentForm(true)}>
                    New
                </button>
            </div>
            <div className="flex flex-row w-full gap-6">
                <div className="w-full bg-white transition-all ease-linear duration-500 rounded-sm shadow-md overflow-auto">
                    <div className="overflow-x-auto md:max-h-40">
                        <table className="min-w-full text-sm text-gray-800">
                            <thead className="bg-[#3B5998] text-white text-[14px] capitalize sticky top-0 z-20">
                                <tr>
                                    <th className="px-4 py-2 text-left">Type</th>
                                    <th className="px-4 py-2 text-left">Date</th>
                                    <th className="px-4 py-2 text-left">Result</th>
                                    <th className="px-4 py-2 text-left">Conducted By</th>
                                    <th className="px-4 py-2 text-left">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sampleAssessments.map((entry, index) => (
                                    <tr
                                        key={index}
                                        className={`${index % 2 === 1 ? 'bg-gray-200' : ''} border-b border-b-gray-300 last:border-none`}>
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
