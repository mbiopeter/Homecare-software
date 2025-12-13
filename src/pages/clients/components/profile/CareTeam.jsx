import React, { useState, useCallback, useMemo } from 'react';
import { Pencil as Edit, MoreVertical, Plus } from 'lucide-react'; 
import { RetroModal } from '../../../../components/RetroModal';



const SectionCard = ({ title, onEditClick, onAddClick, children, toolTipvalue }) => {
    return (
        <div className="bg-white relative border shadow-legacy" >
            <div className="flex items-center justify-between px-2 py-1 back-color border-b" >
                <h3 className="text-[11px] font-semibold text-white uppercase tracking-wide">
                    {title}
                </h3>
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


const DataFieldInput = ({ label, id, type = "text", value, onChange, options = [], ...props }) => {
    const controlledValue = value === null || value === undefined ? "" : value; 
    
    const inputClasses = "w-full text-[14px] retro-input ";
    let InputElement;
    
    if (options.length > 0 && type === "select") {
        InputElement = (
            <select
                id={id}
                name={id}
                value={controlledValue}
                onChange={(e) => onChange(e.target.value)}
                className={inputClasses}>
                <option value="">Select...</option>
                {options.map(option => (
                    <option key={option} value={option}>{option}</option>
                ))}
            </select>
        );
    } else if (type === "textarea") {
        InputElement = (
            <textarea
                id={id}
                name={id}
                value={controlledValue}
                onChange={(e) => onChange(e.target.value)}
                className={inputClasses}
                rows={props.rows || 3} />
        );
    } else {
        InputElement = (
            <input
                id={id}
                name={id}
                type={type}
                value={controlledValue}
                onChange={(e) => onChange(e.target.value)}
                className={inputClasses}
                {...props} />
        );
    }

    return (
        <div>
            <label htmlFor={id} className="block uppercase tracking-wide text-black font-semibold mb-1 text-[12px]">
                {label}
            </label>
            {InputElement}
        </div>
    );
};


function CareTeam() {
    const initialCareTeam = {
        primaryCaregivers: 'Garcia, Ana — Primary weekday caregiver (AM visits)\nLee, Marcus — Evening / companion visits',
        rnCaseManager: 'RN: Sarah Mitchell',
        scheduler: 'Jane Smith (Scheduler / Admin)',
        caseManager: 'RN: Sarah Mitchell'
    };
    
    const [careTeam, setCareTeam] = useState(initialCareTeam);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [draftTeam, setDraftTeam] = useState(initialCareTeam); 

    const handleEditClick = useCallback(() => {
        setDraftTeam(careTeam);
        setIsModalOpen(true);
    }, [careTeam]);

    const updateDraft = useCallback((field, value) => {
        setDraftTeam(prev => ({ ...prev, [field]: value }));
    }, []); 

    const handleSave = useCallback(() => {
        setCareTeam(draftTeam);
        setIsModalOpen(false);
    }, [draftTeam]);

    const handleCloseModal = useCallback(() => {
        setIsModalOpen(false);
    }, []);

    const CareTeamView = useMemo(() => (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
            <div>
                <div className="text-[12px] text-black uppercase font-semibold">Primary Caregivers</div>
                <ul className="mt-0.5 space-y-0.5 text-black whitespace-pre-wrap">
                    {careTeam.primaryCaregivers.split('\n').map((line, idx) => (
                        <li key={idx}>{line}</li>
                    ))}
                </ul>
            </div>
            <div>
                <div className="text-[12px] text-black uppercase font-semibold">RN / Case Manager</div>
                <div className="mt-0.5">{careTeam.rnCaseManager}</div>
            </div>
            <div>
                <div className="text-[12px] text-black uppercase font-semibold">Scheduler</div>
                <div className="mt-0.5">{careTeam.scheduler}</div>
            </div>
            <div>
                <div className="text-[12px] text-black uppercase font-semibold">Case Manager</div>
                <div className="mt-0.5">{careTeam.caseManager}</div>
            </div>
        </div>
    ), [careTeam]); // Only re-calculate if careTeam changes

    
    const CareTeamEditForm = useMemo(() => (
        <form className="space-y-4">
            <DataFieldInput 
                label="Primary Caregivers (One per line)" 
                id="primaryCaregivers" 
                type="textarea" 
                value={draftTeam.primaryCaregivers} 
                onChange={(v) => updateDraft('primaryCaregivers', v)}
                rows={5}
            />
            <DataFieldInput 
                label="RN / Case Manager" 
                id="rnCaseManager" 
                value={draftTeam.rnCaseManager} 
                onChange={(v) => updateDraft('rnCaseManager', v)}
            />
            <DataFieldInput 
                label="Scheduler" 
                id="scheduler" 
                value={draftTeam.scheduler} 
                onChange={(v) => updateDraft('scheduler', v)}
            />
            <DataFieldInput 
                label="Case Manager" 
                id="caseManager" 
                value={draftTeam.caseManager} 
                onChange={(v) => updateDraft('caseManager', v)}
            />
        </form>
    ), [draftTeam, updateDraft, handleSave, handleCloseModal]); 

    return (
        <>
            <SectionCard
                title="Care Team"
                onEditClick={handleEditClick}
                toolTipvalue="View and manage the assigned Care Team members.">
                {CareTeamView}
            </SectionCard>

            <RetroModal
                onSave={handleSave}
                open={isModalOpen}
                onClose={handleCloseModal}
                title="Edit Care Team Details">
                {CareTeamEditForm}
            </RetroModal>
        </>
    );
}

export default CareTeam