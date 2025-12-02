import React, { useState } from "react";
import { RetroModal } from "../../components/RetroModal";

const initialContacts = [
    { id: 1, name: "Kelly Mboya", relationship: "Spouse", phone: "+1 (415) 555-0101", primary: true },
    { id: 2, name: "David Mboya", relationship: "Father", phone: "+1 (415) 555-0102", primary: false },
];

const ContactRow = ({ contact }) => (
    <div className="flex justify-between items-center p-2 border-b last:border-b-0 text-sm">
        <div className="flex-1">
            <p className="font-semibold text-gray-800">
                {contact.name}
                {contact.primary && (
                    <span className="ml-2 px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700">
                        Primary
                    </span>
                )}
            </p>
            <p className="text-xs text-gray-500">{contact.relationship}</p>
        </div>
        <div className="text-gray-700 font-medium">{contact.phone}</div>
    </div>
);

const EditContactsContent = ({ contacts, handleContactChange, addContact, removeContact }) => (
    <div className="p-4 space-y-6">
        {contacts.map((contact, index) => (
            <div key={contact.id} className="p-4 border rounded space-y-3 relative">
                <h4 className="text-md font-bold text-gray-800">Contact #{index + 1}</h4>

                {/* Remove button */}
                <button
                    onClick={() => removeContact(contact.id)}
                    className="absolute top-2 right-2 text-red-600 hover:text-red-800 text-sm font-medium"
                >
                    Remove
                </button>

                {/* Name */}
                <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-900 mb-1">Name</label>
                    <input
                        type="text"
                        name="name"
                        value={contact.name}
                        onChange={(e) => handleContactChange(contact.id, e)}
                        className="py-2 retro-input w-full"
                    />
                </div>

                {/* Phone */}
                <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-900 mb-1">Phone</label>
                    <input
                        type="text"
                        name="phone"
                        value={contact.phone}
                        onChange={(e) => handleContactChange(contact.id, e)}
                        className="py-2 retro-input w-full"
                    />
                </div>

                {/* Relationship */}
                <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-900 mb-1">Relationship</label>
                    <input
                        type="text"
                        name="relationship"
                        value={contact.relationship}
                        onChange={(e) => handleContactChange(contact.id, e)}
                        className="py-2 retro-input w-full"
                    />
                </div>

                {/* Primary Checkbox */}
                <div className="flex items-center">
                    <input
                        type="checkbox"
                        name="primary"
                        checked={contact.primary}
                        onChange={(e) => handleContactChange(contact.id, e)}
                        className="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded focus:ring-indigo-500"/>
                    <label className="ml-2 text-sm text-gray-700">Set as Primary</label>
                </div>
            </div>
        ))}

        <button onClick={addContact} className="retro-btn w-full text-sm mt-2">
            + Add Contact
        </button>
    </div>
);

const Emergency = ({ activeEmployee }) => {
    const [contacts, setContacts] = useState(initialContacts);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalContacts, setModalContacts] = useState([]);

    const handleEditClick = () => {
        setModalContacts(JSON.parse(JSON.stringify(contacts)));
        setModalOpen(true);
    };

    const handleModalClose = () => setModalOpen(false);

    const handleContactChange = (id, e) => {
        const { name, value, type, checked } = e.target;
        const newValue = type === "checkbox" ? checked : value;
        setModalContacts((prev) =>
            prev.map((contact) => {
                if (contact.id === id) {
                    return { ...contact, [name]: newValue };
                }
                if (name === "primary" && checked) {
                    return { ...contact, primary: false };
                }
                return contact;
            })
        );
    };

    const addContact = () => {
        const newId = Date.now();
        setModalContacts((prev) => [
            ...prev,
            { id: newId, name: "", phone: "", relationship: "", primary: false },
        ]);
    };

    const removeContact = (id) => {
        setModalContacts((prev) => prev.filter((contact) => contact.id !== id));
    };

    const handleSave = () => {
        setContacts(modalContacts);
        handleModalClose();
    };

    return (
        <>
            <div className="bg-white shadow-md border text-gray-700">
                <div className={`flex justify-between items-center p-2 ${!activeEmployee ? 'back-color text-white': 'background-color text-black'}`}>
                    <h2 className="text-[16px] font-bold">Emergency Contacts</h2>
                    {activeEmployee && (
                        <button onClick={handleEditClick} className="retro-btn text-sm">
                            Add / Edit
                        </button>
                    )}
                </div>

                <div className="space-y-1">
                    {contacts.length > 0 ? (
                        contacts.map((contact) => <ContactRow key={contact.id} contact={contact} />)
                    ) : (
                        <p className="text-gray-700 italic text-sm">
                            No emergency contacts listed. Please add one.
                        </p>
                    )}
                </div>
            </div>

            {activeEmployee && (
                <RetroModal
                    open={modalOpen}
                    onClose={handleModalClose}
                    title="Manage Emergency Contacts"
                    onSave={handleSave}>
                    <EditContactsContent
                        contacts={modalContacts}
                        handleContactChange={handleContactChange}
                        addContact={addContact}
                        removeContact={removeContact}/>
                </RetroModal>
            )}
        </>
    );
};

export default Emergency;
