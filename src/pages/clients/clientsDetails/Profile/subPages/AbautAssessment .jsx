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
        <div className="px-2 w-full bg-gray-100">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-[14px] font-semibold text-gray-700">Assessments</h2>
                <button
                    className="retro-btn back-color text-white"
                    onClick={() => setShowAssessmentForm(true)}>
                    New
                </button>
            </div>
            <div className="flex flex-row w-full gap-6">
                <div className="w-full transition-all ease-linear duration-500 border overflow-auto">
                    <div className="overflow-x-auto md:max-h-40">
                        <table className="min-w-full text-sm text-gray-800">
                            <thead className="back-color text-white text-[14px] capitalize sticky top-0 z-20">
                                <tr>
                                    <th className="px-4 py-2 text-left">Type</th>
                                    <th className="px-4 py-2 text-left">Date</th>
                                    <th className="px-4 py-2 text-left">Result</th>
                                    <th className="px-4 py-2 text-left">Conducted By</th>
                                    <th className="px-4 py-2 text-left">Status</th>
                                </tr>
                            </thead>
                            <tbody className='background-color'>
                                {sampleAssessments.map((entry, index) => (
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
