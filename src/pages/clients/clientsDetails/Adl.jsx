import React, { useState } from 'react';
import {
    MagnifyingGlassIcon,
    ArrowPathIcon,
    PlusIcon,
    TrashIcon,
} from '@heroicons/react/24/outline';
import {
    Tooltip,
} from '@mui/material';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AddAdls from './popUps/NewAdls';

const Adl = () => {
    const initialData = [
        {
            id: 1,
            incidentType: 'Fall',
            date: '2025-03-01',
            dailyTasksCompleted: 'Bathing, Dressing, Eating',
            mobilityStatus: 'Uses walker, moderate difficulty',
            assistanceRequired: 'Yes, for standing and walking',
            cognitiveFunctioning: 'Alert, slight confusion in evening',
            caregiverComment: 'Resident should be monitored for further falls.',
        },
        {
            id: 2,
            incidentType: 'Injury',
            date: '2025-03-02',
            dailyTasksCompleted: 'Dressing, Eating',
            mobilityStatus: 'Wheelchair user',
            assistanceRequired: 'No, independent',
            cognitiveFunctioning: 'Good, fully oriented',
            caregiverComment: 'No further issues observed.',
        },
        {
            id: 3,
            incidentType: 'Health Decline',
            date: '2025-03-03',
            dailyTasksCompleted: 'Eating',
            mobilityStatus: 'Requires assistance to stand',
            assistanceRequired: 'Yes, full assistance',
            cognitiveFunctioning: 'Drowsy, less responsive than usual',
            caregiverComment: 'Continue monitoring closely.',
        },
        {
            id: 4,
            incidentType: 'Fall',
            date: '2025-03-04',
            dailyTasksCompleted: 'Bathing, Dressing, Eating',
            mobilityStatus: 'Walks independently but unsteady',
            assistanceRequired: 'Occasionally for balance',
            cognitiveFunctioning: 'Alert and responsive',
            caregiverComment: 'Ensure carpet edges are secured.',
        },
        {
            id: 5,
            incidentType: 'Injury',
            date: '2025-03-05',
            dailyTasksCompleted: 'Dressing, Eating',
            mobilityStatus: 'Walks with cane',
            assistanceRequired: 'No, independent',
            cognitiveFunctioning: 'Fully alert',
            caregiverComment: 'No further action needed.',
        },
    ];

    const [data, setData] = useState(initialData);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All');
    const [showAddAdls, setShowAddAdls] = useState(false);

    const adlIncidentTypes = ['All', 'Fall', 'Injury', 'Health Decline'];

    const deleteItem = (id) => {
        setData((prev) => prev.filter((item) => item.id !== id));
        toast.success('Entry deleted.');
    };

    const filteredData = data.filter((item) => {
        const matchesType = filterType === 'All' || item.incidentType === filterType;
        const text = Object.values(item)
            .join(' ')
            .toLowerCase();
        const matchesSearch = text.includes(searchTerm.toLowerCase());
        return matchesType && matchesSearch;
    });

    const resetFilters = () => {
        setSearchTerm('');
        setFilterType('All');
    };

    return (
        <div className="flex flex-col items-center p-2">
            {/* Header with Filters and Actions */}
            <div className="w-full border-2 border-black flex flex-col md:flex-row items-stretch md:items-center justify-between p-2 mb-6 background-color">
                <div className="flex flex-wrap gap-4 items-center mb-4 md:mb-0">
                    {/* Search Input */}
                    <div>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search all..."
                                className="retro-input pl-8 w-35 text-[12px]"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <MagnifyingGlassIcon className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                        </div>
                    </div>
                    {/* Filter by Type */}
                    <div>
                        <select
                            className="retro-input w-35 text-[12px]"
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}>
                            {adlIncidentTypes.map((type) => (
                                <option key={type} value={type}>{type}</option>
                            ))}
                        </select>
                    </div>
                </div>
                <div className="flex flex-row gap-4 items-center mt-4 md:mt-0">
                    <button className="flex items-center retro-btn text-[12px]" onClick={resetFilters}>
                        <ArrowPathIcon className="h-4 w-4 mr-1" />
                        Reset
                    </button>
                    <button
                        onClick={() => setShowAddAdls(true)}
                        className="flex items-center retro-btn text-[12px]">
                        <PlusIcon className="h-4 w-4 mr-1" />
                        New Entry
                    </button>
                </div>
            </div>

            {/* ADLs Table */}
            <div className="w-full background-color overflow-auto max-h-[62vh] border border-black">
                <table className="w-full table-auto border-collapse">
                    <thead className="table-background-color">
                        <tr className="text-left text-xs font-medium uppercase tracking-wider text-black">
                            <th className="px-2 py-2 border-b border-black">Date</th>
                            <th className="px-2 py-2 border-b border-black">Incident Type</th>
                            <th className="px-2 py-2 border-b border-black">Daily Tasks</th>
                            <th className="px-2 py-2 border-b border-black">Mobility Status</th>
                            <th className="px-2 py-2 border-b border-black">Assistance Required</th>
                            <th className="px-2 py-2 border-b border-black">Cognitive Functioning</th>
                            <th className="px-2 py-2 border-b border-black">Caregiver Comment</th>
                            <th className="px-2 py-2 border-b border-black text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-black">
                        {filteredData.length > 0 ? (
                            filteredData.map((item) => (
                                <tr key={item.id} className="transition-colors">
                                    <td className="px-2 py-2 text-black text-[14px]">{item.date}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{item.incidentType}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">
                                        <p className="whitespace-pre-wrap">{item.dailyTasksCompleted}</p>
                                    </td>
                                    <td className="px-2 py-2 text-black text-[14px]">
                                        <p className="whitespace-pre-wrap">{item.mobilityStatus}</p>
                                    </td>
                                    <td className="px-2 py-2 text-black text-[14px]">
                                        <p className="whitespace-pre-wrap">{item.assistanceRequired}</p>
                                    </td>
                                    <td className="px-2 py-2 text-black text-[14px]">
                                        <p className="whitespace-pre-wrap">{item.cognitiveFunctioning}</p>
                                    </td>
                                    <td className="px-2 py-2 text-black text-[14px]">
                                        <p className="whitespace-pre-wrap">{item.caregiverComment}</p>
                                    </td>
                                    <td className="px-2 py-2 text-center">
                                        <div className="flex items-center justify-center gap-2">
                                            <Tooltip title="Delete">
                                                <button onClick={() => deleteItem(item.id)} className="p-1 rounded-full text-red-600 hover:bg-red-100 transition">
                                                    <TrashIcon className="h-4 w-4" />
                                                </button>
                                            </Tooltip>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="8" className="py-10 text-center text-gray-500 text-sm">
                                    No ADL records found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <AddAdls showAddAdls={showAddAdls} setShowAddAdls={setShowAddAdls} />
            <ToastContainer />
        </div>
    );
};

export default Adl;