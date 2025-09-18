import React, { useState } from 'react';
import { NewInsights } from './subPagesComponents/Popups';
import { sortData, toggleSort } from "../../../../../utils/sorting";
import { ArrowDownUp } from 'lucide-react';

const initialInsights = [
    {
        dateSubmitted: '2025-06-01',
        dateVisited: '2025-06-02',
        caregiver: 'Nurse Joy',
        question: 'Did the patient take medication on time?',
        answer: true,
        acknowledged: true,
        acknowledgedBy: 'Dr. Smith'
    },
    {
        dateSubmitted: '2025-06-03',
        dateVisited: '2025-06-04',
        caregiver: 'John Doe',
        question: 'Did the patient experience any side effects?',
        acknowledged: false
    },
    {
        dateSubmitted: '2025-06-05',
        dateVisited: '2025-06-06',
        caregiver: 'Jane Roe',
        question: 'Was the patient cooperative during the session?',
        answer: true,
        acknowledged: true,
        acknowledgedBy: 'Nurse Kelly'
    },
    {
        dateSubmitted: '2025-06-07',
        dateVisited: '2025-06-08',
        caregiver: 'Alex Kim',
        question: 'Did the patient attend all scheduled activities?',
        acknowledged: false
    }
];

const randomAcknowledgers = ['Dr. Smith', 'Nurse Kelly', 'John Doe', 'Admin Jane'];

const Insights = () => {
    const [admin, setAdmin] = useState(true);
    const [insights, setInsights] = useState(initialInsights);
    const [showForm, setShowForm] = useState(false);

    const handleAnswerChange = (index, value) => {
        setInsights(prev =>
            prev.map((item, i) =>
                i === index ? { ...item, answer: value } : item
            )
        );
    };

    const handleAcknowledgmentToggle = (index) => {
        setInsights(prev =>
            prev.map((item, i) => {
                if (i !== index) return item;
                const acknowledged = !item.acknowledged;
                return {
                    ...item,
                    acknowledged,
                    acknowledgedBy: acknowledged ? randomAcknowledgers[Math.floor(Math.random() * randomAcknowledgers.length)] : undefined
                };
            })
        );
    };

    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const sortedItems = sortData(initialInsights, sortConfig);

    const requestSort = (key) => {
        setSortConfig(toggleSort(sortConfig, key));
    };

    const collectAnswersForAPI = () => {
        const payload = insights
            .filter(entry => entry.answer !== undefined && !entry.acknowledged)
            .map(({ question, answer, dateSubmitted, caregiver, acknowledged }) => ({
                question,
                answer,
                dateSubmitted,
                caregiver,
                acknowledged
            }));

        console.log('Payload for API:', payload);
    };

    return (
        <div className="px-2 w-full">
            <div className="flex flex-col mt-2 md:flex-row items-stretch md:items-center justify-between p-2 mb-2 border background-color">
                <div className='flex flex-row gap-5 items-center'>
                    <h2 className="text-[14px] font-semibold text-gray-700">Progress Notes</h2>
                    <div className='px-5 flex flex-row gap-3 items-center'>
                        <input type="checkbox" checked={admin} onChange={() => setAdmin(!admin)}  />
                        <span>Admin</span>
                    </div>
                </div>
                <div className="flex flex-row gap-5 items-center">
                    {admin ? (
                        <button
                            className="back-color retro-btn text-white "
                            onClick={() => setShowForm(true)}>
                            New
                        </button>
                    ) : (
                        <button
                            className="back-color retro-btn text-white "
                            onClick={collectAnswersForAPI}>
                            Submit
                        </button>
                    )}
                </div>
            </div>

            <div className="w-full border overflow-auto min-h-[62vh]">
                <div className="overflow-x-auto">
                    <table className="min-w-full text-sm text-gray-800">
                        <thead className="back-color text-white text-[14px] capitalize sticky top-0 z-20">
                            <tr>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Date Submitted
                                            <ArrowDownUp size={12} onClick={() => requestSort('dateSubmitted')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Date Visited
                                            <ArrowDownUp size={12} onClick={() => requestSort('dateVisited')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Caregiver
                                            <ArrowDownUp size={12} onClick={() => requestSort('caregiver')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                        <div className='flex gap-2 items-center'>
                                            Question
                                            <ArrowDownUp size={12} onClick={() => requestSort('question')} />
                                        </div>
                                </th>
                                <th className="px-4 py-2 text-left">
                                    Answer
                                </th>
                                <th className="px-4 py-2 text-left">Acknowledged</th>
                                {!admin && <th className="px-4 py-2 text-left">Acknowledged By</th>}
                            </tr>
                        </thead>
                        <tbody className='background-color'>
                            {sortedItems.map((entry, idx) => (
                                <tr
                                    key={idx}
                                    className={` border-b`}>
                                    <td className="px-4 py-2">{entry.dateSubmitted}</td>
                                    <td className="px-4 py-2">{entry.dateVisited}</td>
                                    <td className="px-4 py-2">{entry.caregiver}</td>
                                    <td className="px-4 py-2">{entry.question}</td>
                                    <td className="px-4 py-2">
                                        {entry.answer !== undefined ? (
                                            <span>{entry.answer ? 'Yes' : 'No'}</span>
                                        ) : (
                                            !admin && (
                                                <div className="flex gap-4 mt-1">
                                                    <label className="text-sm flex items-center gap-1">
                                                        <input
                                                            type="radio"
                                                            name={`answer-${idx}`}
                                                            value="true"
                                                            checked={entry.answer === true}
                                                            onChange={() => handleAnswerChange(idx, true)} />
                                                        Yes
                                                    </label>
                                                    <label className="text-sm flex items-center gap-1">
                                                        <input
                                                            type="radio"
                                                            name={`answer-${idx}`}
                                                            value="false"
                                                            checked={entry.answer === false}
                                                            onChange={() => handleAnswerChange(idx, false)} />
                                                        No
                                                    </label>
                                                </div>
                                            )
                                        )}
                                    </td>
                                    <td className="px-4 py-2">
                                        {admin ? (
                                            <label className="text-sm flex items-center gap-1">
                                                <input
                                                    type="checkbox"
                                                    disabled={entry.answer === undefined}
                                                    checked={entry.acknowledged}
                                                    onChange={() => handleAcknowledgmentToggle(idx)} />
                                                {entry.acknowledged ? 'Yes' : 'No'}
                                            </label>
                                        ) : (
                                            <span>{entry.acknowledged ? 'Yes' : 'No'}</span>
                                        )}
                                    </td>
                                    {!admin && <td className="px-4 py-2">{entry.acknowledgedBy || '-'}</td>}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <NewInsights
                showForm={showForm}
                setShowForm={setShowForm}
                addNote={note => setInsights(prev => [...prev, note])}
            />
        </div>
    );
};

export default Insights;
