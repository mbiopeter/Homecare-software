import React, { useState } from 'react';
import { RetroModal } from '../../components/RetroModal';

const initialNotes = [
    {
        id: 1,
        title: "Q4 Performance Goals",
        content: "Need to schedule 1:1 with manager to finalize Q4 OKRs. Focus on architecture review and mentoring junior devs.",
        date: "2025-10-25",
    },
    {
        id: 2,
        title: "Laptop Issue Follow-up",
        content: "IT ticket #4567 submitted. Check back on Friday for replacement status.",
        date: "2025-10-22",
    },
];

const NoteCard = ({ note }) => (
    <div className="p-4 border  background-color hover:shadow-md transition duration-150">
        <div className="flex justify-between items-start mb-2">
            <h4 className="text-md font-bold text-gray-800">{note.title}</h4>
            <span className="text-xs text-gray-900">{note.date}</span>
        </div>
        <p className="text-sm text-gray-900 line-clamp-2">{note.content}</p>
        <button className="mt-2 text-xs text-indigo-600 font-medium hover:text-indigo-800">View Full Note</button>
    </div>
);

// --- Modal Content: Create Note Form ---
const CreateNoteContent = ({ formData, handleChange }) => (
    <div className="p-4 space-y-4">
        <div className="flex flex-col">
            <label htmlFor="title" className="text-sm font-medium text-gray-900 mb-1">
                Title (Required)
            </label>
            <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Follow up on Project X"
                className="w-full retro-input"/>
        </div>

        {/* Note Content */}
        <div className="flex flex-col">
            <label htmlFor="content" className="text-sm font-medium text-gray-700 mb-1">
                Content
            </label>
            <textarea
                id="content"
                name="content"
                value={formData.content}
                onChange={handleChange}
                rows="6"
                placeholder="Write your note details here..."
                className="retro-input"/>
        </div>
    </div>
);

const Notes = () => {
    const [notes, setNotes] = useState(initialNotes);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newNoteFormData, setNewNoteFormData] = useState({ title: '', content: '' });

    const handleModalOpen = () => {
        setNewNoteFormData({ title: '', content: '' }); g
        setIsModalOpen(true);
    };

    const handleModalClose = () => {
        setIsModalOpen(false);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setNewNoteFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSaveNote = () => {
        if (!newNoteFormData.title.trim()) {
            alert("Please provide a title for your note.");
            return;
        }

        const today = new Date().toISOString().split('T')[0];
        const newNote = {
            id: Date.now(),
            ...newNoteFormData,
            date: today,
        };

        setNotes(prev => [newNote, ...prev]);
        alert(`Note "${newNote.title}" saved successfully!`);
        handleModalClose();
    };

    return (
        <>
            <div className="shadow-xl p-2 text-gray-700">
                
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-[18px] font-bold text-gray-800">My Notes</h2>
                    
                    <button
                        onClick={handleModalOpen}
                        className="retro-btn">
                        + Add Note
                    </button>
                </div>

                {/* Notes List */}
                <div className="space-y-4">
                    {notes.length > 0 ? (
                        notes.map(note => (
                            <NoteCard key={note.id} note={note} />
                        ))
                    ) : (
                        <p className="text-center py-8 text-gray-500 italic">No notes found. Click "Add Note" to create one.</p>
                    )}
                </div>

            </div>

            {/* Retro Modal for Creating a Note */}
            <RetroModal
                open={isModalOpen}
                onClose={handleModalClose}
                title="Create New Note"
                onSave={handleSaveNote}
                saveButtonLabel="Save Note">
                <CreateNoteContent
                    formData={newNoteFormData}
                    handleChange={handleChange}/>
            </RetroModal>
        </>
    );
}

export default Notes;