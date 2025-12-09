import React, { useState } from "react";

const DataField = ({ label, value }) => (
    <div>
        <div className="uppercase tracking-wide text-black font-semibold mb-0.5">
            {label}
        </div>
        <div className="text-legacy-text">
            {value || "N/A"}
        </div>
    </div>
);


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

const SectionCard = ({ title, editing, onEditClick, onSave, onCancel, children }) => {
    return (
        <div className="bg-white border  shadow-legacy  space-y-2">
            <div className="flex items-center justify-between px-2 py-1 background-color border-b">
                <h3 className="text-[11px] font-semibold text-black uppercase tracking-wide">
                    {title}
                </h3>

                <div className="flex items-center gap-2">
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
                    <button
                        onClick={onEditClick}
                        className="retro-btn text-[12px]"
                        type="button">
                        Edit
                    </button>
                )}
                </div>
            </div>

            <div className="p-2">{children}</div>
        </div>
    );
};

export default function PatientView() {
    const [demo, setDemo] = useState({
        preferredName: 'Dorothy “Dot” Johnson',
        maritalStatus: 'Widowed',
        primaryLanguage: 'English',
        livingSituation: 'Lives alone in single-story home',
        primaryPhone: '(509) 555-0143',
        email: 'Not on file',
        serviceAddressLine1: '214 N Maple St',
        serviceAddressLine2: 'Yakima, WA 98908'
    });
    const [demoEditing, setDemoEditing] = useState(false);
    const [demoBackup, setDemoBackup] = useState(null);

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

    const [contacts, setContacts] = useState({
        primaryName: 'Mary Johnson',
        primaryRole: 'Daughter · Financial & Medical',
        primaryPhoneEmail: '(509) 555-0283 · mary.johnson@example.com',
        backupName: 'Thomas Johnson',
        backupRole: 'Son · Financial only',
        backupPhone: '(509) 555-0321',
        note: 'Responsible parties are used for billing communications, care updates, and family portal access.'
    });
    const [contactsEditing, setContactsEditing] = useState(false);
    const [contactsBackup, setContactsBackup] = useState(null);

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

    const [intake, setIntake] = useState({
        startOfCare: '10/30/2025',
        referralSource: 'Yakima Valley Hospital · Discharge Planner',
        referralReason: 'Recurrent CHF exacerbations; needs support with ADLs and medication management at home.',
        admittingNurse: 'RN: Sarah Mitchell',
        intakeCoordinator: 'Kelly Brown',
        leadSource: 'Hospital Referral'
    });
    const [intakeEditing, setIntakeEditing] = useState(false);
    const [intakeBackup, setIntakeBackup] = useState(null);

    const [functional, setFunctional] = useState({
        mobilityBaseline: 'Ambulates with front-wheeled walker indoors; supervision outdoors.',
        cognition: 'Mild Cognitive Impairment; oriented x3 with occasional short-term memory issues.',
        behaviorRisk: 'Occasional forgetfulness; no known wandering or exit-seeking behaviors.',
        culturalReligious: 'Christian faith; prefers soft gospel music; values privacy and consistent routines.',
        communicationPreferences: 'Wears hearing aids – speak clearly at a moderate pace.\nPrefers large-print materials.\nNo interpreter required.'
    });
    const [functionalEditing, setFunctionalEditing] = useState(false);
    const [functionalBackup, setFunctionalBackup] = useState(null);

    const [careTeam, setCareTeam] = useState({
        primaryCaregivers: 'Garcia, Ana — Primary weekday caregiver (AM visits)\nLee, Marcus — Evening / companion visits',
        rnCaseManager: 'RN: Sarah Mitchell',
        scheduler: 'Jane Smith (Scheduler / Admin)',
        caseManager: 'RN: Sarah Mitchell'
    });
    const [careTeamEditing, setCareTeamEditing] = useState(false);
    const [careTeamBackup, setCareTeamBackup] = useState(null);


    const [allergies, setAllergies] = useState({
        allergiesDetailed: 'Penicillin — Severe; anaphylaxis. Avoid all penicillin-class antibiotics. (Active)\nLatex — Moderate; rash / itching at contact site. (Active)',
        problemList: 'Congestive Heart Failure (CHF) – Active – Stable on current regimen; monitor weight & edema.\nHypertension – Active – Controlled with meds; monitor BP each visit.\nOsteoarthritis – Active – Chronic knee/hip pain impacting mobility.\nMild Cognitive Impairment – Active – Requires reminders and safety cues.'
    });
    const [allergiesEditing, setAllergiesEditing] = useState(false);
    const [allergiesBackup, setAllergiesBackup] = useState(null);

    const startEditing = (section) => {
        switch (section) {
        case 'demo':
            setDemoBackup({ ...demo });
            setDemoEditing(true);
            break;
        case 'clinical':
            setClinicalBackup({ ...clinical });
            setClinicalEditing(true);
            break;
        case 'contacts':
            setContactsBackup({ ...contacts });
            setContactsEditing(true);
            break;
        case 'codeStatus':
            setCodeStatusBackup({ ...codeStatus });
            setCodeStatusEditing(true);
            break;
        case 'intake':
            setIntakeBackup({ ...intake });
            setIntakeEditing(true);
            break;
        case 'functional':
            setFunctionalBackup({ ...functional });
            setFunctionalEditing(true);
            break;
        case 'careTeam':
            setCareTeamBackup({ ...careTeam });
            setCareTeamEditing(true);
            break;
        case 'allergies':
            setAllergiesBackup({ ...allergies });
            setAllergiesEditing(true);
            break;
        default:
            break;
        }
    };


    const cancelEditing = (section) => {
        switch (section) {
        case 'demo':
            if (demoBackup) setDemo(demoBackup);
            setDemoBackup(null);
            setDemoEditing(false);
            break;
        case 'clinical':
            if (clinicalBackup) setClinical(clinicalBackup);
            setClinicalBackup(null);
            setClinicalEditing(false);
            break;
        case 'contacts':
            if (contactsBackup) setContacts(contactsBackup);
            setContactsBackup(null);
            setContactsEditing(false);
            break;
        case 'codeStatus':
            if (codeStatusBackup) setCodeStatus(codeStatusBackup);
            setCodeStatusBackup(null);
            setCodeStatusEditing(false);
            break;
        case 'intake':
            if (intakeBackup) setIntake(intakeBackup);
            setIntakeBackup(null);
            setIntakeEditing(false);
            break;
        case 'functional':
            if (functionalBackup) setFunctional(functionalBackup);
            setFunctionalBackup(null);
            setFunctionalEditing(false);
            break;
        case 'careTeam':
            if (careTeamBackup) setCareTeam(careTeamBackup);
            setCareTeamBackup(null);
            setCareTeamEditing(false);
            break;
        case 'allergies':
            if (allergiesBackup) setAllergies(allergiesBackup);
            setAllergiesBackup(null);
            setAllergiesEditing(false);
            break;
        default:
            break;
        }
    };


    const saveEditing = (section) => {
        switch (section) {
        case 'demo':
            setDemoBackup(null);
            setDemoEditing(false);
            break;
        case 'clinical':
            setClinicalBackup(null);
            setClinicalEditing(false);
            break;
        case 'contacts':
            setContactsBackup(null);
            setContactsEditing(false);
            break;
        case 'codeStatus':
            setCodeStatusBackup(null);
            setCodeStatusEditing(false);
            break;
        case 'intake':
            setIntakeBackup(null);
            setIntakeEditing(false);
            break;
        case 'functional':
            setFunctionalBackup(null);
            setFunctionalEditing(false);
            break;
        case 'careTeam':
            setCareTeamBackup(null);
            setCareTeamEditing(false);
            break;
        case 'allergies':
            setAllergiesBackup(null);
            setAllergiesEditing(false);
            break;
        default:
            break;
        }
    };

    const updateDemo = (key, val) => setDemo(prev => ({ ...prev, [key]: val }));
    const updateClinical = (key, val) => setClinical(prev => ({ ...prev, [key]: val }));
    const updateContacts = (key, val) => setContacts(prev => ({ ...prev, [key]: val }));
    const updateCodeStatus = (key, val) => setCodeStatus(prev => ({ ...prev, [key]: val }));
    const updateIntake = (key, val) => setIntake(prev => ({ ...prev, [key]: val }));
    const updateFunctional = (key, val) => setFunctional(prev => ({ ...prev, [key]: val }));
    const updateCareTeam = (key, val) => setCareTeam(prev => ({ ...prev, [key]: val }));
    const updateAllergies = (key, val) => setAllergies(prev => ({ ...prev, [key]: val }));

    return (
        <div className="w-full flex items-center justify-center">
            <main className="flex-1 overflow-y-auto text-[11px] space-y-2">

                <section className="client-tab space-y-4">
                <div className="grid gap-4 grid-cols-3">

                    {/* Demographics*/}
                    <SectionCard
                        title="Demographics & Primary Details"
                        editing={demoEditing}
                        onEditClick={() => startEditing('demo')}
                        onCancel={() => cancelEditing('demo')}
                        onSave={() => saveEditing('demo')}>
                        <div className="grid gap-3 md:grid-cols-2">
                        {demoEditing ? (
                            <>
                            <DataFieldInput label="Preferred Name" id="preferredName" value={demo.preferredName} onChange={(v) => updateDemo('preferredName', v)} />
                                <DataFieldInput label="Marital Status" id="maritalStatus" value={demo.maritalStatus} onChange={(v) => updateDemo('maritalStatus', v)} />
                                <DataFieldInput label="Primary Language" id="primaryLanguage" value={demo.primaryLanguage} onChange={(v) => updateDemo('primaryLanguage', v)} />
                                <DataFieldInput label="Living Situation" id="livingSituation" value={demo.livingSituation} onChange={(v) => updateDemo('livingSituation', v)} />
                                <DataFieldInput label="Primary Phone" id="primaryPhone" value={demo.primaryPhone} onChange={(v) => updateDemo('primaryPhone', v)} />
                                <DataFieldInput label="Email (optional)" id="email" value={demo.email} onChange={(v) => updateDemo('email', v)} />
                                <DataFieldInput label="Service Address Line 1" id="serviceAddressLine1" value={demo.serviceAddressLine1} onChange={(v) => updateDemo('serviceAddressLine1', v)} />
                                <DataFieldInput label="Service Address Line 2" id="serviceAddressLine2" value={demo.serviceAddressLine2} onChange={(v) => updateDemo('serviceAddressLine2', v)} />
                            </>
                        ) : (
                            <>
                            <div>
                                <div className="text-[12px] text-black uppercase font-semibold">Preferred Name</div>
                                <div className="mt-0.5 text-black">{demo.preferredName}</div>
                            </div>
                            <div>
                                <div className="text-[12px] text-black uppercase font-semibold">Marital Status</div>
                                <div className="mt-0.5">{demo.maritalStatus}</div>
                            </div>
                            <div>
                                <div className="text-[12px] text-black uppercase font-semibold">Primary Language</div>
                                <div className="mt-0.5">{demo.primaryLanguage}</div>
                            </div>
                            <div>
                                <div className="text-[12px] text-black uppercase font-semibold">Living Situation</div>
                                <div className="mt-0.5">{demo.livingSituation}</div>
                            </div>
                            <div>
                                <div className="text-[12px] text-black uppercase font-semibold">Primary Phone</div>
                                <div className="mt-0.5">{demo.primaryPhone}</div>
                            </div>
                            <div>
                                <div className="text-[12px] text-black uppercase font-semibold">Email (optional)</div>
                                <div className="mt-0.5 text-black">{demo.email}</div>
                            </div>
                            <div className="md:col-span-2">
                                <div className="text-[12px] text-black uppercase font-semibold">Service Address</div>
                                <div className="mt-0.5">
                                {demo.serviceAddressLine1}<br />
                                {demo.serviceAddressLine2}
                                </div>
                            </div>
                            </>
                        )}
                        </div>
                    </SectionCard>

                    {/* Responsible Parties  */}
                    <SectionCard
                        title="Responsible Parties & Contacts"
                        editing={contactsEditing}
                        onEditClick={() => startEditing('contacts')}
                        onCancel={() => cancelEditing('contacts')}
                        onSave={() => saveEditing('contacts')}>
                        {contactsEditing ? (
                        <div className="grid gap-3 md:grid-cols-2">
                            <div className="border  p-2 space-y-1">
                                <DataFieldInput label="Primary Contact Name" id="primaryName" value={contacts.primaryName} onChange={(v) => updateContacts('primaryName', v)} />
                                <DataFieldInput label="Primary Role / Relationship" id="primaryRole" value={contacts.primaryRole} onChange={(v) => updateContacts('primaryRole', v)} />
                                <DataFieldInput label="Primary Phone / Email" id="primaryPhoneEmail" value={contacts.primaryPhoneEmail} onChange={(v) => updateContacts('primaryPhoneEmail', v)} />
                            </div>

                            <div className="border   p-2 space-y-1">
                                <DataFieldInput label="Backup Contact Name" id="backupName" value={contacts.backupName} onChange={(v) => updateContacts('backupName', v)} />
                                <DataFieldInput label="Backup Role" id="backupRole" value={contacts.backupRole} onChange={(v) => updateContacts('backupRole', v)} />
                                <DataFieldInput label="Backup Phone" id="backupPhone" value={contacts.backupPhone} onChange={(v) => updateContacts('backupPhone', v)} />
                            </div>

                            <div className="md:col-span-2">
                                <DataFieldInput label="Notes" id="contactsNote" type="textarea" value={contacts.note} onChange={(v) => updateContacts('note', v)} rows={3} />
                            </div>
                        </div>
                        ) : (
                        <>
                            <div className="grid gap-3 md:grid-cols-2">
                                <div className="border   p-2 space-y-1">
                                    <div className="flex items-center justify-between">
                                    <div className="font-semibold text-black">{contacts.primaryName}</div>
                                        <span className="text-[10px] px-1.5 py-0.5 rounded-full border  background-color bg-white text-black">Primary POA</span>
                                    </div>
                                    <div className="text-black">{contacts.primaryRole}</div>
                                    <div className="text-[12px] text-black">{contacts.primaryPhoneEmail}</div>
                                </div>

                                <div className="border   p-2 space-y-1">
                                    <div className="flex items-center justify-between">
                                    <div className="font-semibold text-black ">{contacts.backupName}</div>
                                        <span className="text-[10px] px-1.5 py-0.5 rounded-full border background-color text-nowrap bg-white text-black">B. Contact</span>
                                    </div>
                                    <div className="text-black">{contacts.backupRole}</div>
                                    <div className="text-[12px] text-black">{contacts.backupPhone}</div>
                                </div>
                            </div>

                            <div className="text-[12px] text-black">{contacts.note}</div>
                        </>
                        )}
                    </SectionCard>

                    {/* Intake & Referral */}
                    <SectionCard
                        title="Intake & Referral"
                        editing={intakeEditing}
                        onEditClick={() => startEditing('intake')}
                        onCancel={() => cancelEditing('intake')}
                        onSave={() => saveEditing('intake')}>
                        <div className="w-full">
                            {intakeEditing ? (
                                <div className="grid w-full gap-3 md:grid-cols-2">
                                    <DataFieldInput label="Lead Source" id="leadSource" value={intake.leadSource} onChange={(v) => updateIntake('leadSource', v)} />
                                    <DataFieldInput label="Start of Care" id="startOfCare" value={intake.startOfCare} onChange={(v) => updateIntake('startOfCare', v)} />
                                    <DataFieldInput label="Referral Source" id="referralSource" value={intake.referralSource} onChange={(v) => updateIntake('referralSource', v)} />
                                    <DataFieldInput label="Referral Reason" id="referralReason" type="textarea" value={intake.referralReason} onChange={(v) => updateIntake('referralReason', v)} rows={3} />
                                    <DataFieldInput label="Admitting Nurse" id="admittingNurse" value={intake.admittingNurse} onChange={(v) => updateIntake('admittingNurse', v)} />
                                    <DataFieldInput label="Intake Coordinator" id="intakeCoordinator" value={intake.intakeCoordinator} onChange={(v) => updateIntake('intakeCoordinator', v)} />
                                </div>
                            ) : (
                                <div className="w-full">
                                    <div className="grid w-full gap-4 md:grid-cols-2">
                                        <div>
                                            <div className="text-[12px] text-black uppercase font-semibold">Lead Source</div>
                                            <div className="mt-1 text-black">{intake.leadSource}</div>
                                        </div>
                                        <div>
                                            <div className="text-[12px] text-black uppercase font-semibold">Start of Care</div>
                                            <div className="mt-1">{intake.startOfCare}</div>
                                        </div>
                                        <div>
                                            <div className="text-[12px] text-black uppercase font-semibold">Referral Source</div>
                                            <div className="mt-1">{intake.referralSource}</div>
                                        </div>
                                        <div className="md:col-span-2">
                                            <div className="text-[12px] text-black uppercase font-semibold">Referral Reason</div>
                                            <div className="mt-1">{intake.referralReason}</div>
                                        </div>
                                    </div>

                                    <div className="border-t border-legacy-border pt-3 grid w-full gap-4 md:grid-cols-2 mt-3">
                                        <div>
                                            <div className="text-[12px] text-black uppercase font-semibold">Admitting Nurse</div>
                                            <div className="mt-1">{intake.admittingNurse}</div>
                                        </div>
                                        <div>
                                            <div className="text-[12px] text-black uppercase font-semibold">Intake Coordinator</div>
                                            <div className="mt-1">{intake.intakeCoordinator}</div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </SectionCard>


                    {/* Clinical Snapshot */}
                    <SectionCard
                        title="Clinical Snapshot"
                        editing={clinicalEditing}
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
                            <div className="grid gap-3 md:grid-cols-2">
                            <div>
                                <div className="text-[12px] text-black uppercase font-semibold">Primary Diagnosis</div>
                                <div className="mt-0.5">{clinical.primaryDiagnosis}</div>
                            </div>
                            <div>
                                <div className="text-[12px] text-black uppercase font-semibold">Secondary Conditions</div>
                                <div className="mt-0.5">{clinical.secondaryConditions}</div>
                            </div>
                            <div>
                                <div className="text-[12px] text-black uppercase font-semibold">Primary Physician</div>
                                <div className="mt-0.5">{clinical.primaryPhysician}</div>
                            </div>
                            <div>
                                <div className="text-[12px] text-black uppercase font-semibold">Allergies (summary)</div>
                                <div className="mt-0.5 text-legacy-danger font-semibold">{clinical.allergiesSummary}</div>
                            </div>
                            </div>

                            <div className="border-t  pt-2 grid gap-2 md:grid-cols-3 text-[12px]">
                            <div className="border   px-2.5 py-2">
                                <div className="text-black uppercase font-semibold">Fall Risk</div>
                                <div className="mt-0.5 text-legacy-warning font-semibold">{clinical.fallRisk}</div>
                                <div className="mt-0.5 text-black">2 falls in last 90 days</div>
                            </div>
                            <div className="border   px-2.5 py-2">
                                <div className="text-black uppercase font-semibold">Skilled Needs</div>
                                <div className="mt-0.5 text-black font-semibold">{clinical.skilledNeeds}</div>
                                <div className="mt-0.5 text-black">Re-eval due: {clinical.reevalDue}</div>
                            </div>
                            <div className="border   px-2.5 py-2">
                                <div className="text-black uppercase font-semibold">Emergency Plan</div>
                                <div className="mt-0.5 text-black font-semibold">{clinical.emergencyPlan.split('·')[0]}</div>
                                <div className="mt-0.5 text-black">{clinical.emergencyPlan.split('·').slice(1).join('·')}</div>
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
                            <DataFieldInput label="Code Status" id="codeStatus" value={codeStatus.codeStatus} onChange={(v) => updateCodeStatus('codeStatus', v)} />
                            <DataFieldInput label="Preferred Hospital" id="preferredHospital" value={codeStatus.preferredHospital} onChange={(v) => updateCodeStatus('preferredHospital', v)} />
                            <DataFieldInput label="Preferred Pharmacy" id="preferredPharmacy" value={codeStatus.preferredPharmacy} onChange={(v) => updateCodeStatus('preferredPharmacy', v)} />
                            <DataFieldInput label="DME Vendor" id="dmeVendor" value={codeStatus.dmeVendor} onChange={(v) => updateCodeStatus('dmeVendor', v)} />
                            <DataFieldInput label="Home Safety" id="homeSafety" type="textarea" value={codeStatus.homeSafety} onChange={(v) => updateCodeStatus('homeSafety', v)} rows={2} />
                            <DataFieldInput label="Access / Gate Code" id="accessGateCode" value={codeStatus.accessGateCode} onChange={(v) => updateCodeStatus('accessGateCode', v)} />
                        </div>
                        ) : (
                        <>
                            <div className="grid gap-3 md:grid-cols-2">
                            <div>
                                <div className="text-[12px] text-black uppercase font-semibold">Code Status</div>
                                <div className="mt-0.5 font-semibold">{codeStatus.codeStatus}</div>
                            </div>
                            <div>
                                <div className="text-[12px] text-black uppercase font-semibold">Preferred Hospital</div>
                                <div className="mt-0.5">{codeStatus.preferredHospital}</div>
                            </div>
                            <div>
                                <div className="text-[12px] text-black uppercase font-semibold">Preferred Pharmacy</div>
                                <div className="mt-0.5">{codeStatus.preferredPharmacy}</div>
                            </div>
                            </div>

                            <div className="grid gap-3 md:grid-cols-2">
                            <div>
                                <div className="text-[12px] text-black uppercase font-semibold">DME Vendor</div>
                                <div className="mt-0.5">{codeStatus.dmeVendor}</div>
                            </div>
                            <div>
                                <div className="text-[12px] text-black uppercase font-semibold">Home Safety</div>
                                <div className="mt-0.5 text-black">{codeStatus.homeSafety}</div>
                            </div>
                            <div>
                                <div className="text-[12px] text-black uppercase font-semibold">Access / Gate Code</div>
                                <div className="mt-0.5">{codeStatus.accessGateCode}</div>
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
                        onSave={() => saveEditing('functional')}
                    >
                        {functionalEditing ? (
                        <div className="grid gap-3 md:grid-cols-2">
                            <DataFieldInput label="Mobility Baseline" id="mobilityBaseline" value={functional.mobilityBaseline} onChange={(v) => updateFunctional('mobilityBaseline', v)} />
                            <DataFieldInput label="Cognition" id="cognition" value={functional.cognition} onChange={(v) => updateFunctional('cognition', v)} />
                            <DataFieldInput label="Behavior Risk" id="behaviorRisk" value={functional.behaviorRisk} onChange={(v) => updateFunctional('behaviorRisk', v)} />
                            <DataFieldInput label="Cultural / Religious" id="culturalReligious" value={functional.culturalReligious} onChange={(v) => updateFunctional('culturalReligious', v)} />
                            <div className="md:col-span-2">
                            <DataFieldInput label="Communication Preferences" id="communicationPreferences" type="textarea" value={functional.communicationPreferences} onChange={(v) => updateFunctional('communicationPreferences', v)} rows={4} />
                            </div>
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

                            <div>
                            <div className="text-[12px] text-black uppercase font-semibold">Communication Preferences</div>
                            <div className="mt-0.5 text-black whitespace-pre-wrap">{functional.communicationPreferences}</div>
                            </div>
                        </>
                        )}
                    </SectionCard>

                    {/* Allergies & Problem List */}
                    <SectionCard
                        title="Allergies & Problem List"
                        editing={allergiesEditing}
                        onEditClick={() => startEditing('allergies')}
                        onCancel={() => cancelEditing('allergies')}
                        onSave={() => saveEditing('allergies')}>
                        {allergiesEditing ? (
                        <div className="grid gap-3 lg:grid-cols-1">
                            <DataFieldInput label="Allergies (detailed)" id="allergiesDetailed" type="textarea" value={allergies.allergiesDetailed} onChange={(v) => updateAllergies('allergiesDetailed', v)} rows={4} />
                            <DataFieldInput label="Problem List" id="problemList" type="textarea" value={allergies.problemList} onChange={(v) => updateAllergies('problemList', v)} rows={6} />
                        </div>
                        ) : (
                        <div className="grid gap-3 lg:grid-cols-1">
                            <div>
                                <div className="text-[12px] text-black uppercase font-semibold mb-1">Allergies (detailed)</div>
                                    <ul className="space-y-1 text-black">
                                        {allergies.allergiesDetailed.split('\n').map((line, idx) => <li key={idx} className={idx === 0 ? "text-legacy-danger font-semibold" : ""}><span dangerouslySetInnerHTML={{ __html: line }} /></li>)}
                                    </ul>
                                </div>
                            <div>
                            <div className="text-[12px] text-black uppercase font-semibold mb-1">Problem List</div>
                                <ul className="space-y-1 text-black">
                                    {allergies.problemList.split('\n').map((line, idx) => <li key={idx}><span dangerouslySetInnerHTML={{ __html: line }} /></li>)}
                                </ul>
                            </div>
                        </div>
                        )}
                    </SectionCard>


                    <div className="bg-white border   shadow-legacy  space-y-3">
                        <h3 className="text-[11px] font-semibold border-b text-white uppercase tracking-wide p-2 back-color">
                            At a Glance (Last 30 days)
                        </h3>
                        <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-1 p-2 text-[11px]">
                            <div className="border   px-3 py-2">
                                <div className="text-[12px] text-black uppercase font-semibold">Completed Visits</div>
                                <div className="mt-1 text-[14px] font-semibold text-black">18</div>
                                <div className="text-[12px] text-black">0 missed · 1 late</div>
                            </div>
                            <div className="border   px-3 py-2">
                                <div className="text-[12px] text-black uppercase font-semibold">Hours of Care</div>
                                <div className="mt-1 text-[14px] font-semibold text-black">72.5</div>
                                <div className="text-[12px] text-black">Avg 18.1 hrs / week</div>
                            </div>
                            <div className="border   px-3 py-2">
                                <div className="text-[12px] text-black uppercase font-semibold">Open Tasks</div>
                                <div className="mt-1 text-[14px] font-semibold text-black">3</div>
                                <div className="text-[12px] text-black">1 med refill · 2 ADL follow-ups</div>
                            </div>
                        </div>
                    </div>

                    {/* Care Team (editable) */}
                    <SectionCard
                        title="Care Team"
                        editing={careTeamEditing}
                        onEditClick={() => startEditing('careTeam')}
                        onCancel={() => cancelEditing('careTeam')}
                        onSave={() => saveEditing('careTeam')}>
                        {careTeamEditing ? (
                        <div className="space-y-2 text-[11px]">
                            <DataFieldInput label="Primary Caregivers (one per line)" id="primaryCaregivers" type="textarea" value={careTeam.primaryCaregivers} onChange={(v) => updateCareTeam('primaryCaregivers', v)} rows={3} />
                            <div className="grid gap-2 md:grid-cols-2">
                            <DataFieldInput label="RN / Case Manager" id="rnCaseManager" value={careTeam.rnCaseManager} onChange={(v) => updateCareTeam('rnCaseManager', v)} />
                            <DataFieldInput label="Scheduler" id="scheduler" value={careTeam.scheduler} onChange={(v) => updateCareTeam('scheduler', v)} />
                            <DataFieldInput label="Case Manager" id="caseManager" value={careTeam.caseManager} onChange={(v) => updateCareTeam('caseManager', v)} />
                            </div>
                        </div>
                        ) : (
                        <div className="space-y-2 text-[11px]">
                            <div>
                            <div className="text-[12px] text-black uppercase font-semibold">Primary Caregivers</div>
                            <ul className="mt-0.5 space-y-0.5 text-black">
                                {careTeam.primaryCaregivers.split('\n').map((line, idx) => <li key={idx}>{line}</li>)}
                            </ul>
                            </div>

                            <div className="grid gap-2 md:grid-cols-2">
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
                        </div>
                        )}
                    </SectionCard>

                </div>
                    <div className="bg-white border   shadow-legacy space-y-2">
                        <div className="flex items-center px-2 py-1 border-b back-color justify-between">
                            <h3 className="text-[11px] font-semibold text-white  uppercase tracking-wide">Chart Activity</h3>
                            <span className="text-[12px] text-white ">Last updated by Jane Smith on 12/02/2025 · 14:32</span>
                        </div>
                        <ul className="space-y-1 text-[12px] text-black p-2">
                            <li>• 12/02/2025 – Payer updated to Medicare Plan G (Jane Smith)</li>
                            <li>• 11/15/2025 – Care plan version CP-2025-02 published (Sarah Mitchell)</li>
                            <li>• 11/05/2025 – Family portal contact added: Mary Johnson (Jane Smith)</li>
                        </ul>
                    </div>
                {/* Recent Visits card - unchanged */}
                <div className="bg-white border   shadow-legacy space-y-3">
                    <div className="flex items-center px-2 py-1 justify-between background-color border-b">
                        <h3 className="text-[11px] font-semibold text-black uppercase tracking-wide">Recent Visits</h3>
                        <button className="retro-btn text-[12px]">View Full Visit History</button>
                    </div>
                    <div className="p-2">
                        <table className="w-full text-[11px] border bg-legacy-surface">
                            <thead className="bg-white border-b border-slate-400  text-black">
                                <tr>
                                <th className="px-2 py-1 text-left font-semibold">Date</th>
                                <th className="px-2 py-1 text-left font-semibold">Time</th>
                                <th className="px-2 py-1 text-left font-semibold">Caregiver</th>
                                <th className="px-2 py-1 text-left font-semibold">Visit Type</th>
                                <th className="px-2 py-1 text-left font-semibold">Status</th>
                                <th className="px-2 py-1 text-left font-semibold">Notes</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 ">
                                <tr>
                                    <td className="px-2 py-1">12/02/2025</td>
                                    <td className="px-2 py-1">09:00 AM – 01:00 PM</td>
                                    <td className="px-2 py-1">Garcia, Ana</td>
                                    <td className="px-2 py-1">Personal Care + Meds</td>
                                    <td className="px-2 py-1">
                                        <span className="bg-green-200 text-green-700 border px-1 py-[1px] border-green-200 rounded-full">Completed</span>
                                    </td>
                                    <td className="px-2 py-1 text-black">Mild shortness of breath with exertion; vitals within baseline.</td>
                                    </tr>
                                    <tr>
                                    <td className="px-2 py-1">11/30/2025</td>
                                    <td className="px-2 py-1">02:00 PM – 06:00 PM</td>
                                    <td className="px-2 py-1">Lee, Marcus</td>
                                    <td className="px-2 py-1">Companion + Safety Check</td>
                                    <td className="px-2 py-1">
                                        <span className="bg-green-200 text-green-700 border px-1 py-[1px] border-green-200 rounded-full">Completed</span>
                                    </td>
                                    <td className="px-2 py-1 text-black">Encouraged walker use. One near fall reported previous week.</td>
                                </tr>
                                <tr>
                                    <td className="px-2 py-1">11/27/2025</td>
                                    <td className="px-2 py-1">09:00 AM – 01:00 PM</td>
                                    <td className="px-2 py-1">Garcia, Ana</td>
                                    <td className="px-2 py-1">Personal Care + Meds</td>
                                    <td className="px-2 py-1">
                                        <span className="bg-green-200 text-yellow-700 border px-1 py-[1px] border-yellow-200 rounded-full">Late clock-in</span>
                                    </td>
                                    <td className="px-2 py-1 text-black">Heavy snow, 18-minute delay. Scheduler notified.</td>
                                    </tr>
                                    <tr>
                                    <td className="px-2 py-1">11/25/2025</td>
                                    <td className="px-2 py-1">09:00 AM – 01:00 PM</td>
                                    <td className="px-2 py-1">Garcia, Ana</td>
                                    <td className="px-2 py-1">Personal Care + Meds</td>
                                    <td className="px-2 py-1">
                                        <span className="bg-green-200 text-green-700 border px-1 py-[1px] border-green-200 rounded-full">Completed</span>
                                    </td>
                                    <td className="px-2 py-1 text-black">Tolerated shower well; no skin issues noted.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="flex justify-end px-2 py-1">
                        <button className="retro-btn">View more visits</button>
                    </div>
                </div>
                </section>

                {/* Non-editable tabs (visits, billing, documents) kept as-is in your second part - omitted for brevity */}
            </main>
        </div>
    );
}
