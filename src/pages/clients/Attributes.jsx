import React, { useState } from 'react';
import {
  Edit as EditIcon,
  Save as SaveIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
  AccessTime as AccessTimeIcon,
} from '@mui/icons-material';
import { Tooltip } from '@mui/material';
import { ToastContainer, toast } from 'react-toastify';
import NewAttributeCardPop from '../../pages/clients/clientsDetails/popUps/NewAttributeCardPop';

const TextAreaField = ({ label, value, isEditing, onChange }) => (
  <div className="flex flex-col gap-1">
    <span className="font-medium text-sm text-gray-600">{label}</span>
    {isEditing ? (
      <textarea
        className="w-full p-2 text-sm border border-gray-300 rounded-lg resize-none"
        rows={2}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    ) : (
      <p className="text-sm text-gray-700 bg-gray-100 p-2 rounded whitespace-pre-wrap">{value}</p>
    )}
  </div>
);

const AttributeCard = ({ item, isEditing, onEdit, onSave, onDelete, onFieldChange }) => (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg border border-gray-200 transition-all p-5 space-y-3">
        {/* Header with icon */}
        <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-500 text-white">
                <AccessTimeIcon fontSize="small" />
            </div>
            <div className="flex flex-col">
                <span className="text-sm font-semibold text-gray-800">{item.title || 'Injury'}</span>
                <span className="text-xs text-gray-500">{item.date}</span>
            </div>
        </div>

        <TextAreaField label="Custom Patient Attributes" value={item.customAttributes} isEditing={isEditing} onChange={(val) => onFieldChange('customAttributes', val)}/>
        <TextAreaField label="Lifestyle & Hobbies" value={item.lifestyleHobbies} isEditing={isEditing} onChange={(val) => onFieldChange('lifestyleHobbies', val)}/>
        <TextAreaField label="Care Preferences" value={item.carePreferences} isEditing={isEditing}onChange={(val) => onFieldChange('carePreferences', val)}/>
        <TextAreaField label="Preferred Meal Types" value={item.preferredMeals} isEditing={isEditing} onChange={(val) => onFieldChange('preferredMeals', val)}/>
        <TextAreaField label="Exercise Routine" value={item.exerciseRoutine} isEditing={isEditing} onChange={(val) => onFieldChange('exerciseRoutine', val)}/>
        <TextAreaField label="Allergy Information" value={item.allergyInfo} isEditing={isEditing} onChange={(val) => onFieldChange('allergyInfo', val)}/>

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

const Attributes = () => {
    const initialData = [
        {
            id: 1,
            title: 'Injury',
            date: '2025-03-02',
            customAttributes: 'Diabetic, Requires soft food',
            lifestyleHobbies: 'Loves gardening and painting',
            carePreferences: 'Prefers morning care routines',
            preferredMeals: 'Vegetarian, high-protein diet',
            exerciseRoutine: 'Daily stretching and light walking',
            allergyInfo: 'Allergic to shellfish and peanuts',
        },
        {
            id: 2,
            title: 'Cognitive Decline',
            date: '2025-04-02',
            customAttributes: 'Mild cognitive impairment',
            lifestyleHobbies: 'Enjoys music and puzzles',
            carePreferences: 'Likes consistent caregivers',
            preferredMeals: 'Low-sodium diet, prefers warm meals',
            exerciseRoutine: 'Chair yoga and short walks',
            allergyInfo: 'No known allergies',
        },
    ];

    const [data, setData] = useState(initialData);
    const [editingId, setEditingId] = useState(null);
    const [editBuffer, setEditBuffer] = useState({});
    const [searchTerm, setSearchTerm] = useState('');
    const [isNewAttributeCardOpen, setIsNewAttributeCardOpen] = useState(false);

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

    const handleSaveNewAttribute = (newAttributeData) => {
        const newItem = {
        id: data.length + 1,
        title: newAttributeData.title || 'New Attribute',
        date: new Date().toISOString().split('T')[0],
        ...newAttributeData,
        };
        setData([...data, newItem]);
        setIsNewAttributeCardOpen(false);
        toast.success('New attribute added!');
    };

    const filteredData = data.filter((item) =>
        Object.values(item).join(' ').toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="w-full px-8 py-4">
            {/* Search bar */}
            <div className="flex justify-between items-center mb-4">
                <span className="text-xl font-semibold">Attributes</span>
                <div className="flex items-center gap-2 border border-gray-200 rounded-full px-3 py-1 shadow-sm">
                <SearchIcon className="text-gray-700" fontSize="small" />
                <input
                    type="text"
                    placeholder="Search..."
                    className="text-sm outline-none border-none bg-transparent"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button
                    onClick={() => setIsNewAttributeCardOpen(true)}
                    className="ml-2 px-3 py-1 bg-blue-600 text-white rounded-full text-sm hover:bg-blue-700"
                >
                    + New
                </button>
                </div>
            </div>

            {/* Cards grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-h-[65vh] overflow-y-auto pr-2">
                {filteredData.map((item) => (
                <AttributeCard
                    key={item.id}
                    item={editingId === item.id ? editBuffer : item}
                    isEditing={editingId === item.id}
                    onEdit={() => startEditing(item)}
                    onSave={saveChanges}
                    onDelete={() => deleteItem(item.id)}
                    onFieldChange={(field, value) => handleFieldChange(field, value)}
                />
                ))}
            </div>

            {/* Popup for adding new attribute */}
            {isNewAttributeCardOpen && (
                <div className="fixed inset-0 flex items-center justify-center z-[9999]">
                    <div className="fixed inset-0 bg-transparent backdrop-blur-sm backdrop-brightness-50" onClick={() => setIsNewAttributeCardOpen(false)}/>
                    <div className="relative bg-white rounded-lg shadow-lg w-[500px] max-h-[90vh] overflow-y-auto z-[10000]">
                        <NewAttributeCardPop onClose={() => setIsNewAttributeCardOpen(false)} onSave={handleSaveNewAttribute}/>
                    </div>
                </div>
            )}
            <ToastContainer />
        </div>
    );
};

export default Attributes;
