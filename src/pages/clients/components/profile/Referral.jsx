import React, { useState } from 'react';
import { RetroModal } from '../../../../components/RetroModal';
import { Pencil as Edit, MoreVertical } from 'lucide-react';

// --------------------
// SectionCard: card wrapper with Edit button
// --------------------
const SectionCard = ({ title, onEditClick, children }) => {
    return (
        <div className="bg-white relative border shadow-legacy space-y-2">
            <div className="flex items-center justify-between px-2 py-1 back-color border-b">
                <h3 className="text-[11px] font-semibold text-white uppercase tracking-wide">{title}</h3>
                <div className='group'>
                    <div className='p-1 absolute top-[1px] right-1 hover:bg-blue-900'>
                        <MoreVertical size={14} className='text-white'/>
                    </div>
                    <div className='absolute right-2 top-7 z-10 px-2 py-1 border border-gray-100 bg-white shadow flex flex-col gap-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150'>
                        <button onClick={onEditClick} className='text-xs flex flex-row items-center gap-1'>
                            <Edit size={12}/>
                            Edit
                        </button>
                    </div>
                </div>
            </div>
            <div className="p-2">{children}</div>
        </div>
    );
};

// --------------------
// DataField: readonly display field
// --------------------
const DataField = ({ label, value }) => (
    <div className="mb-2">
        <div className="uppercase tracking-wide text-[12px] font-semibold mb-0.5">{label}</div>
        <div className="text-[12px]">{value || 'N/A'}</div>
    </div>
);

// --------------------
// DataFieldInput: editable input for modal
// --------------------
const DataFieldInput = ({ label, value, onChange, type = 'text', options = [], ...props }) => {
    const inputClasses = 'w-full retro-input text-[12px]';
    let InputElement;

    if (type === 'select' && options.length > 0) {
        InputElement = (
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={inputClasses}>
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
// Referral Component
// --------------------
const referralFields = [
    { label: 'Lead Source', key: 'leadSource' },
    { label: 'Start of Care', key: 'startOfCare' },
    { label: 'Referral Source', key: 'referralSource' },
    { label: 'Referral Reason', key: 'referralReason', type: 'textarea', rows: 3 },
    { label: 'Admitting Nurse', key: 'admittingNurse' },
    { label: 'Intake Coordinator', key: 'intakeCoordinator' },
];

const Referral = () => {
    const [intake, setIntake] = useState({
        leadSource: 'Physician Referral',
        startOfCare: '12/10/2025',
        referralSource: 'Dr. Smith',
        referralReason: 'Post-surgery home care',
        admittingNurse: 'Nurse Jane',
        intakeCoordinator: 'John Doe',
    });

    const [modalOpen, setModalOpen] = useState(false);
    const [modalDraft, setModalDraft] = useState(null);

    const openEditModal = () => {
        setModalDraft({ ...intake });
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setModalDraft(null);
    };

    const updateModalDraft = (key, value) => {
        setModalDraft((prev) => ({ ...prev, [key]: value }));
    };

    const handleSave = () => {
        setIntake({ ...modalDraft });
        closeModal();
    };

    return (
        <div>
            <SectionCard title="Intake & Referral" onEditClick={openEditModal}>
                <div className="w-full grid gap-4 grid-cols-2">
                    {referralFields.map((field) => (
                        <div
                            key={field.key}
                            className={field.key === 'referralReason' ? 'md:col-span-1' : ''}>
                            <DataField label={field.label} value={intake[field.key]} />
                        </div>
                    ))}
                </div>
            </SectionCard>

            {/* Edit Modal */}
            <RetroModal
                open={modalOpen}
                onClose={closeModal}
                title="Edit Intake & Referral"
                onSave={handleSave}
            >
                {modalDraft && (
                    <div className="grid gap-3 md:grid-cols-2">
                        {referralFields.map((field) => (
                            <DataFieldInput
                                key={field.key}
                                label={field.label}
                                value={modalDraft[field.key]}
                                type={field.type || 'text'}
                                rows={field.rows}
                                onChange={(val) => updateModalDraft(field.key, val)}
                            />
                        ))}
                    </div>
                )}
            </RetroModal>
        </div>
    );
};

export default Referral;
