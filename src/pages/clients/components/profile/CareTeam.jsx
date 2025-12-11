import React, { useState } from 'react';
import Tooltip from '@mui/material/Tooltip';
import {Pencil as Edit } from 'lucide-react';
const SectionCard = ({ title, onEditClick, onAddClick, children, toolTipvalue }) => {
    return (
        <div className="bg-white border shadow-legacy" >
            <Tooltip className="flex items-center justify-between px-2 py-1 background-color border-b" title={toolTipvalue}>
                <h3 className="text-[11px] font-semibold text-black uppercase tracking-wide">
                    {title}
                </h3>

                <div className="flex items-center gap-2">
                    {onAddClick && (
                        <button
                            onClick={onAddClick}
                            className="retro-btn p-1 flex items-center justify-center"
                            aria-label={`Add ${title.replace(' & Contacts', '')}`}
                            type="button">
                            <Plus size={14} />
                        </button>
                    )}
                    {onEditClick && (
                        <button
                            onClick={onEditClick}
                            className="retro-btn p-1 flex items-center justify-center"
                            aria-label={`Edit ${title}`}
                            type="button">
                            <Edit size={14} />
                        </button>
                    )}
                </div>
            </Tooltip>

            <div className="p-2">{children}</div>
        </div>
    );
};

const DataFieldInput = ({ label, id, type = "text", value, onChange, options = [], ...props }) => {
    const inputClasses = "w-full text-[14px] retro-input ";
    let InputElement;
    if (options.length > 0 && type === "select") {
        InputElement = (
            <select
                id={id}
                name={id}
                value={value}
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
                value={value || ""}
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
                value={value || ""}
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
    const [careTeam, setCareTeam] = useState({
        primaryCaregivers: 'Garcia, Ana — Primary weekday caregiver (AM visits)\nLee, Marcus — Evening / companion visits',
        rnCaseManager: 'RN: Sarah Mitchell',
        scheduler: 'Jane Smith (Scheduler / Admin)',
        caseManager: 'RN: Sarah Mitchell'
    });
    return (
        <SectionCard
            title="Care Team">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
                <div>
                    <div className="text-[12px] text-black uppercase font-semibold">Primary Caregivers</div>
                    <ul className="mt-0.5 space-y-0.5 text-black">
                        {careTeam.primaryCaregivers.split('\n').map((line, idx) => <li key={idx}>{line}</li>)}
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
        </SectionCard>
    )
}

export default CareTeam