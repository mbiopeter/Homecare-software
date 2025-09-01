import React, { useState } from 'react';
import { NewMDS } from './subPagesComponents/Popups';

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

    return (
        <div className="px-6 w-full bg-gray-100">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-[14px] font-semibold text-gray-700">MDS Assessments</h2>
                <button className='py-1 px-2 rounded-sm bg-[#3B5998] cursor-pointer text-white font-bold text-[14px]' onClick={() => setShowMDS(true)}>New</button>
            </div>
            <div className="w-full bg-white rounded-sm shadow-md overflow-auto">
                <div className="overflow-x-auto md:max-h-40">
                    <table className="min-w-full text-sm text-gray-800">
                        <thead className="bg-[#3B5998] text-white text-[14px] capitalize sticky top-0 z-20">
                            <tr>
                                <th className="px-4 py-2 text-left">Resident</th>
                                <th className="px-4 py-2 text-left">Cognitive</th>
                                <th className="px-4 py-2 text-left">ADL</th>
                                <th className="px-4 py-2 text-left">Mood</th>
                                <th className="px-4 py-2 text-left">Treatments</th>
                                <th className="px-4 py-2 text-left">Assessment Date</th>
                                <th className="px-4 py-2 text-left">Completed By</th>
                            </tr>
                        </thead>
                        <tbody>
                            {assessments.map((entry, index) => (
                                <tr key={index} className={`${index % 2 === 1 ? 'bg-gray-200' : ''} border-b border-b-gray-300 `}>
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
