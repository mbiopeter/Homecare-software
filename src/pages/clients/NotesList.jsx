import React, { useState } from 'react';
import {
    Edit as EditIcon,
    Save as SaveIcon,
    Delete as DeleteIcon,
    FileDownload as FileDownloadIcon,
    Search as SearchIcon,
} from '@mui/icons-material';
import { Tooltip } from '@mui/material';
import { ToastContainer, toast } from 'react-toastify';
import AddNoteList from './clientsDetails/popUps/NewNoteList';

const TextArea = ({ label, value, isEditing, onChange }) => (
    <div className="flex flex-col gap-1">
        <span className="text-sm text-gray-600 font-medium">{label}</span>
        {isEditing ? (
            <textarea
                className="w-full outline-blue-500 p-2 text-sm border border-gray-300 rounded-lg resize-none"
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

const NoteCard = ({item, isEditing, onEdit, onSave, onDelete, onFieldChange, onExport,}) => (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5 space-y-3 transition-all hover:shadow-lg">
        <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-800">Note - {item.date}</span>
            <div className="flex gap-2">
                {isEditing ? (
                <Tooltip title="Save">
                    <button
                    onClick={onSave}
                    className="p-2 rounded-full hover:bg-green-100 text-green-600"
                    >
                    <SaveIcon />
                    </button>
                </Tooltip>
                ) : (
                <Tooltip title="Edit">
                    <button
                    onClick={onEdit}
                    className="p-2 rounded-full hover:bg-blue-100 text-blue-600"
                    >
                    <EditIcon />
                    </button>
                </Tooltip>
                )}
                <Tooltip title="Delete">
                <button
                    onClick={onDelete}
                    className="p-2 rounded-full hover:bg-red-100 text-red-600"
                >
                    <DeleteIcon />
                </button>
                </Tooltip>
                <Tooltip title="Export">
                <button
                    onClick={onExport}
                    className="p-2 rounded-full hover:bg-gray-100 text-gray-600"
                >
                    <FileDownloadIcon />
                </button>
                </Tooltip>
            </div>
        </div>

        <TextArea
            label="Note Content"
            value={item.notes}
            isEditing={isEditing}
            onChange={(val) => onFieldChange('notes', val)}/>
        <TextArea
            label="Tags"
            value={item.tags}
            isEditing={isEditing}
            onChange={(val) => onFieldChange('tags', val)}/>
        <TextArea
            label="Caregiver Signature"
            value={item.caregiverSignature}
            isEditing={isEditing}
            onChange={(val) => onFieldChange('caregiverSignature', val)}/>
    </div>
);

const NotesList = () => {
    const initialData = [
        {
            id: 1,
            date: '2025-04-01',
            notes: 'Patient had a restless night, required extra comfort measures.',
            tags: '#Restlessness #NightCare',
            caregiverSignature: 'Signed by: Nurse Amy',
        },
        {
            id: 2,
            date: '2025-04-02',
            notes: 'Resident refused medication, required encouragement.',
            tags: '#MedicationRefusal #Encouragement',
            caregiverSignature: 'Signed by: Caregiver John',
        },
        {
            id: 3,
            date: '2025-04-03',
            notes: 'Patient participated in group therapy and seemed engaged.',
            tags: '#GroupTherapy #PositiveResponse',
            caregiverSignature: 'Signed by: Therapist Lisa',
        },
        {
            id: 4,
            date: '2025-04-04',
            notes: 'Minor fall, no visible injuries, monitored closely.',
            tags: '#MinorFall #Monitoring',
            caregiverSignature: 'Signed by: Nurse Ryan',
        },
        {
            id: 5,
            date: '2025-04-05',
            notes: 'Resident enjoyed an afternoon walk in the garden.',
            tags: '#OutdoorWalk #Wellbeing',
            caregiverSignature: 'Signed by: Caregiver Emily',
        },
    ];

    const [data, setData] = useState(initialData);
    const [editingId, setEditingId] = useState(null);
    const [editBuffer, setEditBuffer] = useState({});
    const [searchTerm, setSearchTerm] = useState('');

    const startEditing = (item) => {
        setEditingId(item.id);
        setEditBuffer({ ...item });
    };

    const saveChanges = () => {
        setData((prev) =>
        prev.map((item) => (item.id === editingId ? { ...editBuffer } : item))
        );
        setEditingId(null);
        toast.success('Note saved!');
    };

    const deleteItem = (id) => {
        setData((prev) => prev.filter((item) => item.id !== id));
        toast.success('Note deleted!');
    };

    const exportNote = (item) => {
        toast.info(`Exported note from ${item.date}`);
    };

    const handleFieldChange = (field, value) => {
        setEditBuffer((prev) => ({ ...prev, [field]: value }));
    };

    const filteredData = data.filter((item) =>
        item.notes.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.tags.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const [showAddNoteList, setShowAddNoteList] = useState(false);

    return (
        <div className="w-full px-8 py-4">
        {/* Title + Search + Add New Button */}
        <div className="flex justify-between items-center mb-4">
            <span>Notes List</span>
            <div className="flex items-center gap-2 border border-gray-200 rounded-full px-3 py-1 shadow-sm">
                <SearchIcon className="text-gray-700" fontSize="small" />
                <input
                    type="text"
                    placeholder="Search..."
                    className="text-sm outline-none border-none bg-transparent"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}/>
                <button
                    onClick={() => setShowAddNoteList(true)}
                    className="ml-2 px-3 py-1 bg-blue-600 text-white rounded-full text-sm hover:bg-blue-700">
                    + New
                </button>
            </div>
        </div>

        {/* Notes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-h-[62vh] shadow-md p-4 overflow-y-auto ">
            {filteredData.map((item) => (
                <NoteCard
                    key={item.id}
                    item={editingId === item.id ? editBuffer : item}
                    isEditing={editingId === item.id}
                    onEdit={() => startEditing(item)}
                    onSave={saveChanges}
                    onDelete={() => deleteItem(item.id)}
                    onExport={() => exportNote(item)}
                    onFieldChange={handleFieldChange}/>
            ))}
        </div>

        <ToastContainer />
        <AddNoteList showAddNoteList={showAddNoteList} setShowAddNoteList={setShowAddNoteList}/>
        </div>
    );
};

export default NotesList;
