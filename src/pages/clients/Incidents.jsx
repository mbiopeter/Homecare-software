import React, { useState, useEffect } from 'react';
import {
    MagnifyingGlassIcon,
    ArrowPathIcon,
    PlusIcon,
    PencilSquareIcon,
    CheckCircleIcon,
    TrashIcon,
} from '@heroicons/react/24/outline';
import PropTypes from 'prop-types';
import {
    Tooltip,
} from '@mui/material';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AddIncident from './clientsDetails/popUps/NewIncident';

const Incidents = () => {
    const initialData = [
        {
            id: 1,
            incidentType: 'Fall',
            date: '2025-03-01',
            time: '14:30',
            caregiverReport: 'Resident slipped in the bathroom.',
            actionsTaken: 'Assisted to bed, checked for injuries.',
            followUpRequired: 'Yes, doctor evaluation scheduled.',
            witnessReports: 'Another resident saw the fall.',
        },
        {
            id: 2,
            incidentType: 'Injury',
            date: '2025-03-02',
            time: '10:15',
            caregiverReport: 'Minor cut while using wheelchair.',
            actionsTaken: 'Cleaned wound, applied bandage.',
            followUpRequired: 'No',
            witnessReports: 'Staff member present.',
        },
        {
            id: 3,
            incidentType: 'Health Decline',
            date: '2025-03-03',
            time: '08:45',
            caregiverReport: 'Increased fatigue, difficulty breathing.',
            actionsTaken: 'Monitored vitals, notified physician.',
            followUpRequired: 'Yes, further medical assessment.',
            witnessReports: 'No witnesses.',
        },
    ];

    const [data, setData] = useState(initialData);
    const [editingId, setEditingId] = useState(null);
    const [editBuffer, setEditBuffer] = useState({});
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All');
    const [showAddIncident, setShowAddIncident] = useState(false);
    const incidentTypes = ['All', 'Fall', 'Injury', 'Health Decline'];

    const startEditing = (item) => {
        setEditingId(item.id);
        setEditBuffer({ ...item });
    };

    const saveChanges = () => {
        setData((prev) =>
            prev.map((item) => (item.id === editingId ? { ...editBuffer } : item))
        );
        setEditingId(null);
        toast.success('Changes saved!');
    };

    const deleteItem = (id) => {
        setData((prev) => prev.filter((item) => item.id !== id));
        toast.success('Incident deleted.');
    };

    const updateField = (field, value) => {
        setEditBuffer((prev) => ({ ...prev, [field]: value }));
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
                            {incidentTypes.map((type) => (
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
                        onClick={() => setShowAddIncident(true)}
                        className="flex items-center retro-btn text-[12px]">
                        <PlusIcon className="h-4 w-4 mr-1" />
                        New Entry
                    </button>
                </div>
            </div>

            {/* Incidents Table */}
            <div className="w-full background-color overflow-auto max-h-[62vh] border border-black">
                <table className="w-full table-auto border-collapse">
                    <thead className="table-background-color">
                        <tr className="text-left text-xs font-medium uppercase tracking-wider text-black">
                            <th className="px-2 py-2 border-b border-black">Date</th>
                            <th className="px-2 py-2 border-b border-black">Incident Type</th>
                            <th className="px-2 py-2 border-b border-black">Caregiver Report</th>
                            <th className="px-2 py-2 border-b border-black">Actions Taken</th>
                            <th className="px-2 py-2 border-b border-black">Follow-up</th>
                            <th className="px-2 py-2 border-b border-black">Witness Reports</th>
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
                                        {editingId === item.id ? (
                                            <textarea
                                                className="retro-input"
                                                rows={2}
                                                value={editBuffer.caregiverReport}
                                                onChange={(e) => updateField('caregiverReport', e.target.value)}
                                            />
                                        ) : (
                                            <p className="whitespace-pre-wrap">{item.caregiverReport}</p>
                                        )}
                                    </td>
                                    <td className="px-2 py-2 text-black text-[14px]">
                                        {editingId === item.id ? (
                                            <textarea
                                                className="retro-input"
                                                rows={2}
                                                value={editBuffer.actionsTaken}
                                                onChange={(e) => updateField('actionsTaken', e.target.value)}
                                            />
                                        ) : (
                                            <p className="whitespace-pre-wrap">{item.actionsTaken}</p>
                                        )}
                                    </td>
                                    <td className="px-2 py-2 text-black text-[14px]">
                                        {editingId === item.id ? (
                                            <textarea
                                                className="retro-input"
                                                rows={2}
                                                value={editBuffer.followUpRequired}
                                                onChange={(e) => updateField('followUpRequired', e.target.value)}
                                            />
                                        ) : (
                                            <p className="whitespace-pre-wrap">{item.followUpRequired}</p>
                                        )}
                                    </td>
                                    <td className="px-2 py-2 text-black text-[14px]">
                                        {editingId === item.id ? (
                                            <textarea
                                                className="retro-input"
                                                rows={2}
                                                value={editBuffer.witnessReports}
                                                onChange={(e) => updateField('witnessReports', e.target.value)}
                                            />
                                        ) : (
                                            <p className="whitespace-pre-wrap">{item.witnessReports}</p>
                                        )}
                                    </td>
                                    <td className="px-2 py-2 text-center">
                                        <div className="flex items-center justify-center gap-2">
                                            {editingId === item.id ? (
                                                <Tooltip title="Save">
                                                    <button onClick={saveChanges} className="p-1 rounded-full text-green-600 hover:bg-green-100 transition">
                                                        <CheckCircleIcon className="h-4 w-4" />
                                                    </button>
                                                </Tooltip>
                                            ) : (
                                                <Tooltip title="Edit">
                                                    <button onClick={() => startEditing(item)} className="p-1 rounded-full text-blue-600 hover:bg-blue-100 transition">
                                                        <PencilSquareIcon className="h-4 w-4" />
                                                    </button>
                                                </Tooltip>
                                            )}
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
                                <td colSpan="7" className="py-10 text-center text-gray-500 text-sm">
                                    No incident records found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <AddIncident showAddIncident={showAddIncident} setShowAddIncident={setShowAddIncident} />
            <ToastContainer />
        </div>
    );
};

export default Incidents;