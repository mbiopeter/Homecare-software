import React, { useState } from 'react';
import { NewDiagnosis } from './subPagesComponents/Popups';
const diagnoses = [
    {
        code: 'F41.1',
        description: 'GENERALIZED ANXIETY DISORDER',
        date: '4/7/2019',
        resolvedDate: '6/15/2020',
        rank: 'Primary',
        classification: 'Mental Health',
        comments: 'Patient responded well to CBT and medication.',
        confidential: false,
        therapy: true,
    },
    {
        code: 'E11.9',
        description: 'TYPE 2 DIABETES MELLITUS WITHOUT COMPLICATIONS',
        date: '1/12/2015',
        resolvedDate: '',
        rank: 'Primary',
        classification: 'Chronic',
        comments: 'Ongoing condition managed with Metformin.',
        confidential: false,
        therapy: false,
    },
    {
        code: 'I10',
        description: 'ESSENTIAL (PRIMARY) HYPERTENSION',
        date: '3/30/2018',
        resolvedDate: '',
        rank: 'Secondary',
        classification: 'Cardiovascular',
        comments: 'Blood pressure monitored bi-weekly.',
        confidential: false,
        therapy: false,
    },
    {
        code: 'F32.1',
        description: 'MODERATE DEPRESSIVE EPISODE',
        date: '8/22/2020',
        resolvedDate: '12/10/2020',
        rank: 'Secondary',
        classification: 'Mental Health',
        comments: 'Treated with antidepressants and counseling.',
        confidential: true,
        therapy: true,
    },
    {
        code: 'M54.5',
        description: 'LOW BACK PAIN',
        date: '5/5/2021',
        resolvedDate: '7/1/2021',
        rank: 'Tertiary',
        classification: 'Musculoskeletal',
        comments: 'Resolved with physical therapy and rest.',
        confidential: false,
        therapy: true,
    }
];

const Diagnosis = () => {
    const [showDiagnosis, setShowDiagnosis] = useState(false);

    return (
        <div className="px-6 w-full bg-gray-100">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-[14px] font-semibold text-gray-700">Diagnosis</h2>
                <button 
                    className='py-1 px-2 rounded-sm bg-[#3B5998] cursor-pointer text-white font-bold text-[14px]' 
                    onClick={() => setShowDiagnosis(true)}>
                    New
                </button>
            </div>
            <div className={`flex flex-row w-full gap-6`}>
                <div className={`w-full bg-white transition-all ease-linear duration-500 rounded-sm shadow-md overflow-auto`}>
                    <div className="overflow-x-auto md:max-h-60">
                        <table className="min-w-full text-sm text-gray-800">
                            <thead className="bg-[#3B5998] text-white text-[14px] capitalize sticky top-0 z-20">
                                <tr>
                                    <th className="px-4 py-2 text-left text-nowrap">Code</th>
                                    <th className="px-4 py-2 text-left text-nowrap">Description</th>
                                    <th className="px-4 py-2 text-left text-nowrap">Date</th>
                                    <th className="px-4 py-2 text-left text-nowrap">Resolved Date</th>
                                    <th className="px-4 py-2 text-left text-nowrap">Rank</th>
                                    <th className="px-4 py-2 text-left text-nowrap">Classification</th>
                                    <th className="px-4 py-2 text-left text-nowrap">Comments</th>
                                    <th className="px-4 py-2 text-left text-nowrap">Confidential</th>
                                    <th className="px-4 py-2 text-left text-nowrap">Therapy</th>
                                </tr>
                            </thead>
                            <tbody>
                                {diagnoses.map((entry, index) => (
                                    <tr key={index} className={`${index % 2 === 1 && 'bg-gray-200'} border-b border-b-gray-300 last:border-none hover:bg-gray-50`}>
                                        <td className="px-4 py-2">{entry.code}</td>
                                        <td className="px-4 py-2">{entry.description}</td>
                                        <td className="px-4 py-2">{entry.date}</td>
                                        <td className="px-4 py-2">{entry.resolvedDate || '-'}</td>
                                        <td className="px-4 py-2">{entry.rank || '-'}</td>
                                        <td className="px-4 py-2">{entry.classification || '-'}</td>
                                        <td className="px-4 py-2">{entry.comments || '-'}</td>
                                        <td className="px-4 py-2">{entry.confidential ? 'Yes' : 'No'}</td>
                                        <td className="px-4 py-2">{entry.therapy ? 'Yes' : 'No'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <NewDiagnosis showDiagnosis={showDiagnosis} setShowDiagnosis={setShowDiagnosis} />
        </div>
    );
};

export default Diagnosis;
