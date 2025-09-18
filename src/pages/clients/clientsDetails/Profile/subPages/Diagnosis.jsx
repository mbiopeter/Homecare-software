import React, { useState } from 'react';
import { NewDiagnosis } from './subPagesComponents/Popups';
import { sortData, toggleSort } from "../../../../../utils/sorting";
import { ArrowDownUp } from 'lucide-react';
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
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const sortedItems = sortData(diagnoses, sortConfig);

    const requestSort = (key) => {
        setSortConfig(toggleSort(sortConfig, key));
    };

    return (
        <div className="px-2 w-full ">
            <div className="flex flex-col mt-2 md:flex-row items-stretch md:items-center justify-between p-2 mb-2 border background-color">
                <h2 className="text-[14px] font-semibold text-gray-700">Diagnosis</h2>
                <button 
                    className='retro-btn back-color text-white' 
                    onClick={() => setShowDiagnosis(true)}>
                    New
                </button> 
            </div>
            <div className={`flex flex-row w-full gap-6 min-h-[62vh]`}>
                <div className={`w-full transition-all ease-linear duration-500 border overflow-auto`}>
                    <div className="overflow-x-auto ">
                        <table className="min-w-full text-sm text-gray-800">
                            <thead className="back-color text-white text-[14px] capitalize sticky top-0 z-20">
                                <tr>
                                    <th className="px-4 py-2 text-left text-nowrap">
                                        <div className='flex gap-2 items-center'>
                                            Code
                                            <ArrowDownUp size={12} onClick={() => requestSort('code')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left text-nowrap">
                                        <div className='flex gap-2 items-center'>
                                            Description
                                            <ArrowDownUp size={12} onClick={() => requestSort('description')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left text-nowrap">
                                        <div className='flex gap-2 items-center'>
                                            Date
                                            <ArrowDownUp size={12} onClick={() => requestSort('date')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left text-nowrap">
                                        <div className='flex gap-2 items-center'>
                                            Resolved Date
                                            <ArrowDownUp size={12} onClick={() => requestSort('resolvedDate')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left text-nowrap">
                                        <div className='flex gap-2 items-center'>
                                            Rank
                                            <ArrowDownUp size={12} onClick={() => requestSort('rank')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left text-nowrap">
                                        <div className='flex gap-2 items-center'>
                                            Classification
                                            <ArrowDownUp size={12} onClick={() => requestSort('classification')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left text-nowrap">
                                        <div className='flex gap-2 items-center'>
                                            Comments
                                            <ArrowDownUp size={12} onClick={() => requestSort('comments')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left text-nowrap">
                                        <div className='flex gap-2 items-center'>
                                            Confidential
                                            <ArrowDownUp size={12} onClick={() => requestSort('confidential')} />
                                        </div>
                                    </th>
                                    <th className="px-4 py-2 text-left text-nowrap">
                                        <div className='flex gap-2 items-center'>
                                            Therapy
                                            <ArrowDownUp size={12} onClick={() => requestSort('therapy')} />
                                        </div>
                                    </th>
                                </tr>
                            </thead>
                            <tbody className='background-color'>
                                {sortedItems.map((entry, index) => (
                                    <tr key={index} className={` border-b last:border-none`}>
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
