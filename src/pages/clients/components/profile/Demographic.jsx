import React, { useState } from 'react';
import { RetroModal } from '../../../../components/RetroModal';
import { Pencil as Edit } from 'lucide-react';
// --------------------
// DataField: readonly display field
// --------------------
export const DataField = ({ label, value }) => (
    <div className="mb-2">
        <div className="uppercase tracking-wide text-[12px] font-semibold mb-0.5">{label}</div>
        <div className="text-[12px]">{value || 'N/A'}</div>
    </div>
);

// --------------------
// DataFieldInput: editable input for modal
// --------------------
export const DataFieldInput = ({ label, value, onChange, type = 'text', options = [], ...props }) => {
    const inputClasses = 'w-full retro-input text-[12px]';
    let InputElement;

    if (type === 'select' && options.length > 0) {
        InputElement = (
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={inputClasses}
            >
                <option value="">Select...</option>
                {options.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                ))}
            </select>
        );
    } else if (type === 'textarea') {
        InputElement = (
            <textarea
                value={value || ''}
                onChange={(e) => onChange(e.target.value)}
                className={inputClasses}
                rows={props.rows || 3}
            />
        );
    } else {
        InputElement = (
            <input
                type={type}
                value={value || ''}
                onChange={(e) => onChange(e.target.value)}
                className={inputClasses}
                {...props}
            />
        );
    }

    return (
        <div className="mb-2">
            <label className="block uppercase tracking-wide text-black font-semibold mb-1 text-[12px]">
                {label}
            </label>
            {InputElement}
        </div>
    );
};

// --------------------
// SectionCard: card wrapper with Edit button
// --------------------
export const SectionCard = ({ title, onEditClick, children }) => {
    return (
        <div className="bg-white border shadow-legacy space-y-2">
            <div className="flex items-center justify-between px-2 py-1 background-color border-b">
                <h3 className="text-[11px] font-semibold text-black uppercase tracking-wide">{title}</h3>
                <div className="flex items-center gap-2">
                    <button
                        onClick={onEditClick}
                        className='retro-btn p-1 flex items-center justify-center'
                        aria-label="Edit Profile">
                        <Edit size={14} />
                    </button>
                </div>
            </div>
            <div className="p-2">{children}</div>
        </div>
    );
};

// --------------------
// Demographic Component
// --------------------
const Demographic = () => {
    // DEMOGRAPHICS STATE
    const [demo, setDemo] = useState({
        preferredName: 'John Doe',
        maritalStatus: 'Single',
        primaryLanguage: 'English',
        livingSituation: 'Alone',
        primaryPhone: '(509) 555-1234',
        email: 'john.doe@example.com',
        serviceAddressLine1: '123 Main St',
        serviceAddressLine2: 'Apt 4B',
    });

    // IDENTIFICATION STATE
    const [identification, setIdentification] = useState({
        dlNumber: 'D1234567',
        dlIssueDate: '2020-01-01',
        dlExpiration: '2025-01-01',
    });

    // MODAL STATE
    const [modalOpen, setModalOpen] = useState(false);
    const [modalSection, setModalSection] = useState(null); // 'demographics' | 'identification'
    const [modalDraft, setModalDraft] = useState(null);

    // OPEN MODAL
    const openEditModal = (section) => {
        if (section === 'demographics') setModalDraft({ ...demo });
        if (section === 'identification') setModalDraft({ ...identification });
        setModalSection(section);
        setModalOpen(true);
    };

    // CLOSE MODAL
    const closeModal = () => {
        setModalOpen(false);
        setModalSection(null);
        setModalDraft(null);
    };

    // UPDATE DRAFT
    const updateModalDraft = (key, value) => {
        setModalDraft((prev) => ({ ...prev, [key]: value }));
    };

    // SAVE HANDLER PASSED TO MODAL
    const handleSave = () => {
        if (modalSection === 'demographics') setDemo({ ...modalDraft });
        if (modalSection === 'identification') setIdentification({ ...modalDraft });
        closeModal();
    };

    // Helper to format dates for display
    const formatDate = (dateStr) => {
        if (!dateStr) return 'N/A';
        const date = new Date(dateStr);
        return date.toLocaleDateString();
    };

    return (
        <div className="space-y-4">
            {/* DEMOGRAPHICS */}
            <SectionCard title="Demographics & Primary Details" onEditClick={() => openEditModal('demographics')}>
                <div className="grid gap-3 md:grid-cols-2">
                    <DataField label="Preferred Name" value={demo.preferredName} />
                    <DataField label="Marital Status" value={demo.maritalStatus} />
                    <DataField label="Primary Language" value={demo.primaryLanguage} />
                    <DataField label="Living Situation" value={demo.livingSituation} />
                    <DataField label="Primary Phone" value={demo.primaryPhone} />
                    <DataField label="Email (optional)" value={demo.email} />
                    <div className="md:col-span-2">
                        <DataField label="Service Address" value={`${demo.serviceAddressLine1}\n${demo.serviceAddressLine2}`} />
                    </div>
                </div>
            </SectionCard>

            {/* IDENTIFICATION */}
            <SectionCard title="Identification" onEditClick={() => openEditModal('identification')}>
                <div className="grid p-2 gap-3 md:grid-cols-3">
                    <DataField label="Driver License #" value={identification.dlNumber} />
                    <DataField label="DL Issue Date" value={formatDate(identification.dlIssueDate)} />
                    <DataField label="DL Expiration" value={formatDate(identification.dlExpiration)} />
                </div>
            </SectionCard>

            {/* MODAL */}
            <RetroModal
                open={modalOpen}
                onClose={closeModal}
                title={modalSection === 'demographics' ? 'Edit Demographics & Primary Details' : 'Edit Identification'}
                onSave={handleSave}>
                {modalDraft && (
                    <div className={`grid gap-3 ${modalSection === 'demographics' ? 'md:grid-cols-2':'md:grid-cols-1'} `}>
                        {modalSection === 'demographics' ? (
                            <>
                                <DataFieldInput label="Preferred Name" value={modalDraft.preferredName} onChange={(v) => updateModalDraft('preferredName', v)} />
                                <DataFieldInput label="Marital Status" value={modalDraft.maritalStatus} onChange={(v) => updateModalDraft('maritalStatus', v)} />
                                <DataFieldInput label="Primary Language" value={modalDraft.primaryLanguage} onChange={(v) => updateModalDraft('primaryLanguage', v)} />
                                <DataFieldInput label="Living Situation" value={modalDraft.livingSituation} onChange={(v) => updateModalDraft('livingSituation', v)} />
                                <DataFieldInput label="Primary Phone" value={modalDraft.primaryPhone} onChange={(v) => updateModalDraft('primaryPhone', v)} />
                                <DataFieldInput label="Email (optional)" value={modalDraft.email} onChange={(v) => updateModalDraft('email', v)} />
                                <DataFieldInput label="Service Address Line 1" value={modalDraft.serviceAddressLine1} onChange={(v) => updateModalDraft('serviceAddressLine1', v)} />
                                <DataFieldInput label="Service Address Line 2" value={modalDraft.serviceAddressLine2} onChange={(v) => updateModalDraft('serviceAddressLine2', v)} />
                            </>
                        ) : (
                            <>
                                <DataFieldInput label="Driver License #" value={modalDraft.dlNumber} onChange={(v) => updateModalDraft('dlNumber', v)} />
                                <DataFieldInput label="DL Issue Date" type="date" value={modalDraft.dlIssueDate} onChange={(v) => updateModalDraft('dlIssueDate', v)} />
                                <DataFieldInput label="DL Expiration" type="date" value={modalDraft.dlExpiration} onChange={(v) => updateModalDraft('dlExpiration', v)} />
                            </>
                        )}
                    </div>
                )}
            </RetroModal>
        </div>
    );
};

export default Demographic;
