import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { RetroLargeModal, RetroModal } from '../../../../components/RetroModal';
import { MoreVertical, Trash2, Pencil as Edit } from 'lucide-react';



const SectionCard = ({ title, children, className, onCreate, onCreateTitle}) => (
    <div className={`border min-h-[30vh] bg-white ${className}`}>
        <div className="flex py-1 px-2   justify-between border-b background-color items-center mb-4">
            <h2 className="text-[14px] font-bold text-gray-800">{title}</h2>
            <button className='retro-btn text-[12px]' onClick={onCreate}>{onCreateTitle}</button>
        </div>
        <div className='p-2 max-h-[60vh] overflow-x-auto'>
            {children}
        </div>
        
    </div>
);


// --- I. Data Definitions ---
const initialAllergies = [
    { id: 1, name: "Penicillin", severity: "Severe", reaction: "Anaphylaxis.", status: "Active" },
    { id: 2, name: "Latex", severity: "Moderate", reaction: "Rash / itching at contact site.", status: "Active" },
];

const initialProblems = [
    { id: 101, name: "Congestive Heart Failure (CHF)", details: "Stable on current regimen; monitor weight & edema.", status: "Active" },
    { id: 102, name: "Hypertension", details: "Controlled with meds; monitor BP each visit.", status: "Active" },
    { id: 103, name: "Osteoarthritis", details: "Chronic knee/hip pain impacting mobility.", status: "Active" },
    { id: 104, name: "Mild Cognitive Impairment", details: "Requires reminders and safety cues.", status: "Active" },
];


const AllergyView = ({ allergy, onEdit, onDelete }) => (
    <div className="flex relative justify-between items-star text-sm pr-2">
        <p className="flex-1 min-w-0">
            <span className={`font-semibold text-red-600`}>{allergy.name}</span>
            <span className="text-gray-500"> - {allergy.severity}; {allergy.reaction}</span>
            <span className="text-green-600 font-medium ml-1">({allergy.status})</span>
        </p>
        <div className=" flex space-x-1 ml-4 flex-shrink-0">
            <div className='group'>
                <div className='p-1 absolute top-[1px] right-1 hover:bg-gray-100'>
                    <MoreVertical size={14}/>
                </div>
                <div className='absolute right-2 top-7 z-10 px-2 py-1 border border-gray-100 bg-white shadow flex flex-col gap-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150'>
                    <button 
                        aria-label={`Edit ${allergy.name}`}
                        onClick={onEdit} className='text-xs flex flex-row items-center gap-2'>
                        <Edit size={12}/>
                        Edit
                    </button>
                    <button 
                        aria-label={`Delete ${allergy.name}`}
                        onClick={onDelete} className='text-xs flex flex-row items-center gap-2'>
                        <Trash2 size={12} className='text-red-700'/>
                        Delete
                    </button>
                </div>
            </div>
        </div>
    </div>
);


const ProblemView = ({ problem, onEdit, onDelete }) => (
    <div className="flex relative justify-between items-start text-sm pr-2">
        <p className="flex-1 min-w-0">
            <span className="font-semibold text-black">{problem.name}</span>
            <span className="text-green-600 font-medium ml-1">({problem.status})</span>
            <span className="text-gray-900"> — {problem.details}</span>
        </p>
        <div className="flex space-x-1 ml-4 flex-shrink-0">
            <div className='group'>
                <div className='p-1 absolute top-[1px] right-1 hover:bg-gray-100'>
                    <MoreVertical size={14}/>
                </div>
                <div className='absolute right-2 top-7 z-10 px-2 py-1 border border-gray-100 bg-white shadow flex flex-col gap-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150'>
                    <button 
                        aria-label={`Edit ${problem.name}`}
                        onClick={onEdit} className='text-xs flex flex-row items-center gap-2'>
                        <Edit size={12}/>
                        Edit
                    </button>
                    <button 
                        aria-label={`Delete ${problem.name}`}
                        onClick={onDelete} className='text-xs flex flex-row items-center gap-2'>
                        <Trash2 size={12} className='text-red-700'/>
                        Delete
                    </button>
                </div>
            </div>
        </div>
    </div>
);


const emptyAllergy = { name: '', severity: '', reaction: '', status: 'Active' };
const emptyProblem = { name: '', details: '', status: 'Active' };

const AddEditAllergyModal = ({ isOpen, onClose, onSubmit, initialData }) => {
    const [formData, setFormData] = useState(initialData || emptyAllergy);

    useEffect(() => {
        setFormData(initialData || emptyAllergy);
    }, [initialData, isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        onSubmit(formData);
    };

    const title = initialData ? 'Edit Allergy' : 'Add Allergy';

    return (
        <RetroModal open={isOpen} onClose={onClose} onSave={handleSubmit} title={title}>
            <form className="space-y-4">
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Allergy Name" required className="w-full retro-input" />
                <input type="text" name="severity" value={formData.severity} onChange={handleChange} placeholder="Severity (e.g., Severe, Moderate)" className="w-full retro-input" />
                <textarea name="reaction" value={formData.reaction} onChange={handleChange} placeholder="Reaction/Details (e.g., Anaphylaxis)" className="w-full retro-input"></textarea>

                {/* Status Selector */}
                <select name="status" value={formData.status} onChange={handleChange} className="w-full retro-input">
                    <option value="Active">Active</option>
                    <option value="Resolved">Resolved</option>
                </select>
            </form>
        </RetroModal>
    );
};


const AddEditProblemModal = ({ isOpen, onClose, onSubmit, initialData }) => {
    const [formData, setFormData] = useState(initialData || emptyProblem);

    useEffect(() => {
        setFormData(initialData || emptyProblem);
    }, [initialData, isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        onSubmit(formData);
    };

    const title = initialData ? 'Edit Problem' : 'Add Problem';

    return (
        <RetroModal open={isOpen} onClose={onClose} title={title} onSave={handleSubmit}>
            <form className="space-y-4">
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Problem Name (e.g., Hypertension)" required className="w-full retro-input" />
                <textarea name="details" value={formData.details} onChange={handleChange} placeholder="Detailed notes (e.g., Stable on current regimen)" required className="w-full retro-input"></textarea>

                {/* Status Selector */}
                <select name="status" value={formData.status} onChange={handleChange} className="w-full retro-input">
                    <option value="Active">Active</option>
                    <option value="Resolved">Resolved</option>
                </select>
            </form>
        </RetroModal>
    );
};

const AllergiesAndProblemsSection = () => {
    const [allergies, setAllergies] = useState(initialAllergies);
    const [problems, setProblems] = useState(initialProblems);

    const [isAllergyModalOpen, setIsAllergyModalOpen] = useState(false);
    const [isProblemModalOpen, setIsProblemModalOpen] = useState(false);
    const [editingAllergy, setEditingAllergy] = useState(null);
    const [editingProblem, setEditingProblem] = useState(null);


    const handleAddOrEditAllergy = useCallback((newOrUpdatedAllergy) => {
        if (newOrUpdatedAllergy.id) {
            setAllergies(prev => prev.map(a =>
                a.id === newOrUpdatedAllergy.id ? newOrUpdatedAllergy : a
            ));
        } else {
            const newId = Math.max(...allergies.map(a => a.id), 0) + 1;
            setAllergies(prev => [...prev, { ...newOrUpdatedAllergy, id: newId }]);
        }
        setIsAllergyModalOpen(false);
        setEditingAllergy(null);
    }, [allergies]);

    const handleDeleteAllergy = useCallback((id) => {
        setAllergies(prev => prev.filter(a => a.id !== id));
    }, []);

    const openAllergyAddModal = () => {
        setEditingAllergy(null);
        setIsAllergyModalOpen(true);
    };

    const openAllergyEditModal = (allergy) => {
        setEditingAllergy(allergy);
        setIsAllergyModalOpen(true);
    };

    const handleAddOrEditProblem = useCallback((newOrUpdatedProblem) => {
        if (newOrUpdatedProblem.id) {
            setProblems(prev => prev.map(p =>
                p.id === newOrUpdatedProblem.id ? newOrUpdatedProblem : p
            ));
        } else {
            const newId = Math.max(...problems.map(p => p.id), 100) + 1;
            setProblems(prev => [...prev, { ...newOrUpdatedProblem, id: newId }]);
        }
        setIsProblemModalOpen(false);
        setEditingProblem(null);
    }, [problems]);

    const handleDeleteProblem = useCallback((id) => {
        setProblems(prev => prev.filter(p => p.id !== id));
    }, []);

    const openProblemAddModal = () => {
        setEditingProblem(null);
        setIsProblemModalOpen(true);
    };

    const openProblemEditModal = (problem) => {
        setEditingProblem(problem);
        setIsProblemModalOpen(true);
    };

    return (
        <div className='grid md:grid-cols-2 gap-2'>
            <SectionCard
                title="ALLERGIES(DETAILED)"
                className="flex flex-col"
                onCreate={openAllergyAddModal}
                onCreateTitle="+ Add Allergy">
                <div>
                    <div className="space-y-3 min-h-[40vh]">
                        {allergies.map(allergy => (
                            <AllergyView
                                key={allergy.id}
                                allergy={allergy}
                                onEdit={() => openAllergyEditModal(allergy)}
                                onDelete={() => handleDeleteAllergy(allergy.id)}
                            />
                        ))}
                        {allergies.length === 0 && (
                            <p className="text-sm text-gray-500 italic">No allergies recorded.</p>
                        )}
                    </div>
                </div>

                {/* Modals */}
                <AddEditAllergyModal
                    isOpen={isAllergyModalOpen}
                    onClose={() => { setIsAllergyModalOpen(false); setEditingAllergy(null); }}
                    onSubmit={handleAddOrEditAllergy}
                    initialData={editingAllergy}
                />

            </SectionCard>
            <SectionCard
                title="PROBLEM LIST"
                className="flex flex-col"
                onCreate={openProblemAddModal}
                onCreateTitle="+ Add Problem">
                <div>
                    <div className="space-y-3  min-h-[40vh]">
                        {problems.map(problem => (
                            <ProblemView
                                key={problem.id}
                                problem={problem}
                                onEdit={() => openProblemEditModal(problem)}
                                onDelete={() => handleDeleteProblem(problem.id)}
                            />
                        ))}
                        {problems.length === 0 && (
                            <p className="text-sm text-gray-500 italic">No problems recorded.</p>
                        )}
                    </div>
                </div>
                <AddEditProblemModal
                    isOpen={isProblemModalOpen}
                    onClose={() => { setIsProblemModalOpen(false); setEditingProblem(null); }}
                    onSubmit={handleAddOrEditProblem}
                    initialData={editingProblem}
                />
            </SectionCard>
        </div>
    );
};

export default AllergiesAndProblemsSection;