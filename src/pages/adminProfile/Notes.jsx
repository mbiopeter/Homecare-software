import React, { useState } from "react";
import { RetroModal } from "../../components/RetroModal";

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

const NoteCard = ({ note, onEdit }) => (
    <div className="p-4 border background-color hover:shadow-md transition duration-150 relative">
        <div className="flex justify-between items-start mb-2">
            <h4 className="text-md font-bold text-gray-800">{note.title}</h4>
            <span className="text-xs text-gray-900">{note.date}</span>
        </div>
        <p className="text-sm text-gray-900 line-clamp-2">{note.content}</p>
        <button
            onClick={onEdit}
            className="mt-2 text-xs text-indigo-600 font-medium hover:text-indigo-800">
            Edit Note
        </button>
    </div>
);

// --- Modal Content: Create/Edit Note Form ---
const NoteModalContent = ({ formData, handleChange }) => (
    <div className="p-4 space-y-4">
        <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-900 mb-1">Title (Required)</label>
            <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Follow up on Project X"
                className="w-full retro-input"
            />
        </div>
        <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">Content</label>
            <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                rows="6"
                placeholder="Write your note details here..."
                className="retro-input"
            />
        </div>
    </div>
);

const Notes = () => {
    const [notes, setNotes] = useState(initialNotes);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentNote, setCurrentNote] = useState({ id: null, title: "", content: "" });

    const handleModalOpen = (note = null) => {
        if (note) {
            setCurrentNote(note);
        } else {
            setCurrentNote({ id: null, title: "", content: "" });
        }
        setIsModalOpen(true);
    };

    const handleModalClose = () => setIsModalOpen(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCurrentNote((prev) => ({ ...prev, [name]: value }));
    };

    const handleSaveNote = () => {
        if (!currentNote.title.trim()) {
            return;
        }

        const today = new Date().toISOString().split("T")[0];

        if (currentNote.id) {
            setNotes((prev) =>
                prev.map((note) =>
                    note.id === currentNote.id ? { ...currentNote, date: today } : note
                )
            );
            alert(`Note "${currentNote.title}" updated successfully!`);
        } else {
            const newNote = { ...currentNote, id: Date.now(), date: today };
            setNotes((prev) => [newNote, ...prev]);
        }

        handleModalClose();
    };

    return (
        <>
            <div className="shadow-xl p-2 text-gray-700">
                <div className="flex justify-between border back-color items-center mb-6">
                    <h2 className="text-[18px] font-bold text-white p-2">My Notes</h2>
                    <button onClick={() => handleModalOpen()} className="retro-btn text-sm mr-2">
                        + Add Note
                    </button>
                </div>

                <div className="space-y-4">
                    {notes.length > 0 ? (
                        notes.map((note) => (
                            <NoteCard
                                key={note.id}
                                note={note}
                                onEdit={() => handleModalOpen(note)}
                            />
                        ))
                    ) : (
                        <p className="text-center py-8 text-gray-500 italic">
                            No notes found. Click "Add Note" to create one.
                        </p>
                    )}
                </div>
            </div>

            {/* Retro Modal */}
            <RetroModal
                open={isModalOpen}
                onClose={handleModalClose}
                title={currentNote.id ? "Edit Note" : "Create New Note"}
                onSave={handleSaveNote}
                saveButtonLabel={currentNote.id ? "Save Changes" : "Add Note"}>
                <NoteModalContent formData={currentNote} handleChange={handleChange} />
            </RetroModal>
        </>
    );
};

export default Notes;
