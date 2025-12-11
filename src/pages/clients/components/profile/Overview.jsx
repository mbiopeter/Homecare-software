import React, { useCallback, useState } from "react";
import {Pencil as Edit } from 'lucide-react';
import { RetroModal } from "../../../../components/RetroModal";


const DataFieldInput = ({ label, id, type = "text", value, onChange, options = [], ...props }) => {
    const inputClasses = "w-full retro-input ";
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
                rows={props.rows || 3}/>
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
                {...props}/>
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

const SectionCard = ({ title, editing,editable = true, onEditClick, onSave, onCancel, children, onAddClick }) => {
    return (
        <div className="bg-white border  shadow-legacy  space-y-2">
            <div className="flex items-center justify-between px-2 py-1 background-color border-b">
                <h3 className="text-[11px] font-semibold text-black uppercase tracking-wide">
                    {title}
                </h3>

                {editable &&<div className="flex items-center gap-2">
                    {editing ? (
                        <>
                        <button
                            onClick={onCancel}
                            className="retro-btn text-[12px]"
                            type="button">
                            Cancel
                        </button>
                        <button
                            onClick={onSave}
                            className="retro-btn text-[12px]"
                            type="button">
                            Save
                        </button>
                        </>
                    ) : (
                        <div className="flex items-center gap-2">
                            <button
                                onClick={onEditClick}
                                className='retro-btn p-1 flex items-center justify-center'
                                aria-label="Edit Profile">
                                <Edit size={14} />
                            </button>
                        </div>
                    )}
                </div>}
                {onAddClick &&<button className="retro-btn text-[12px]" onClick={onAddClick}>
                    + Add Communication Note
                </button>}
            </div>

            <div className="p-2  max-h-[25vh] overflow-y-auto">{children}</div>
        </div>
    );
};

export default function PatientView() {

    const [clinical, setClinical] = useState({
        primaryDiagnosis: 'CHF, Hypertension',
        secondaryConditions: 'Osteoarthritis, Mild Cognitive Impairment',
        primaryPhysician: 'Dr. Angela Perez · Yakima Valley Clinic',
        allergiesSummary: 'Penicillin · Latex',
        fallRisk: 'High',
        skilledNeeds: 'ADLs · Medication Mgmt',
        reevalDue: '02/15/2026',
        emergencyPlan: 'Notify 911 & Mary · See care plan pg. 2'
    });
    const [clinicalEditing, setClinicalEditing] = useState(false);
    const [clinicalBackup, setClinicalBackup] = useState(null);


    const [codeStatus, setCodeStatus] = useState({
        codeStatus: 'Full Code (POLST on file)',
        preferredHospital: 'Yakima Valley Hospital',
        preferredPharmacy: 'Walgreens – 3rd Ave, Yakima',
        dmeVendor: 'HomeCare DME, Yakima',
        homeSafety: 'Small dog (friendly); no weapons reported; no smoking / no home O₂.',
        accessGateCode: 'N/A · Single-family home'
    });
    const [codeStatusEditing, setCodeStatusEditing] = useState(false);
    const [codeStatusBackup, setCodeStatusBackup] = useState(null);


    const [functional, setFunctional] = useState({
        mobilityBaseline: 'Ambulates with front-wheeled walker indoors; supervision outdoors.',
        cognition: 'Mild Cognitive Impairment; oriented x3 with occasional short-term memory issues.',
        behaviorRisk: 'Occasional forgetfulness; no known wandering or exit-seeking behaviors.',
        culturalReligious: 'Christian faith; prefers soft gospel music; values privacy and consistent routines.',
    });
    const [functionalEditing, setFunctionalEditing] = useState(false);
    const [functionalBackup, setFunctionalBackup] = useState(null);

    const startEditing = (section) => {
        switch (section) {
        case 'clinical':
            setClinicalBackup({ ...clinical });
            setClinicalEditing(true);
            break;
        case 'codeStatus':
            setCodeStatusBackup({ ...codeStatus });
            setCodeStatusEditing(true);
            break;
        case 'functional':
            setFunctionalBackup({ ...functional });
            setFunctionalEditing(true);
            break;
        default:
            break;
        }
    };


    const cancelEditing = (section) => {
        switch (section) {
        case 'clinical':
            if (clinicalBackup) setClinical(clinicalBackup);
            setClinicalBackup(null);
            setClinicalEditing(false);
            break;
        case 'codeStatus':
            if (codeStatusBackup) setCodeStatus(codeStatusBackup);
            setCodeStatusBackup(null);
            setCodeStatusEditing(false);
            break;
        case 'functional':
            if (functionalBackup) setFunctional(functionalBackup);
            setFunctionalBackup(null);
            setFunctionalEditing(false);
            break;
        default:
            break;
        }
    };


    const saveEditing = (section) => {
        switch (section) {
        case 'clinical':
            setClinicalBackup(null);
            setClinicalEditing(false);
            break;
        case 'codeStatus':
            setCodeStatusBackup(null);
            setCodeStatusEditing(false);
            break;
        case 'functional':
            setFunctionalBackup(null);
            setFunctionalEditing(false);
            break;
        default:
            break;
        }
    };

    const updateClinical = (key, val) => setClinical(prev => ({ ...prev, [key]: val }));
    const updateCodeStatus = (key, val) => setCodeStatus(prev => ({ ...prev, [key]: val }));
    const updateFunctional = (key, val) => setFunctional(prev => ({ ...prev, [key]: val }));


    const [preferences, setPreferences] = useState(['Prefers video calls', 'Requires simple language', 'Do not call before 9 AM']);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleAddPreference = useCallback((newPreference) => {
        setPreferences(prev => [...prev, newPreference]);
        setIsModalOpen(false);
    }, []);

    const handleRemovePreference = useCallback((index) => {
        setPreferences(prev => prev.filter((_, i) => i !== index));
    }, []);
    return (
        <div className="w-full flex items-center justify-center">
            <main className="flex-1 overflow-y-auto text-[11px] space-y-2">

                <section className="client-tab space-y-4">
                    <div className="grid gap-4 grid-cols-2">


                        {/* Clinical Snapshot */}
                        <SectionCard
                            title="Clinical Snapshot"
                            editing={clinicalEditing}
                            editable={false}
                            onEditClick={() => startEditing('clinical')}
                            onCancel={() => cancelEditing('clinical')}
                            onSave={() => saveEditing('clinical')}>
                            {clinicalEditing ? (
                            <div className="grid gap-3 md:grid-cols-2">
                                <DataFieldInput label="Primary Diagnosis" id="primaryDiagnosis" value={clinical.primaryDiagnosis} onChange={(v) => updateClinical('primaryDiagnosis', v)} />
                                <DataFieldInput label="Secondary Conditions" id="secondaryConditions" value={clinical.secondaryConditions} onChange={(v) => updateClinical('secondaryConditions', v)} />
                                <DataFieldInput label="Primary Physician" id="primaryPhysician" value={clinical.primaryPhysician} onChange={(v) => updateClinical('primaryPhysician', v)} />
                                <DataFieldInput label="Allergies (summary)" id="allergiesSummary" value={clinical.allergiesSummary} onChange={(v) => updateClinical('allergiesSummary', v)} />
                                <DataFieldInput label="Fall Risk" id="fallRisk" value={clinical.fallRisk} onChange={(v) => updateClinical('fallRisk', v)} />
                                <DataFieldInput label="Skilled Needs" id="skilledNeeds" value={clinical.skilledNeeds} onChange={(v) => updateClinical('skilledNeeds', v)} />
                                <DataFieldInput label="Re-eval Due" id="reevalDue" value={clinical.reevalDue} onChange={(v) => updateClinical('reevalDue', v)} />
                                <DataFieldInput label="Emergency Plan" id="emergencyPlan" value={clinical.emergencyPlan} onChange={(v) => updateClinical('emergencyPlan', v)} />
                            </div>
                            ) : (
                                <>
                                    {/* TOP GRID — matches screenshot layout exactly */}
                                    <div className="grid gap-3 md:grid-cols-2">
                                        <div>
                                            <div className="text-[12px] text-black uppercase font-semibold">
                                                Primary Diagnosis
                                            </div>
                                            <div className="mt-0.5">{clinical.primaryDiagnosis}</div>
                                        </div>

                                        <div>
                                            <div className="text-[12px] text-black uppercase font-semibold">
                                                Secondary Conditions
                                            </div>
                                            <div className="mt-0.5">{clinical.secondaryConditions}</div>
                                        </div>

                                        <div>
                                            <div className="text-[12px] text-black uppercase font-semibold">
                                                Primary Physician
                                            </div>
                                            <div className="mt-0.5">{clinical.primaryPhysician}</div>
                                        </div>

                                        <div>
                                            <div className="text-[12px] text-black uppercase font-semibold">
                                                Allergies (Summary)
                                            </div>
                                            <div className="mt-0.5 font-semibold text-[#971818e6]">
                                                {clinical.allergiesSummary}
                                            </div>
                                        </div>
                                    </div>

                                    {/* DIVIDER */}
                                    <div className="border-t border-gray-500 mt-3 mb-2"></div>

                                    {/* BOTTOM CARDS — same style as screenshot */}
                                    <div className="grid gap-3 md:grid-cols-3 text-[12px]">
                                        {/* FALL RISK */}
                                        <div className="border border-gray-500 px-3 py-2 bg-gray-100">
                                            <div className="text-black uppercase ">Fall Risk</div>
                                            <div className="mt-0.5 font-semibold text-amber-500">
                                                {clinical.fallRisk}
                                            </div>
                                            <div className="mt-0.5 text-black">
                                                2 falls in last 90 days
                                            </div>
                                        </div>

                                        {/* SKILLED NEEDS */}
                                        <div className="border border-gray-500 px-3 py-2 bg-gray-100">
                                            <div className="text-black uppercase ">Skilled Needs</div>
                                            <div className="mt-0.5 font-semibold text-black">
                                                {clinical.skilledNeeds}
                                            </div>
                                            <div className="mt-0.5 text-black">
                                                Re-eval due: {clinical.reevalDue}
                                            </div>
                                        </div>

                                        {/* EMERGENCY PLAN */}
                                        <div className="border border-gray-500 px-3 py-2 bg-gray-100">
                                            <div className="text-black uppercase ">Emergency Plan</div>
                                            <div className="mt-0.5 font-semibold text-black">
                                                {clinical.emergencyPlan.split('·')[0]}
                                            </div>
                                            <div className="mt-0.5 text-black">
                                                {clinical.emergencyPlan.split('·').slice(1).join('·')}
                                            </div>
                                        </div>
                                    </div>
                                </>


                            )}
                        </SectionCard>

                        {/* Code Status & Safety Flags */}
                        <SectionCard
                            title="Code Status & Safety Flags"
                            editing={codeStatusEditing}
                            editable={false}
                            onEditClick={() => startEditing('codeStatus')}
                            onCancel={() => cancelEditing('codeStatus')}
                            onSave={() => saveEditing('codeStatus')}>
                            {codeStatusEditing ? (
                            <div className="grid gap-3 md:grid-cols-2">
                                <DataFieldInput label="Code Status" id="codeStatus" value={codeStatus.codeStatus} onChange={(v) => updateCodeStatus('codeStatus', v)} />
                                <DataFieldInput label="Preferred Hospital" id="preferredHospital" value={codeStatus.preferredHospital} onChange={(v) => updateCodeStatus('preferredHospital', v)} />
                                <DataFieldInput label="Preferred Pharmacy" id="preferredPharmacy" value={codeStatus.preferredPharmacy} onChange={(v) => updateCodeStatus('preferredPharmacy', v)} />
                                <DataFieldInput label="DME Vendor" id="dmeVendor" value={codeStatus.dmeVendor} onChange={(v) => updateCodeStatus('dmeVendor', v)} />
                                <DataFieldInput label="Home Safety" id="homeSafety" type="textarea" value={codeStatus.homeSafety} onChange={(v) => updateCodeStatus('homeSafety', v)} rows={2} />
                                <DataFieldInput label="Access / Gate Code" id="accessGateCode" value={codeStatus.accessGateCode} onChange={(v) => updateCodeStatus('accessGateCode', v)} />
                            </div>
                            ) : (
                                <>
                                    {/* 2-Column aligned grid */}
                                    <div className="grid gap-3 md:grid-cols-2">
                                        <div>
                                            <div className="text-[12px] text-black uppercase font-semibold">
                                                Code Status
                                            </div>
                                            <div className="mt-0.5 ">
                                                {codeStatus.codeStatus}
                                            </div>
                                        </div>

                                        <div>
                                            <div className="text-[12px] text-black uppercase font-semibold">
                                                Preferred Hospital
                                            </div>
                                            <div className="mt-0.5">
                                                {codeStatus.preferredHospital}
                                            </div>
                                        </div>

                                        <div>
                                            <div className="text-[12px] text-black uppercase font-semibold">
                                                Preferred Pharmacy
                                            </div>
                                            <div className="mt-0.5">
                                                {codeStatus.preferredPharmacy}
                                            </div>
                                        </div>

                                        <div>
                                            <div className="text-[12px] text-black uppercase font-semibold">
                                                DME Vendor
                                            </div>
                                            <div className="mt-0.5">
                                                {codeStatus.dmeVendor}
                                            </div>
                                        </div>

                                        <div>
                                            <div className="text-[12px] text-black uppercase font-semibold">
                                                Home Safety
                                            </div>
                                            <div className="mt-0.5">
                                                {codeStatus.homeSafety}
                                            </div>
                                        </div>

                                        <div>
                                            <div className="text-[12px] text-black uppercase font-semibold">
                                                Access / Gate Code
                                            </div>
                                            <div className="mt-0.5">
                                                {codeStatus.accessGateCode}
                                            </div>
                                        </div>
                                    </div>
                                </>

                            )}
                        </SectionCard>

                        {/* Functional & Psychosocial Snapshot */}
                        <SectionCard
                            title="Functional & Psychosocial Snapshot"
                            editing={functionalEditing}
                            editable={false}
                            onEditClick={() => startEditing('functional')}
                            onCancel={() => cancelEditing('functional')}
                            onSave={() => saveEditing('functional')}>
                            {functionalEditing ? (
                            <div className="grid gap-3 md:grid-cols-2">
                                <DataFieldInput label="Mobility Baseline" id="mobilityBaseline" value={functional.mobilityBaseline} onChange={(v) => updateFunctional('mobilityBaseline', v)} />
                                <DataFieldInput label="Cognition" id="cognition" value={functional.cognition} onChange={(v) => updateFunctional('cognition', v)} />
                                <DataFieldInput label="Behavior Risk" id="behaviorRisk" value={functional.behaviorRisk} onChange={(v) => updateFunctional('behaviorRisk', v)} />
                                <DataFieldInput label="Cultural / Religious" id="culturalReligious" value={functional.culturalReligious} onChange={(v) => updateFunctional('culturalReligious', v)} />
                            </div>
                            ) : (
                            <>
                                <div className="grid gap-3 md:grid-cols-2">
                                <div>
                                    <div className="text-[12px] text-black uppercase font-semibold">Mobility Baseline</div>
                                    <div className="mt-0.5">{functional.mobilityBaseline}</div>
                                </div>
                                <div>
                                    <div className="text-[12px] text-black uppercase font-semibold">Cognition</div>
                                    <div className="mt-0.5">{functional.cognition}</div>
                                </div>
                                <div>
                                    <div className="text-[12px] text-black uppercase font-semibold">Behavior Risk</div>
                                    <div className="mt-0.5">{functional.behaviorRisk}</div>
                                </div>
                                <div>
                                    <div className="text-[12px] text-black uppercase font-semibold">Cultural / Religious</div>
                                    <div className="mt-0.5">{functional.culturalReligious}</div>
                                </div>
                                </div>
                            </>
                            )}
                        </SectionCard>

                        <SectionCard
                            title="Communication Preferences"
                            editable={false}
                            onAddClick={() => setIsModalOpen(true)} >
                            <div>
                                {preferences.length > 0 ? (
                                    preferences.map((pref, index) => (
                                        <div key={index} className="flex justify-between items-center">
                                            <div className="text-sm flex flex-row gap-1 items-center py-1 text-black">
                                                <div className="h-1 w-1 rounded-full mr-2 bg-gray-700"></div>
                                                <span>
                                                    {pref}
                                                </span>
                                            </div>
                                            <button
                                                onClick={() => handleRemovePreference(index)}
                                                className="retro-btn p-1 text-xs">
                                                Remove
                                            </button>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-sm text-gray-500 py-2">No communication preferences added. Click '+ Add' to specify.</div>
                                )}
                            </div>
                        </SectionCard>
                        
                        <CommunicationModal
                            isOpen={isModalOpen}
                            onClose={() => setIsModalOpen(false)}
                            onSubmit={handleAddPreference}/>
                    </div>
                </section>
            </main>
        </div>
    );
}


const CommunicationModal = ({ isOpen, onClose, onSubmit }) => {
    const [preference, setPreference] = useState('');

    const handleSubmit = (e) => {
        if (preference.trim()) {
            onSubmit(preference.trim());
            setPreference('');
        }
    };

    return (
        <RetroModal open={isOpen} onSave={handleSubmit} onClose={onClose} title="Add Communication Preference">
            <form className="space-y-4">
                <DataFieldInput
                    label="Preference Detail"
                    value={preference}
                    onChange={setPreference}
                    type="textarea"
                    rows={3}
                />
            </form>
        </RetroModal>
    );
};
