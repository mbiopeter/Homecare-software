import React, { useState } from 'react';
import {
    MagnifyingGlassIcon,
    ArrowPathIcon,
    PlusIcon,
    PencilSquareIcon,
    CheckCircleIcon,
    TrashIcon,
} from '@heroicons/react/24/outline';
import PropTypes from 'prop-types';
import { Tooltip } from '@mui/material';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AddIncident from './clientsDetails/popUps/NewIncident';

const Incidents = () => {
    const mockIncidents = [
        {
            id: 1,
            occurredAt: '2025-09-09T07:35',
            reportedAt: '2025-09-09T07:50',
            title: 'Unwitnessed fall near bathroom',
            category: 'Fall',
            severity: 'High',
            status: 'Open',
            assigned: 'RN Taylor',
            location: 'Room 204',
            client: 'John Doe',
            reporter: 'CNA Kyle',
            description: 'Client found sitting on floor by bathroom door. No head strike. Vitals stable. Assisted back to bed.',
            tags: ['Fall', 'High', 'Open'],
            attachment: 'photo_204.jpg',
            timeline: [{
                timestamp: '9/9/2025, 7:55:00 AM',
                author: 'RN Taylor',
                note: 'Assessed client; no visible injury.',
            }],
        },
        {
            id: 2,
            occurredAt: '2025-09-08T12:30',
            reportedAt: '2025-09-08T12:45',
            title: 'Missed noon dose',
            category: 'Medication Error',
            severity: 'Moderate',
            status: 'Under Review',
            assigned: 'RN Taylor',
            location: 'Medication Room',
            client: 'Jane Smith',
            reporter: 'RN Sarah',
            description: 'Medication "A" was not administered at 12:00 PM as scheduled.',
            tags: ['Medication Error', 'Moderate', 'Under Review'],
            attachment: 'log_entry.pdf',
            timeline: [{
                timestamp: '9/8/2025, 12:45:00 PM',
                author: 'RN Sarah',
                note: 'Reported missed dose to supervisor.',
            }],
        },
        {
            id: 3,
            occurredAt: '2025-09-07T18:40',
            reportedAt: '2025-09-07T18:50',
            title: 'Aggressive behavior toward staff',
            category: 'Behavior',
            severity: 'Critical',
            status: 'Open',
            assigned: 'Admin Dana',
            location: 'Day Room',
            client: 'Peter Jones',
            reporter: 'Caregiver Ben',
            description: 'Client became agitated and yelled at staff during activity time.',
            tags: ['Behavior', 'Critical', 'Open'],
            attachment: 'cctv_footage.mp4',
            timeline: [{
                timestamp: '9/7/2025, 6:50:00 PM',
                author: 'Caregiver Ben',
                note: 'De-escalated situation successfully.',
            }],
        },
        {
            id: 4,
            occurredAt: '2025-09-06T11:00',
            reportedAt: '2025-09-06T11:15',
            title: 'Resident left unattended',
            category: 'Elopement',
            severity: 'High',
            status: 'Resolved',
            assigned: 'RN Taylor',
            location: 'Lobby',
            client: 'Mary Williams',
            reporter: 'Security Tom',
            description: 'Resident was found wandering in the lobby unattended.',
            tags: ['Elopement', 'High', 'Resolved'],
            attachment: 'incident_report_1.doc',
            timeline: [{
                timestamp: '9/6/2025, 11:15:00 AM',
                author: 'Security Tom',
                note: 'Resident escorted back to room.',
            }],
        },
        {
            id: 5,
            occurredAt: '2025-09-05T09:00',
            reportedAt: '2025-09-05T09:15',
            title: 'Allergic reaction to new medication',
            category: 'Medication Error',
            severity: 'Critical',
            status: 'Overdue',
            assigned: 'Admin Dana',
            location: 'Room 301',
            client: 'Alice Johnson',
            reporter: 'RN Sarah',
            description: 'Client developed a rash after receiving a new medication.',
            tags: ['Medication Error', 'Critical', 'Overdue'],
            attachment: 'medical_report_301.pdf',
            timeline: [{
                timestamp: '9/5/2025, 9:15:00 AM',
                author: 'RN Sarah',
                note: 'Administered antihistamine and notified doctor.',
            }],
        },
    ];

    const [data, setData] = useState(mockIncidents);
    const [editingId, setEditingId] = useState(null);
    const [editBuffer, setEditBuffer] = useState({});
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All');
    const [showAddIncident, setShowAddIncident] = useState(false);
    const incidentTypes = ['All', ...new Set(mockIncidents.map(i => i.category))];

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
        const matchesType = filterType === 'All' || item.category === filterType;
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
                            <th className="px-2 py-2 border-b border-black">Occurred At</th>
                            <th className="px-2 py-2 border-b border-black">Reported At</th>
                            <th className="px-2 py-2 border-b border-black">Title</th>
                            <th className="px-2 py-2 border-b border-black">Category</th>
                            <th className="px-2 py-2 border-b border-black">Severity</th>
                            <th className="px-2 py-2 border-b border-black">Status</th>
                            <th className="px-2 py-2 border-b border-black">Assigned</th>
                            <th className="px-2 py-2 border-b border-black">Location</th>
                            <th className="px-2 py-2 border-b border-black">Client</th>
                            <th className="px-2 py-2 border-b border-black">Reporter</th>
                            <th className="px-2 py-2 border-b border-black">Description</th>
                            <th className="px-2 py-2 border-b border-black text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-black">
                        {filteredData.length > 0 ? (
                            filteredData.map((item) => (
                                <tr key={item.id} className="transition-colors">
                                    <td className="px-2 py-2 text-black text-[14px]">{item.occurredAt}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{item.reportedAt}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{item.title}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{item.category}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{item.severity}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{item.status}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{item.assigned}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{item.location}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{item.client}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">{item.reporter}</td>
                                    <td className="px-2 py-2 text-black text-[14px]">
                                        {editingId === item.id ? (
                                            <textarea
                                                className="retro-input"
                                                rows={2}
                                                value={editBuffer.description}
                                                onChange={(e) => updateField('description', e.target.value)}
                                            />
                                        ) : (
                                            <p className="whitespace-pre-wrap">{item.description}</p>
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
                                <td colSpan="12" className="py-10 text-center text-gray-500 text-sm">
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
