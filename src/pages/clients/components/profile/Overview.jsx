import React, { useCallback, useState } from "react";
import { Pencil as Edit, X as Remove } from 'lucide-react';
import { RetroModal } from "../../../../components/RetroModal";

// --- Utility Components ---

/**
 * Renders an input field, textarea, select box, or date input based on props.
 * Note: 'select' type requires the 'options' array.
 */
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
                    // Using option.value for comparison/value and option.label for display
                    <option key={option.value} value={option.value}>{option.label}</option>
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

/**
 * Handles editing of multiple items (like secondary conditions, allergies, skilled needs).
 */
const MultiItemEditor = ({ label, id, items, onChange, placeholder = "" }) => {
    const [newItem, setNewItem] = useState("");

    const handleAddItem = () => {
        const trimmedItem = newItem.trim();
        if (trimmedItem) {
            onChange([...items, trimmedItem]);
            setNewItem("");
        }
    };

    const handleRemoveItem = (index) => {
        onChange(items.filter((_, i) => i !== index));
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAddItem();
        }
    };

    return (
        <div className="md:col-span-2">
            <label htmlFor={id} className="block uppercase tracking-wide text-black font-semibold mb-1 text-[12px]">
                {label}
            </label>
            <div className="space-y-2">
                {/* List of current items */}
                {items.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-1 bg-gray-100 border border-gray-300 text-[12px]">
                        <span>{item}</span>
                        <button
                            type="button"
                            onClick={() => handleRemoveItem(index)}
                            className="text-red-600 hover:text-red-800 p-0.5"
                            aria-label={`Remove ${item}`}>
                            <Remove size={12} />
                        </button>
                    </div>
                ))}
                
                {/* Add New Item Input */}
                <div className="flex items-center gap-1">
                    <input
                        id={id}
                        type="text"
                        value={newItem}
                        onChange={(e) => setNewItem(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="flex-1 retro-input text-[12px]"
                        placeholder={placeholder}
                    />
                    <button
                        type="button"
                        onClick={handleAddItem}
                        className="retro-btn text-[12px] whitespace-nowrap">
                        Add
                    </button>
                </div>
            </div>
        </div>
    );
};


const SectionCard = ({ title, editing, editable = true, onEditClick, onSave, onCancel, children, onAddClick }) => {
    return (
        <div className="bg-white border shadow-legacy space-y-2">
            <div className="flex items-center justify-between px-2 py-1 background-color border-b">
                <h3 className="text-[11px] font-semibold text-black uppercase tracking-wide">
                    {title}
                </h3>

                {editable && <div className="flex items-center gap-2">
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
                {onAddClick && <button className="retro-btn text-[12px]" onClick={onAddClick}>
                    + Add Communication Note
                </button>}
            </div>

            <div className="p-2 max-h-[25vh] overflow-y-auto">{children}</div>
        </div>
    );
};


// --- Constants for Select Boxes ---

const primaryPhysicianOptions = [
    { value: 'Dr. Angela Perez · Yakima Valley Clinic', label: 'Dr. Angela Perez · Yakima Valley Clinic' },
    { value: 'Dr. John Smith · City General', label: 'Dr. John Smith · City General' },
    { value: 'Dr. Jane Doe · Community Health', label: 'Dr. Jane Doe · Community Health' },
];

const fallRiskOptions = [
    { value: 'Low', label: 'Low' },
    { value: 'Medium', label: 'Medium' },
    { value: 'High', label: 'High' },
];

const codeStatusOptions = [
    { value: 'Full Code (POLST on file)', label: 'Full Code (POLST on file)' },
    { value: 'DNR/DNI', label: 'DNR/DNI' },
    { value: 'Limited Interventions', label: 'Limited Interventions' },
];

const preferredHospitalOptions = [
    { value: 'Yakima Valley Hospital', label: 'Yakima Valley Hospital' },
    { value: 'St. Jude Medical Center', label: 'St. Jude Medical Center' },
    { value: 'County General', label: 'County General' },
];

const preferredPharmacyOptions = [
    { value: 'Walgreens – 3rd Ave, Yakima', label: 'Walgreens – 3rd Ave, Yakima' },
    { value: 'CVS Pharmacy – Main St', label: 'CVS Pharmacy – Main St' },
    { value: 'Local Independent Pharmacy', label: 'Local Independent Pharmacy' },
];


// --- Main Component ---

export default function PatientView() {

    // Clinical Snapshot State - UPDATED to use arrays for multi-select fields
    const [clinical, setClinical] = useState({
        primaryDiagnosis: 'CHF, Hypertension',
        secondaryConditions: ['Osteoarthritis', 'Mild Cognitive Impairment'], // CHANGED to Array
        primaryPhysician: 'Dr. Angela Perez · Yakima Valley Clinic', // CHANGED to use select box
        allergiesSummary: ['Penicillin', 'Latex'], // CHANGED to Array
        fallRisk: 'High', // CHANGED to use select box
        skilledNeeds: ['ADLs', 'Medication Mgmt'], // CHANGED to Array
        reevalDue: '2026-02-15', // CHANGED to date format for input type="date"
        emergencyPlan: 'Notify 911 & Mary · See care plan pg. 2'
    });
    const [clinicalEditing, setClinicalEditing] = useState(false);
    const [clinicalBackup, setClinicalBackup] = useState(null);


    // Code Status State - UPDATED to use select box fields
    const [codeStatus, setCodeStatus] = useState({
        codeStatus: 'Full Code (POLST on file)', // CHANGED to use select box
        preferredHospital: 'Yakima Valley Hospital', // CHANGED to use select box
        preferredPharmacy: 'Walgreens – 3rd Ave, Yakima', // CHANGED to use select box
        dmeVendor: 'HomeCare DME, Yakima',
        homeSafety: 'Small dog (friendly); no weapons reported; no smoking / no home O₂.',
        accessGateCode: 'N/A · Single-family home'
    });
    const [codeStatusEditing, setCodeStatusEditing] = useState(false);
    const [codeStatusBackup, setCodeStatusBackup] = useState(null);


    // Functional Snapshot State (no changes requested)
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
                            onEditClick={() => startEditing('clinical')}
                            onCancel={() => cancelEditing('clinical')}
                            onSave={() => saveEditing('clinical')}>
                            {clinicalEditing ? (
                                <div className="grid gap-3 md:grid-cols-2">
                                    <DataFieldInput 
                                        label="Primary Diagnosis" 
                                        id="primaryDiagnosis" 
                                        value={clinical.primaryDiagnosis} 
                                        onChange={(v) => updateClinical('primaryDiagnosis', v)} 
                                    />

                                    {/* Select Box for Primary Physician */}
                                    <DataFieldInput 
                                        label="Primary Physician" 
                                        id="primaryPhysician" 
                                        type="select" 
                                        value={clinical.primaryPhysician} 
                                        onChange={(v) => updateClinical('primaryPhysician', v)} 
                                        options={primaryPhysicianOptions}
                                    />


                                    {/* Multi-Item Editor for Secondary Conditions */}
                                    <MultiItemEditor 
                                        label="Secondary Conditions" 
                                        id="secondaryConditions" 
                                        items={clinical.secondaryConditions} 
                                        onChange={(v) => updateClinical('secondaryConditions', v)} 
                                        placeholder="Add condition..."
                                    />
                                    
                                    {/* Multi-Item Editor for Allergies */}
                                    <MultiItemEditor 
                                        label="Allergies" 
                                        id="allergiesSummary" 
                                        items={clinical.allergiesSummary} 
                                        onChange={(v) => updateClinical('allergiesSummary', v)} 
                                        placeholder="Add allergy..."
                                    />
                                    
                                    {/* Select Box for Fall Risk */}
                                    <DataFieldInput 
                                        label="Fall Risk" 
                                        id="fallRisk" 
                                        type="select" 
                                        value={clinical.fallRisk} 
                                        onChange={(v) => updateClinical('fallRisk', v)} 
                                        options={fallRiskOptions}
                                    />
                                    
                                    {/* Multi-Item Editor for Skilled Needs */}
                                    <MultiItemEditor 
                                        label="Skilled Needs" 
                                        id="skilledNeeds" 
                                        items={clinical.skilledNeeds} 
                                        onChange={(v) => updateClinical('skilledNeeds', v)} 
                                        placeholder="Add need..."
                                    />
                                    
                                    {/* Date Input for Re-eval Due */}
                                    <DataFieldInput 
                                        label="Re-eval Due" 
                                        id="reevalDue" 
                                        type="date" 
                                        value={clinical.reevalDue} 
                                        onChange={(v) => updateClinical('reevalDue', v)}
                                    />
                                    <DataFieldInput label="Emergency Plan" id="emergencyPlan" value={clinical.emergencyPlan} onChange={(v) => updateClinical('emergencyPlan', v)} />
                                </div>
                            ) : (
                                <>
                                    {/* TOP GRID — Display current values */}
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
                                            {/* Display array items separated by comma */}
                                            <div className="mt-0.5">{clinical.secondaryConditions.join(', ')}</div>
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
                                            {/* Display array items separated by comma */}
                                            <div className="mt-0.5 font-semibold text-[#971818e6]">
                                                {clinical.allergiesSummary.join(', ')}
                                            </div>
                                        </div>
                                    </div>

                                    {/* DIVIDER */}
                                    <div className="border-t border-gray-500 mt-3 mb-2"></div>

                                    {/* BOTTOM CARDS */}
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
                                                {/* Display array items separated by comma */}
                                                {clinical.skilledNeeds.join(' · ')}
                                            </div>
                                            <div className="mt-0.5 text-black">
                                                {/* Re-eval due: format date for display */}
                                                Re-eval due: {new Date(clinical.reevalDue).toLocaleDateString('en-US', {month: '2-digit', day: '2-digit', year: 'numeric'})}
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
                            onEditClick={() => startEditing('codeStatus')}
                            onCancel={() => cancelEditing('codeStatus')}
                            onSave={() => saveEditing('codeStatus')}>
                            {codeStatusEditing ? (
                                <div className="grid gap-3 md:grid-cols-2">
                                    {/* Select Box for Code Status */}
                                    <DataFieldInput 
                                        label="Code Status" 
                                        id="codeStatus" 
                                        type="select" 
                                        value={codeStatus.codeStatus} 
                                        onChange={(v) => updateCodeStatus('codeStatus', v)} 
                                        options={codeStatusOptions}
                                    />
                                    {/* Select Box for Preferred Hospital */}
                                    <DataFieldInput 
                                        label="Preferred Hospital" 
                                        id="preferredHospital" 
                                        type="select" 
                                        value={codeStatus.preferredHospital} 
                                        onChange={(v) => updateCodeStatus('preferredHospital', v)} 
                                        options={preferredHospitalOptions}
                                    />
                                    {/* Select Box for Preferred Pharmacy */}
                                    <DataFieldInput 
                                        label="Preferred Pharmacy" 
                                        id="preferredPharmacy" 
                                        type="select" 
                                        value={codeStatus.preferredPharmacy} 
                                        onChange={(v) => updateCodeStatus('preferredPharmacy', v)} 
                                        options={preferredPharmacyOptions}
                                    />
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
                            onSubmit={handleAddPreference} />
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