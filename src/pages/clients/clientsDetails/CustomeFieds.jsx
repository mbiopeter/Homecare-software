import React, { useState } from 'react';
import {
    Edit as EditIcon,
    Save as SaveIcon,
    Delete as DeleteIcon,
    Add as AddIcon,
    Search as SearchIcon,
    AccountCircle as AccountCircleIcon,
} from '@mui/icons-material';
import { Tooltip } from '@mui/material';
import { ToastContainer, toast } from 'react-toastify';
import NewCustomFieldPopup from './popUps/NewCustomFieldPopup';

const TextAreaField = ({ label, value, isEditing, onChange }) => (
    <div className="flex flex-col gap-1">
        <span className="text-sm text-gray-600 font-medium">{label}</span>
        {isEditing ? (
        <textarea
            className="w-full p-2 text-sm border border-gray-300 rounded-lg resize-none"
            rows={2}
            value={value}
            onChange={(e) => onChange(e.target.value)}/>
        ) : (
        <p className="text-sm text-gray-700 bg-gray-100 p-2 rounded whitespace-pre-wrap">
            {value}
        </p>
        )}
    </div>
);

const CustomFieldCard = ({ item, isEditing, onEdit, onSave, onDelete, onFieldChange }) => (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5 space-y-3 transition-all hover:shadow-lg">
        <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-500 text-white">
                <AccountCircleIcon fontSize="small" />
            </div>
            <div className="flex flex-col">
                <span className="text-sm font-semibold text-gray-800">{item.title || 'Custom Field'}</span>
                <span className="text-xs text-gray-500">{item.date}</span>
            </div>
        </div>

        <TextAreaField
            label="Customizable Fields"
            value={item.customFields}
            isEditing={isEditing}
            onChange={(val) => onFieldChange('customFields', val)}/>
        <TextAreaField
            label="Patient Preferences"
            value={item.patientPreferences}
            isEditing={isEditing}
            onChange={(val) => onFieldChange('patientPreferences', val)}/>
        <TextAreaField
            label="Caregiver Notes"
            value={item.caregiverNotes}
            isEditing={isEditing}
            onChange={(val) => onFieldChange('caregiverNotes', val)}/>

        <div className="flex justify-end gap-3 pt-2">
        {isEditing ? (
            <Tooltip title="Save">
                <button onClick={onSave} className="p-2 rounded-full hover:bg-green-100 text-green-600">
                    <SaveIcon />
                </button>
            </Tooltip>
        ) : (
            <Tooltip title="Edit">
                <button onClick={onEdit} className="p-2 rounded-full hover:bg-blue-100 text-blue-600">
                    <EditIcon />
                </button>
            </Tooltip>
        )}
        <Tooltip title="Delete">
            <button onClick={onDelete} className="p-2 rounded-full hover:bg-red-100 text-red-600">
                <DeleteIcon />
            </button>
        </Tooltip>
        </div>
    </div>
);

const CustomFields = () => {
    const initialData = [
        {
            id: 1,
            date: '2025-04-01',
            customFields: 'Requires extra hydration, sensitive skin',
            patientPreferences: 'Prefers early morning walks and soft lighting',
            caregiverNotes: 'Monitor hydration levels and apply sensitive-skin lotion daily',
        },
        {
            id: 2,
            date: '2025-04-02',
            customFields: 'Hearing impaired, uses sign language',
            patientPreferences: 'Enjoys listening to audiobooks at bedtime',
            caregiverNotes: 'Speak clearly, use visual aids when communicating',
        },
    ];

    const [data, setData] = useState(initialData);
    const [editingId, setEditingId] = useState(null);
    const [editBuffer, setEditBuffer] = useState({});
    const [searchTerm, setSearchTerm] = useState('');
    const [isPopupOpen, setIsPopupOpen] = useState(false);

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
        toast.success('Item deleted!');
    };

    const handleFieldChange = (field, value) => {
        setEditBuffer((prev) => ({ ...prev, [field]: value }));
    };

    const handleSaveNewField = (newField) => {
        const newItem = {
        id: data.length + 1,
        date: new Date().toISOString().split('T')[0],
        ...newField,
        };
        setData([...data, newItem]);
        setIsPopupOpen(false);
        toast.success('New field added!');
    };

    const filteredData = data.filter((item) =>
        Object.values(item).join(' ').toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="w-full px-8 py-4">
        {/* Search + Add New */}
        <div className="flex justify-between items-center mb-4">
            <span className="text-xl font-semibold">Custom Fields</span>
            <div className="flex items-center gap-2 border border-gray-200 rounded-full px-3 py-1 shadow-sm">
                <SearchIcon className="text-gray-700" fontSize="small" />
                <input
                    type="text"
                    placeholder="Search..."
                    className="text-sm outline-none border-none bg-transparent"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}/>
                <button
                    onClick={() => setIsPopupOpen(true)}
                    className="ml-2 px-3 py-1 bg-blue-600 text-white rounded-full text-sm hover:bg-blue-700">
                    <AddIcon fontSize="small" className="mr-1" />
                    + New
                </button>
            </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-h-[65vh] p-4 mt-3  overflow-y-auto pr-2 h-[62vh] shadow-md">
            {filteredData.map((item) => (
            <CustomFieldCard
                key={item.id}
                item={editingId === item.id ? editBuffer : item}
                isEditing={editingId === item.id}
                onEdit={() => startEditing(item)}
                onSave={saveChanges}
                onDelete={() => deleteItem(item.id)}
                onFieldChange={handleFieldChange}/>
            ))}
        </div>

        {/* Popup for Adding New Field */}
        {isPopupOpen && (
            <div className="fixed inset-0 flex items-center justify-center z-[9999]">
            <div
                className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm"
                onClick={() => setIsPopupOpen(false)}/>
            <div className="relative bg-white rounded-lg shadow-lg w-[500px] max-h-[90vh] overflow-y-auto z-[10000]">
                <NewCustomFieldPopup
                onClose={() => setIsPopupOpen(false)}
                onSave={handleSaveNewField}/>
            </div>
            </div>
        )}

        <ToastContainer />
        </div>
    );
};

export default CustomFields;
