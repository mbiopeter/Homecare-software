import React, { useState } from 'react';
import { RetroModal } from '../../components/RetroModal';

const initialContacts = [
    {
        id: 1,
        name: "Kelly Mboya",
        relationship: "Spouse",
        phone: "+1 (415) 555-0101",
        primary: true,
    },
    {
        id: 2,
        name: "David Mboya",
        relationship: "Father",
        phone: "+1 (415) 555-0102",
        primary: false,
    },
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

        <div className="text-gray-700 font-medium">
            {contact.phone}
        </div>
    </div>
);

const EditContactsContent = ({ contacts, handleContactChange }) => (
    <div className="p-4 space-y-6">
        {contacts.map((contact, index) => (
            <div key={contact.id} className="p-4 border">
                <h4 className="text-md font-bold mb-3 text-gray-800">Contact #{index + 1}</h4>
                
                {/* Name Input */}
                <div className="flex flex-col mb-3">
                    <label htmlFor={`name-${contact.id}`} className="text-sm font-medium text-gray-900 mb-1">Name</label>
                    <input
                        type="text"
                        name="name"
                        id={`name-${contact.id}`}
                        value={contact.name}
                        onChange={(e) => handleContactChange(contact.id, e)}
                        className="py-2 retro-input w-full"/>
                </div>

                {/* Phone Input */}
                <div className="flex flex-col mb-3">
                    <label htmlFor={`phone-${contact.id}`} className="text-sm font-medium text-gray-900 mb-1">Phone</label>
                    <input
                        type="text"
                        name="phone"
                        id={`phone-${contact.id}`}
                        value={contact.phone}
                        onChange={(e) => handleContactChange(contact.id, e)}
                        className="py-2 retro-input w-full"/>
                </div>
                
                {/* Relationship Input */}
                <div className="flex flex-col mb-3">
                    <label htmlFor={`relationship-${contact.id}`} className="text-sm font-medium text-gray-900 mb-1">Relationship</label>
                    <input
                        type="text"
                        name="relationship"
                        id={`relationship-${contact.id}`}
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
                        id={`primary-${contact.id}`}
                        checked={contact.primary}
                        onChange={(e) => handleContactChange(contact.id, e)}
                        className="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded focus:ring-indigo-500"
                    />
                    <label htmlFor={`primary-${contact.id}`} className="ml-2 text-sm text-gray-700">Set as Primary</label>
                </div>
            </div>
        ))}
        <p className="text-center text-sm text-gray-500 italic">...More contacts can be added here...</p>
    </div>
);

const Emergency = () => {
    const [contacts, setContacts] = useState(initialContacts);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalContacts, setModalContacts] = useState([]);

    const handleEditClick = () => {
        setModalContacts(JSON.parse(JSON.stringify(contacts)));
        setIsModalOpen(true);
    };

    const handleModalClose = () => {
        setIsModalOpen(false);
        setModalContacts([]);
    };

    const handleContactChange = (id, e) => {
        const { name, value, type, checked } = e.target;
        const newValue = type === 'checkbox' ? checked : value;
        setModalContacts(prev => prev.map(contact => {
            if (contact.id === id) {
                return { ...contact, [name]: newValue };
            }
            if (name === 'primary' && checked) {
                return { ...contact, primary: false };
            }
            return contact;
        }));
    };
    const handleSave = () => {
        console.log("Saving new emergency contacts:", modalContacts);
        setContacts(modalContacts); 
        handleModalClose();
    };

    return (
        <>
            <div className="background-color shadow-md border text-gray-700">
                <div className="flex justify-between items-center p-2 mb-4">
                    <h2 className="text-[16px] font-bold text-gray-800">Emergency Contacts</h2>
                    <button 
                        onClick={handleEditClick}
                        className="retro-btn">
                        Edit
                    </button>
                </div>

                <div className="space-y-1">
                    {contacts.length > 0 ? (
                        contacts.map(contact => (
                            <ContactRow key={contact.id} contact={contact} />
                        ))
                    ) : (
                        <p className="text-gray-700 italic text-sm">No emergency contacts listed. Please add one.</p>
                    )}
                </div>
            </div>

            {/* Retro Modal for Editing Contacts */}
            <RetroModal
                open={isModalOpen}
                onClose={handleModalClose}
                title="Edit Emergency Contacts"
                onSave={handleSave}>
                <EditContactsContent 
                    contacts={modalContacts}
                    handleContactChange={handleContactChange}
                />
            </RetroModal>
        </>
    );
}

export default Emergency;