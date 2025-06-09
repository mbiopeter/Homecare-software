import React, { useState } from 'react';
import {
    AccountCircle as AccountCircleIcon,
    AccessTime as AccessTimeIcon,
    CalendarMonth as CalendarMonthIcon,
    Edit as EditIcon,
    Save as SaveIcon,
    Delete as DeleteIcon,
    Search as SearchIcon,
} from '@mui/icons-material';
import { Tooltip } from '@mui/material';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AddAdls from './popUps/NewAdls';

const ICONS = {
    Fall: <AccountCircleIcon fontSize="small" />,
    Injury: <AccessTimeIcon fontSize="small" />,
    'Health Decline': <CalendarMonthIcon fontSize="small" />,
};

    const AdlCard = ({ item, isEditing, onEdit, onSave, onDelete, onChange }) => {
    const icon = ICONS[item.incidentType] || <AccountCircleIcon />;

    const renderField = (label, field) => (
        <div className="flex flex-col gap-1">
        <span className="font-medium text-sm text-gray-600">{label}</span>
        {isEditing ? (
            <textarea
            className="w-full p-2 text-sm border border-gray-300 rounded-lg resize-none"
            rows={2}
            value={item[field]}
            onChange={(e) => onChange(field, e.target.value)}
            />
        ) : (
            <p className="text-sm text-gray-700 bg-gray-100 p-2 rounded whitespace-pre-wrap">{item[field]}</p>
        )}
        </div>
    );

    return (
        <div className="bg-white rounded-xl shadow-md hover:shadow-lg border border-gray-200 transition-all p-5 space-y-3">
            <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-blue-500 text-white rounded-full flex items-center justify-center">
                    {icon}
                </div>
                <div>
                    <p className="font-semibold text-base">{item.incidentType}</p>
                    <p className="text-sm text-gray-500">{item.date}</p>
                </div>
            </div>

            {renderField('Daily Tasks Completed', 'dailyTasksCompleted')}
            {renderField('Mobility Status', 'mobilityStatus')}
            {renderField('Assistance Required?', 'assistanceRequired')}
            {renderField('Cognitive Functioning Observations', 'cognitiveFunctioning')}
            {renderField('Caregiver Comment', 'caregiverComment')}

            <div className="flex justify-end gap-3 pt-2">
                {isEditing ? (
                <Tooltip title="Save">
                    <button
                    onClick={onSave}
                    className="p-2 rounded-full hover:bg-green-100 text-green-600"
                    aria-label="Save">
                        <SaveIcon />
                    </button>
                </Tooltip>
                ) : (
                <Tooltip title="Edit">
                    <button
                    onClick={onEdit}
                    className="p-2 rounded-full hover:bg-blue-100 text-blue-600"
                    aria-label="Edit">
                        <EditIcon />
                    </button>
                </Tooltip>
                )}
                <Tooltip title="Delete">
                    <button
                        onClick={onDelete}
                        className="p-2 rounded-full hover:bg-red-100 text-red-600"
                        aria-label="Delete">
                            <DeleteIcon />
                    </button>
                </Tooltip>
            </div>
        </div>
    );
};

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
    const [editingId, setEditingId] = useState(null);
    const [editBuffer, setEditBuffer] = useState({});
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All');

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
        toast.success('Entry deleted.');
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

    const [showAddAdls, setShowAddAdls] = useState(false);
    return (
        <div className="w-full px-8 py-4">
            {/**Search and filter */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-3">
                <span>Adls</span>
                <div className='flex flex-row items-center'>
                    <div className='border rounded-full px-2 overflow-hidden shadow-md flex flex-row items-center  border-gray-200'>
                        <SearchIcon className='text-gray-700' fontSize='medium' />
                        <input
                        type="text"
                        placeholder="Search by any field"
                        className="px-3 py-2 border-none outline-none rounded-full text-sm w-full max-w-xs"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}/>
                        <select
                            className="p-2 border-none outline-none rounded-lg text-sm"
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}>
                            <option value="All">All Types</option>
                            <option value="Fall">Fall</option>
                            <option value="Injury">Injury</option>
                            <option value="Health Decline">Health Decline</option>
                        </select>
                        <button
                            onClick={() => setShowAddAdls(true)}
                            className="ml-2 px-3 text-nowrap py-1 bg-blue-600 text-white rounded-full text-sm hover:bg-blue-700">
                            + New
                        </button>
                    </div>

                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4 shadow-md max-h-[62vh] overflow-auto">
                {filteredData.map((item) => (
                <AdlCard
                    key={item.id}
                    item={editingId === item.id ? editBuffer : item}
                    isEditing={editingId === item.id}
                    onEdit={() => startEditing(item)}
                    onSave={saveChanges}
                    onDelete={() => deleteItem(item.id)}
                    onChange={updateField}/>
                ))}
            </div>

            <AddAdls showAddAdls={showAddAdls} setShowAddAdls={setShowAddAdls}/>
            <ToastContainer />
        </div>
    );
};

export default Adl;
