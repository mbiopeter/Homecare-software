import React, { useState, useEffect } from 'react';
import { RetroModal } from '../RetroModal';


const computeAgeFromDob = (dob) => {
    if (!dob || !/^\d{4}-\d{2}-\d{2}$/.test(dob)) return "";
    const [y, m, d] = dob.split("-").map(Number);
    const birth = new Date(y, m - 1, d);
    if (Number.isNaN(birth.getTime())) return "";
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const mDiff = today.getMonth() - birth.getMonth();
    if (mDiff < 0 || (mDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    return age < 0 ? "" : String(age);
};


const getInitialState = () => ({
    // Identity & Context
    legalFirstName: '', legalMiddleName: '', legalLastName: '', preferredName: '', dob: '', gender: '', clientId: '',
    primaryPayer: '', primaryPlan: '',
    // Intake & Referral
    startOfCare: '', referralSource: '', referralReason: '', referringFacility: '', admittingNurse: '', intakeCoordinator: '', leadSource: '', intakeNotes: '',
    // Demographics & Service Address
    maritalStatus: '', primaryLanguage: '', livingSituation: '', primaryPhone: '', altPhone: '', email: '',
    serviceStreet: '', serviceCity: '', serviceState: '', serviceZip: '', gateCode: '', directions: '',
    // Responsible Parties & Contacts 
    rp1Name: '', rp1Relationship: '', rp1Role: 'Select', rp1Phone: '', rp1Email: '', rp1BillingPrimary: 'No',
    rp2Name: '', rp2Relationship: '', rp2Role: 'Select', rp2Phone: '', rp2Email: '', rp2PortalAccess: 'No',
    // Clinical Snapshot 
    primaryDiagnosis: '', secondaryDiagnoses: '', primaryPhysician: '', primaryClinic: '', physicianPhone: '',
    allergy1Name: '', allergy1Severity: 'Select', allergy1Reaction: '', allergy2Name: '', allergy2Severity: 'Select', allergy2Reaction: '',
    fallRisk: 'Low', fallRiskNotes: '', skilledNeeds: '', emergencyPlan: '',
    // Functional & Psychosocial 
    mobilityBaseline: 'Select', transferAssist: 'Select', mobilityNotes: '', cognition: 'Select', behaviorRisk: 'Select', behaviorNotes: '',
    culturalNotes: '', communicationPrefs: '', socialSupport: '',
    // Code Status & Safety Flags 
    codeStatus: 'Select', codeDocLocation: '', preferredHospital: '', preferredPharmacy: '', dmeVendor: '',
    safetyPets: false, safetyWeapons: false, safetySmokingO2: false, safetyLockedBuilding: false, safetyNotes: '',
    // Care Team 
    assignedRn: '', assignedScheduler: '', primaryCaregiver: '', secondaryCaregiver: '', careTeamNotes: '',
    // Billing & Authorizations 
    primaryPayerName: '', primaryPayerPlan: '', primaryMemberId: '', primaryGroupNumber: '', primaryAuthRequired: 'Unknown', primaryCopay: '',
    primaryAuthNumber: '', primaryAuthStart: '', primaryAuthEnd: '',
    // Private Pay Setup 
    privatePayRate: '', billingFrequency: 'Select', statementDelivery: 'Email', billingResponsible: '',
    // Documents & Consents 
    docServiceAgreementStatus: 'Not started', docServiceAgreementDate: '',
    docHipaaStatus: 'Not started', docHipaaDate: '',
    docPortalFormStatus: 'Not applicable', docPortalFormDate: '',
    docsNotes: '',
});

const NewClientForm = ({openModal, setOpenModal}) => {
    const [formData, setFormData] = useState(getInitialState);
    const [computedAge, setComputedAge] = useState('');

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        
        // Handle checkbox logic
        const newValue = type === 'checkbox' ? checked : value;

        setFormData(prev => ({
            ...prev,
            [name]: newValue,
        }));
    };

    // Effect to update age whenever DOB changes
    useEffect(() => {
        setComputedAge(computeAgeFromDob(formData.dob));
    }, [formData.dob]);

    // Simplified Helpers for Payload Construction 
    const nullable = (v) => {
        if (v == null) return null;
        const s = String(v).trim();
        return s === "" || s === "Select" || s === "Unknown" || s === "Not applicable" ? null : s;
    };
    const nullableDate = (v) => {
        const s = nullable(v);
        if (!s) return null;
        return s; 
    };
    const fdBool = (v) => {
        if (typeof v === 'boolean') return v;
        const s = String(v).toLowerCase();
        return s === "yes" || s === "true";
    };

    const buildClientPayload = () => {
        const createdAt = new Date().toISOString();
        const payload = {
            client: {
                identity: {
                    legalFirstName: formData.legalFirstName,
                    legalMiddleName: nullable(formData.legalMiddleName),
                    legalLastName: formData.legalLastName,
                    preferredName: nullable(formData.preferredName),
                    dob: nullableDate(formData.dob),
                    gender: nullable(formData.gender),
                    clientId: nullable(formData.clientId),
                    primaryPayerLabel: formData.primaryPayer,
                    primaryPlanLabel: nullable(formData.primaryPlan)
                },
                intake: {
                    startOfCare: nullableDate(formData.startOfCare),
                    referralSource: formData.referralSource,
                    referralReason: nullable(formData.referralReason),
                    referringFacility: nullable(formData.referringFacility),
                    admittingNurse: nullable(formData.admittingNurse),
                    intakeCoordinator: nullable(formData.intakeCoordinator),
                    leadSource: nullable(formData.leadSource),
                    notes: nullable(formData.intakeNotes)
                },
                demographics: {
                    maritalStatus: nullable(formData.maritalStatus),
                    primaryLanguage: nullable(formData.primaryLanguage),
                    livingSituation: nullable(formData.livingSituation),
                    phones: {
                        primary: formData.primaryPhone,
                        alternate: nullable(formData.altPhone)
                    },
                    email: nullable(formData.email),
                    serviceAddress: {
                        street: formData.serviceStreet,
                        city: formData.serviceCity,
                        state: nullable(formData.serviceState),
                        zip: nullable(formData.serviceZip),
                        gateCode: nullable(formData.gateCode),
                        directions: nullable(formData.directions)
                    }
                },
                contacts: {
                    responsibleParties: [
                        {
                            name: nullable(formData.rp1Name),
                            relationship: nullable(formData.rp1Relationship),
                            role: nullable(formData.rp1Role),
                            phone: nullable(formData.rp1Phone),
                            email: nullable(formData.rp1Email),
                            primaryForBilling: fdBool(formData.rp1BillingPrimary)
                        },
                        {
                            name: nullable(formData.rp2Name),
                            relationship: nullable(formData.rp2Relationship),
                            role: nullable(formData.rp2Role),
                            phone: nullable(formData.rp2Phone),
                            email: nullable(formData.rp2Email),
                            primaryForBilling: false,
                            portalAccess: fdBool(formData.rp2PortalAccess)
                        }
                    ].filter(rp => rp.name || rp.phone || rp.email) 
                },
                clinical: {
                    primaryDiagnosis: formData.primaryDiagnosis,
                    secondaryDiagnoses: nullable(formData.secondaryDiagnoses),
                    physician: {
                        name: nullable(formData.primaryPhysician),
                        clinic: nullable(formData.primaryClinic),
                        phone: nullable(formData.physicianPhone)
                    },
                    allergies: [
                        {
                            allergen: nullable(formData.allergy1Name),
                            severity: nullable(formData.allergy1Severity),
                            reaction: nullable(formData.allergy1Reaction)
                        },
                        {
                            allergen: nullable(formData.allergy2Name),
                            severity: nullable(formData.allergy2Severity),
                            reaction: nullable(formData.allergy2Reaction)
                        }
                    ].filter(a => a.allergen),
                    risk: {
                        fallRisk: nullable(formData.fallRisk),
                        fallRiskNotes: nullable(formData.fallRiskNotes),
                        skilledNeeds: nullable(formData.skilledNeeds),
                        emergencyPlan: nullable(formData.emergencyPlan)
                    }
                },
                functionalPsychosocial: {
                    mobilityBaseline: nullable(formData.mobilityBaseline),
                    transferAssist: nullable(formData.transferAssist),
                    mobilityNotes: nullable(formData.mobilityNotes),
                    cognition: nullable(formData.cognition),
                    behaviorRisk: nullable(formData.behaviorRisk),
                    behaviorNotes: nullable(formData.behaviorNotes),
                    culturalNotes: nullable(formData.culturalNotes),
                    communicationPrefs: nullable(formData.communicationPrefs),
                    socialSupport: nullable(formData.socialSupport)
                },
                codeSafety: {
                    codeStatus: nullable(formData.codeStatus),
                    codeDocLocation: nullable(formData.codeDocLocation),
                    preferredHospital: nullable(formData.preferredHospital),
                    preferredPharmacy: nullable(formData.preferredPharmacy),
                    dmeVendor: nullable(formData.dmeVendor),
                    safetyFlags: {
                        pets: formData.safetyPets,
                        weapons: formData.safetyWeapons,
                        smokingO2: formData.safetySmokingO2,
                        lockedBuilding: formData.safetyLockedBuilding
                    },
                    safetyNotes: nullable(formData.safetyNotes)
                },
                careTeam: {
                    rn: nullable(formData.assignedRn),
                    scheduler: nullable(formData.assignedScheduler),
                    primaryCaregiver: nullable(formData.primaryCaregiver),
                    secondaryCaregiver: nullable(formData.secondaryCaregiver),
                    notes: nullable(formData.careTeamNotes)
                }
            },
            billing: {
                primaryPayer: {
                    name: nullable(formData.primaryPayerName),
                    plan: nullable(formData.primaryPayerPlan),
                    memberId: nullable(formData.primaryMemberId),
                    groupNumber: nullable(formData.primaryGroupNumber),
                    authRequired: nullable(formData.primaryAuthRequired),
                    copay: nullable(formData.primaryCopay),
                    authNumber: nullable(formData.primaryAuthNumber),
                    authStart: nullableDate(formData.primaryAuthStart),
                    authEnd: nullableDate(formData.primaryAuthEnd)
                },
                privatePay: {
                    rate: nullable(formData.privatePayRate),
                    billingFrequency: nullable(formData.billingFrequency),
                    statementDelivery: nullable(formData.statementDelivery),
                    billingResponsible: nullable(formData.billingResponsible)
                }
            },
            documents: {
                serviceAgreement: {
                    status: formData.docServiceAgreementStatus || "Not started",
                    date: nullableDate(formData.docServiceAgreementDate)
                },
                hipaaAuthorization: {
                    status: formData.docHipaaStatus || "Not started",
                    date: nullableDate(formData.docHipaaDate)
                },
                familyPortalForm: {
                    status: formData.docPortalFormStatus || "Not applicable",
                    date: nullableDate(formData.docPortalFormDate)
                },
                notes: nullable(formData.docsNotes)
            },
            meta: {
                createdBy: "Jane Smith",
                createdAt,
                source: "intake-form"
            }
        };

        return payload;
    };

    const handleSubmit = () => {
        const payload = buildClientPayload();
        console.log("New client payload JSON:", JSON.stringify(payload, null, 4));
        alert("Client created successfully! (See console for payload.)");
    };

    const handleSaveDraft = () => {
        const payload = buildClientPayload();
        console.log("Draft payload JSON:", JSON.stringify(payload, null, 2));
        alert("Form saved as draft. You can continue later.");
    };

    const scrollToSection = (id) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    };

    return (
        <RetroModal
            open={openModal}
            onClose={() => setOpenModal(false)}
            title='New Client'
            type='New'
            onSaveName="Create client & continue"
            onDraft={handleSaveDraft}
            onSave={handleSubmit}>
            <main className="mx-auto">
                <div className="flex gap-2 flex-wrap border-t border-l border-r bg-white p-2 z-10">
                    <button onClick={() => scrollToSection("section-identity")} className="retro-btn text-[10px]">Identity</button>
                    <button onClick={() => scrollToSection("section-intake")} className="retro-btn text-[10px]">Intake</button>
                    <button onClick={() => scrollToSection("section-demographics")} className="retro-btn text-[10px]">Demographics</button>
                    <button onClick={() => scrollToSection("section-contacts")} className="retro-btn text-[10px]">Contacts</button>
                    <button onClick={() => scrollToSection("section-clinical")} className="retro-btn text-[10px]">Clinical</button>
                    <button onClick={() => scrollToSection("section-functional")} className="retro-btn text-[10px]">Functional</button>
                    <button onClick={() => scrollToSection("section-code-safety")} className="retro-btn text-[10px]">Code/Safety</button>
                    <button onClick={() => scrollToSection("section-care-team")} className="retro-btn text-[10px]">Care Team</button>
                    <button onClick={() => scrollToSection("section-billing")} className="retro-btn text-[10px]">Billing</button>
                    <button onClick={() => scrollToSection("section-docs")} className="retro-btn text-[10px]">Documents</button>
                </div>

                <form id="new-client-form" onSubmit={handleSubmit} className="space-y-4 ">

                    {/* ==================================== */}
                    {/* 1. IDENTITY & CONTEXT (Screen 1)     */}
                    {/* ==================================== */}
                    <section id="section-identity" className="bg-white border px-2 py-2 space-y-2">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-[16px] font-semibold text-black uppercase tracking-wide">
                                    Identity & Context
                                </h2>
                                <p className="text-[14px] text-legacy-muted mt-0.5">
                                    Core identity details and primary payer. Required to create the client record.
                                </p>
                            </div>
                            <span className="text-[14px] text-legacy-muted"><span className='text-red-700'>*</span> Indicates required fields</span>
                        </div>
                        <div className='grid md:grid-cols-3 gap-4'>    
                            {/* Legal Names */}
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="legalFirstName">Legal First Name <span className='text-red-700'>*</span></label>
                                <input id="legalFirstName" name="legalFirstName" value={formData.legalFirstName} onChange={handleChange} required className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="legalMiddleName">Middle Name</label>
                                <input id="legalMiddleName" name="legalMiddleName" value={formData.legalMiddleName} onChange={handleChange} className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="legalLastName">Legal Last Name <span className='text-red-700'>*</span></label>
                                <input id="legalLastName" name="legalLastName" value={formData.legalLastName} onChange={handleChange} required className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="preferredName">Preferred Name / Nickname</label>
                                <input id="preferredName" name="preferredName" value={formData.preferredName} onChange={handleChange} className="w-full retro-input text-[14px]" />
                            </div>

                            {/* DOB, Age, Gender, ID */}
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="dob">Date of Birth <span className='text-red-700'>*</span></label>
                                <input id="dob" type="date" name="dob" value={formData.dob} onChange={handleChange} required className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="ageComputed">Age (Auto)</label>
                                <input id="ageComputed" placeholder="Auto-calculated"  type="text" name="ageComputed" value={computedAge} readOnly disabled className="w-full retro-input bg-slate-100" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="gender">Gender</label>
                                <select id="gender" name="gender" value={formData.gender} onChange={handleChange} className="w-full retro-input text-[14px]">
                                    <option value="">Select</option>
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Other</option>
                                    <option>Prefer Not To Say</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="clientId">Client ID (Optional / System)</label>
                                <input id="clientId" name="clientId" value={formData.clientId} onChange={handleChange} placeholder="Auto-generated if empty" className="w-full retro-input text-[14px]" />
                            </div>

                            {/* Payer Info */}
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="primaryPayer">Primary Payer <span className='text-red-700'>*</span></label>
                                <select id="primaryPayer" name="primaryPayer" value={formData.primaryPayer} onChange={handleChange} required className="w-full retro-input text-[14px]">
                                    <option value="">Select</option>
                                    <option>Medicare</option>
                                    <option>Medicaid</option>
                                    <option>Private Insurance</option>
                                    <option>Worker's Comp</option>
                                    <option>Private Pay</option>
                                </select>
                            </div>
                            <div className="md:col-span-3">
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="primaryPlan">Plan / Product</label>
                                <input id="primaryPlan" name="primaryPlan" value={formData.primaryPlan} onChange={handleChange} placeholder="Plan G, HMO, PPO, etc." className="w-full retro-input text-[14px]" />
                            </div>
                        </div>
                    </section>
                    
                    {/* ==================================== */}
                    {/* 2. INTAKE & REFERRAL (Screen 1)      */}
                    {/* ==================================== */}
                    <section id="section-intake" className="bg-white border px-2 py-2 space-y-2">
                        <div>
                            <h2 className="text-[16px] font-semibold text-black uppercase tracking-wide">
                                Intake & Referral
                            </h2>
                            <p className="text-[14px] text-legacy-muted mt-0.5">
                                Capture where this client came from, who referred, and why services are starting.
                            </p>
                        </div>
                        <div className="grid gap-2 md:grid-cols-3">
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="startOfCare">Start of Care Date <span className='text-red-700'>*</span></label>
                                <input id="startOfCare" type="date" name="startOfCare" value={formData.startOfCare} onChange={handleChange} required className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="referralSource">Referral Source <span className='text-red-700'>*</span></label>
                                <select id="referralSource" name="referralSource" value={formData.referralSource} onChange={handleChange} required className="w-full retro-input text-[14px]">
                                    <option value="">Select</option>
                                    <option>Hospital</option>
                                    <option>Physician</option>
                                    <option>Family/Friend</option>
                                    <option>Self-Referral</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="referralReason">Referral Reason</label>
                                <input id="referralReason" name="referralReason" value={formData.referralReason} onChange={handleChange} placeholder="e.g. CHF exacerbation, caregiver burnout" className="w-full retro-input text-[14px]" />
                            </div>
                        </div>

                        <div className="grid gap-2 md:grid-cols-3">
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="referringFacility">Referring Facility / Clinic</label>
                                <input id="referringFacility" name="referringFacility" value={formData.referringFacility} onChange={handleChange} placeholder="Hospital, SNF, Clinic name" className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="admittingNurse">Admitting / Start-of-Care Nurse</label>
                                <input id="admittingNurse" name="admittingNurse" value={formData.admittingNurse} onChange={handleChange} placeholder="RN name" className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="intakeCoordinator">Intake Coordinator</label>
                                <input id="intakeCoordinator" name="intakeCoordinator" value={formData.intakeCoordinator} onChange={handleChange} placeholder="Office intake coordinator" className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="leadSource">Marketing Lead Source</label>
                                <select id="leadSource" name="leadSource" value={formData.leadSource} onChange={handleChange} className="w-full retro-input text-[14px]">
                                    <option value="">Select</option>
                                    <option>Online Ad</option>
                                    <option>Community Event</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="intakeNotes">Intake Notes</label>
                            <textarea id="intakeNotes" name="intakeNotes" rows="3" value={formData.intakeNotes} onChange={handleChange} placeholder="Brief story of how client came to agency, expectations, red flags..." className="w-full retro-input text-[14px]" ></textarea>
                        </div>
                    </section>
                    
                    {/* ==================================== */}
                    {/* 3. DEMOGRAPHICS & ADDRESS (Screen 1) */}
                    {/* ==================================== */}
                    <section id="section-demographics" className="bg-white border px-2 py-2 space-y-2">
                        <div>
                            <h2 className="text-[16px] font-semibold text-black uppercase tracking-wide">
                                Demographics & Service Address
                            </h2>
                            <p className="text-[14px] text-legacy-muted mt-0.5">
                                Basic demographics and where services will be provided.
                            </p>
                        </div>
                        
                        {/* Status, Language, Living */}
                        <div className="grid gap-2 md:grid-cols-3">
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="maritalStatus">Marital Status</label>
                                <select id="maritalStatus" name="maritalStatus" value={formData.maritalStatus} onChange={handleChange} className="w-full retro-input text-[14px]">
                                    <option value="">Select</option>
                                    <option>Single</option>
                                    <option>Married</option>
                                    <option>Widowed</option>
                                    <option>Divorced</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="primaryLanguage">Primary Language</label>
                                <input id="primaryLanguage" name="primaryLanguage" value={formData.primaryLanguage} onChange={handleChange} placeholder="e.g. English, Spanish" className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="livingSituation">Living Situation</label>
                                <input id="livingSituation" name="livingSituation" value={formData.livingSituation} onChange={handleChange} placeholder="Lives alone, with daughter, assisted living, etc." className="w-full retro-input text-[14px]" />
                            </div>

                            {/* Phones, Email */}
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="primaryPhone">Primary Phone *</label>
                                <input id="primaryPhone" name="primaryPhone" value={formData.primaryPhone} onChange={handleChange} required placeholder="(XXX) XXX-XXXX" className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="altPhone">Mobile / Alternate Phone</label>
                                <input id="altPhone" name="altPhone" value={formData.altPhone} onChange={handleChange} placeholder="(optional)" className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="email">Email (Optional)</label>
                                <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="email@example.com" className="w-full retro-input text-[14px]" />
                            </div>

                            {/* Address Lines */}
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="serviceStreet">Service Address - Street *</label>
                                <input id="serviceStreet" name="serviceStreet" value={formData.serviceStreet} onChange={handleChange} required className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="serviceCity">City *</label>
                                <input id="serviceCity" name="serviceCity" value={formData.serviceCity} onChange={handleChange} required className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="serviceState">State</label>
                                <input id="serviceState" name="serviceState" value={formData.serviceState} onChange={handleChange} placeholder="VA, OR, etc." className="w-full retro-input text-[14px]" />
                            </div>

                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="serviceZip">Zip / Postal Code</label>
                                <input id="serviceZip" name="serviceZip" value={formData.serviceZip} onChange={handleChange} className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="gateCode">Gate / Access Code</label>
                                <input id="gateCode" name="gateCode" value={formData.gateCode} onChange={handleChange} placeholder="(if applicable)" className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="directions">Directions / Parking Notes</label>
                                <input id="directions" name="directions" value={formData.directions} onChange={handleChange} placeholder="Landmarks, where to park, buzz instructions..." className="w-full retro-input text-[14px]" />
                            </div>
                        </div>
                    </section>

                    {/* ==================================== */}
                    {/* 4. RESPONSIBLE PARTIES (Screen 2)    */}
                    {/* ==================================== */}
                    <section id="section-contacts" className="bg-white border px-2 py-2 space-y-2">
                        <h2 className="text-[16px] font-semibold text-black uppercase tracking-wide">Responsible Parties & Contacts</h2>
                        <p className="text-[14px] text-legacy-muted mt-0.5">Who communicates with the client for billing, care updates, and emergencies.</p>

                        {/* RP 1 */}
                        <div className="border bg-legacy-surface px-3 py-2 space-y-2">
                            <span className="text-[14px] mb-2 font-bold text-black uppercase tracking-wide">Primary Responsible Party / POA</span>
                            <div className="grid gap-2 md:grid-cols-4">
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="rp1Name">Full Name</label>
                                    <input id="rp1Name" name="rp1Name" value={formData.rp1Name} onChange={handleChange} className="w-full retro-input text-[14px]" />
                                </div>
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="rp1Relationship">Relationship</label>
                                    <input id="rp1Relationship" name="rp1Relationship" value={formData.rp1Relationship} onChange={handleChange} placeholder="Daughter, Son, Spouse..." className="w-full retro-input text-[14px]" />
                                </div>
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="rp1Role">Contact Role</label>
                                    <select id="rp1Role" name="rp1Role" value={formData.rp1Role} onChange={handleChange} className="w-full retro-input text-[14px]">
                                        <option>Select</option>
                                        <option>Emergency Contact</option>
                                        <option>Primary Contact</option>
                                        <option>Power of Attorney</option>
                                    </select>
                                </div>
                                <div className="flex items-center gap-1 mt-3">
                                    <input id="rp1BillingPrimary" type="checkbox" name="rp1BillingPrimary" checked={formData.rp1BillingPrimary} onChange={handleChange} className="focus:ring-legacy-accent h-4 w-4 text-legacy-accent rounded" />
                                    <label className="text-[10px] text-legacy-muted uppercase font-semibold" htmlFor="rp1BillingPrimary">Primary for Billing?</label>
                                </div>
                            </div>
                            <div className="grid gap-2 md:grid-cols-4">
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="rp1Phone">Phone</label>
                                    <input id="rp1Phone" name="rp1Phone" value={formData.rp1Phone} onChange={handleChange} placeholder="(XXX) XXX-XXXX" className="w-full retro-input text-[14px]" />
                                </div>
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="rp1Email">Email</label>
                                    <input id="rp1Email" type="email" name="rp1Email" value={formData.rp1Email} onChange={handleChange} placeholder="email@example.com" className="w-full retro-input text-[14px]" />
                                </div>
                            </div>
                        </div>

                        {/* RP 2 */}
                        <div className="border bg-legacy-surface px-3 py-2 space-y-2">
                            <span className="text-[14px] mb-2 font-bold text-black uppercase tracking-wide">Secondary / Backup Contact</span>
                            <div className="grid gap-2 md:grid-cols-4">
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="rp2Name">Full Name</label>
                                    <input id="rp2Name" name="rp2Name" value={formData.rp2Name} onChange={handleChange} className="w-full retro-input text-[14px]" />
                                </div>
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="rp2Relationship">Relationship</label>
                                    <input id="rp2Relationship" name="rp2Relationship" value={formData.rp2Relationship} onChange={handleChange} className="w-full retro-input text-[14px]" />
                                </div>
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="rp2Role">Contact Role</label>
                                    <select id="rp2Role" name="rp2Role" value={formData.rp2Role} onChange={handleChange} className="w-full retro-input text-[14px]">
                                        <option>Select</option>
                                        <option>Emergency Contact</option>
                                        <option>Family Member</option>
                                    </select>
                                </div>
                                <div className="flex items-center gap-1 mt-3">
                                    <input id="rp2PortalAccess" type="checkbox" name="rp2PortalAccess" checked={formData.rp2PortalAccess} onChange={handleChange} className="focus:ring-legacy-accent h-4 w-4 text-legacy-accent rounded" />
                                    <label className="text-[10px] text-legacy-muted uppercase font-semibold" htmlFor="rp2PortalAccess">Portal Access?</label>
                                </div>
                            </div>
                            <div className="grid gap-2 md:grid-cols-4">
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="rp2Phone">Phone</label>
                                    <input id="rp2Phone" name="rp2Phone" value={formData.rp2Phone} onChange={handleChange} className="w-full retro-input text-[14px]" />
                                </div>
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="rp2Email">Email</label>
                                    <input id="rp2Email" type="email" name="rp2Email" value={formData.rp2Email} onChange={handleChange} className="w-full retro-input text-[14px]" />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* ==================================== */}
                    {/* 5. CLINICAL SNAPSHOT (Screen 2)      */}
                    {/* ==================================== */}
                    <section id="section-clinical" className="bg-white border px-2 py-2 space-y-2">
                        <h2 className="text-[16px] font-semibold text-black uppercase tracking-wide">Clinical Snapshot</h2>
                        <p className="text-[14px] text-legacy-muted mt-0.5">What conditions and clinical risks are we dealing with at a glance?</p>
                        
                        {/* Diagnosis */}
                        <div className="grid gap-2 md:grid-cols-2">
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="primaryDiagnosis">Primary Diagnosis (ICD) *</label>
                                <input id="primaryDiagnosis" name="primaryDiagnosis" value={formData.primaryDiagnosis} onChange={handleChange} required placeholder="CHF, COPD, Dementia..." className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="secondaryDiagnoses">Secondary Conditions</label>
                                <input id="secondaryDiagnoses" name="secondaryDiagnoses" value={formData.secondaryDiagnoses} onChange={handleChange} placeholder="Hypertension, Osteoarthritis, Diabetes..." className="w-full retro-input text-[14px]" />
                            </div>
                        </div>

                        {/* Physician */}
                        <div className="grid gap-2 md:grid-cols-3">
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="primaryPhysician">Primary Physician</label>
                                <input id="primaryPhysician" name="primaryPhysician" value={formData.primaryPhysician} onChange={handleChange} placeholder="Dr. Name" className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="primaryClinic">Clinic / Practice</label>
                                <input id="primaryClinic" name="primaryClinic" value={formData.primaryClinic} onChange={handleChange} placeholder="Clinic name" className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="physicianPhone">Physician Phone</label>
                                <input id="physicianPhone" name="physicianPhone" value={formData.physicianPhone} onChange={handleChange} placeholder="(XXX) XXX-XXXX" className="w-full retro-input text-[14px]" />
                            </div>
                        </div>

                        {/* Allergies */}
                        <div className="border bg-legacy-surface px-3 py-2 space-y-2">
                            <span className="text-[14px] font-semibold text-black uppercase tracking-wide">Allergies (Structures)</span>
                            <p className="text-[14px] text-legacy-muted">Capture allergen, severity, and reaction.</p>
                            <div className="grid gap-2 md:grid-cols-4">
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="allergy1Name">Allergen #1</label>
                                    <input id="allergy1Name" name="allergy1Name" value={formData.allergy1Name} onChange={handleChange} placeholder="Penicillin" className="w-full retro-input text-[14px]" />
                                </div>
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="allergy1Severity">Severity</label>
                                    <select id="allergy1Severity" name="allergy1Severity" value={formData.allergy1Severity} onChange={handleChange} className="w-full retro-input text-[14px]">
                                        <option>Select</option>
                                        <option>Mild</option>
                                        <option>Moderate</option>
                                        <option>Severe</option>
                                    </select>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="allergy1Reaction">Reaction</label>
                                    <input id="allergy1Reaction" name="allergy1Reaction" value={formData.allergy1Reaction} onChange={handleChange} placeholder="Rash, swelling, anaphylaxis..." className="w-full retro-input text-[14px]" />
                                </div>
                            </div>
                            <div className="grid gap-2 md:grid-cols-4">
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="allergy2Name">Allergen #2</label>
                                    <input id="allergy2Name" name="allergy2Name" value={formData.allergy2Name} onChange={handleChange} placeholder="Latex, shellfish..." className="w-full retro-input text-[14px]" />
                                </div>
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="allergy2Severity">Severity</label>
                                    <select id="allergy2Severity" name="allergy2Severity" value={formData.allergy2Severity} onChange={handleChange} className="w-full retro-input text-[14px]">
                                        <option>Select</option>
                                        <option>Mild</option>
                                        <option>Moderate</option>
                                        <option>Severe</option>
                                    </select>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="allergy2Reaction">Reaction</label>
                                    <input id="allergy2Reaction" name="allergy2Reaction" value={formData.allergy2Reaction} onChange={handleChange} className="w-full retro-input text-[14px]" />
                                </div>
                            </div>
                        </div>

                        {/* Risk */}
                        <div className="grid gap-2 md:grid-cols-3">
                            <div className='border p-2 flex flex-col gap-2'>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="fallRisk">Fall Risk</label>
                                <select id="fallRisk" name="fallRisk" value={formData.fallRisk} onChange={handleChange} className="w-full retro-input text-[14px]">
                                    <option>Low</option>
                                    <option>Moderate</option>
                                    <option>High</option>
                                </select>
                                <input id="fallRiskNotes" name="fallRiskNotes" value={formData.fallRiskNotes} onChange={handleChange} placeholder="e.g. 3 falls in last 3 months..." className="mt-1 w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="skilledNeeds">Skilled Needs</label>
                                <textarea id="skilledNeeds" name="skilledNeeds" rows="4" value={formData.skilledNeeds} onChange={handleChange} placeholder="ADLs, medication management, wound care..." className="w-full retro-input" ></textarea>
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="emergencyPlan">Emergency Plan</label>
                                <textarea id="emergencyPlan" name="emergencyPlan" rows="4" value={formData.emergencyPlan} onChange={handleChange} placeholder="Call 911, notify POA, specific instructions..." className="w-full retro-input" ></textarea>
                            </div>
                        </div>
                    </section>

                    {/* ==================================== */}
                    {/* 6. FUNCTIONAL & PSYCHOSOCIAL (Screen 3) */}
                    {/* ==================================== */}
                    <section id="section-functional" className="bg-white border px-2 py-2 space-y-2">
                        <h2 className="text-[16px] font-semibold text-black uppercase tracking-wide">Functional & Psychosocial Snapshot</h2>
                        <p className="text-[14px] text-legacy-muted mt-0.5">Mobility, cognition, behavior and important cultural / communication details.</p>
                        
                        {/* Mobility & Cognition */}
                        <div className="grid gap-2 md:grid-cols-3">
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="mobilityBaseline">Mobility Baseline</label>
                                <select id="mobilityBaseline" name="mobilityBaseline" value={formData.mobilityBaseline} onChange={handleChange} className="w-full retro-input text-[14px]">
                                    <option>Select</option>
                                    <option>Independent</option>
                                    <option>Cane/Walker Assist</option>
                                    <option>Wheelchair/Bedbound</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="transferAssist">Transfer / Assist Level</label>
                                <select id="transferAssist" name="transferAssist" value={formData.transferAssist} onChange={handleChange} className="w-full retro-input text-[14px]">
                                    <option>Select</option>
                                    <option>None</option>
                                    <option>One-Person Assist</option>
                                    <option>Two-Person Assist</option>
                                    <option>Hoyer Lift</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="mobilityNotes">Fall / Mobility Notes</label>
                                <input id="mobilityNotes" name="mobilityNotes" value={formData.mobilityNotes} onChange={handleChange} className="w-full retro-input text-[14px]" />
                            </div>
                        </div>

                        {/* Cognition & Behavior */}
                        <div className="grid gap-2 md:grid-cols-3">
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="cognition">Cognition / Orientation</label>
                                <select id="cognition" name="cognition" value={formData.cognition} onChange={handleChange} className="w-full retro-input text-[14px]">
                                    <option>Select</option>
                                    <option>Oriented x 4</option>
                                    <option>Confused (Mild)</option>
                                    <option>Dementia (Severe)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="behaviorRisk">Behavior Risks</label>
                                <select id="behaviorRisk" name="behaviorRisk" value={formData.behaviorRisk} onChange={handleChange} className="w-full retro-input text-[14px]">
                                    <option>Select</option>
                                    <option>None</option>
                                    <option>Verbal Agitation</option>
                                    <option>Physical Aggression</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="behaviorNotes">Behavior / Psych Notes</label>
                                <input id="behaviorNotes" name="behaviorNotes" value={formData.behaviorNotes} onChange={handleChange} className="w-full retro-input text-[14px]" />
                            </div>
                        </div>
                        
                        {/* Cultural & Social */}
                        <div className="grid gap-2 md:grid-cols-3">
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="culturalNotes">Cultural / Religious Considerations</label>
                                <textarea id="culturalNotes" name="culturalNotes" rows="3" value={formData.culturalNotes} onChange={handleChange} placeholder="Faith traditions, preferences to respect..." className="w-full retro-input" ></textarea>
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="communicationPrefs">Communication Preferences</label>
                                <textarea id="communicationPrefs" name="communicationPrefs" rows="3" value={formData.communicationPrefs} onChange={handleChange} placeholder="Hearing aids, interpreter needed, soft speaking, visual impairment..." className="w-full retro-input" ></textarea>
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="socialSupport">Social / Support Notes</label>
                                <textarea id="socialSupport" name="socialSupport" rows="3" value={formData.socialSupport} onChange={handleChange} placeholder="Support system, isolation risk, community resources..." className="w-full retro-input" ></textarea>
                            </div>
                        </div>
                    </section>

                    {/* ==================================== */}
                    {/* 7. CODE STATUS & SAFETY FLAGS (Screen 3) */}
                    {/* ==================================== */}
                    <section id="section-code-safety" className="bg-white border px-2 py-2 space-y-2">
                        <h2 className="text-[16px] font-semibold text-black uppercase tracking-wide">Code Status & Safety Flags</h2>
                        <p className="text-[14px] text-legacy-muted mt-0.5">Critical safety information for emergencies and home environment.</p>

                        {/* Code Status */}
                        <div className="grid gap-2 md:grid-cols-2">
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="codeStatus">Code Status</label>
                                <select id="codeStatus" name="codeStatus" value={formData.codeStatus} onChange={handleChange} className="w-full retro-input text-[14px]">
                                    <option>Select</option>
                                    <option>Full Code</option>
                                    <option>DNR/DNI</option>
                                    <option>DNH</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="codeDocLocation">Code / POLST Document Location</label>
                                <input id="codeDocLocation" name="codeDocLocation" value={formData.codeDocLocation} onChange={handleChange} placeholder="In home binder, with daughter, in EMR, etc." className="w-full retro-input text-[14px]" />
                            </div>
                        </div>

                        {/* Preferred Vendors */}
                        <div className="grid gap-2 md:grid-cols-4">
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="preferredHospital">Preferred Hospital</label>
                                <input id="preferredHospital" name="preferredHospital" value={formData.preferredHospital} onChange={handleChange} placeholder="Name & city" className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="preferredPharmacy">Preferred Pharmacy</label>
                                <input id="preferredPharmacy" name="preferredPharmacy" value={formData.preferredPharmacy} onChange={handleChange} placeholder="Name & city" className="w-full retro-input text-[14px]" />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="dmeVendor">DME Vendor</label>
                                <input id="dmeVendor" name="dmeVendor" value={formData.dmeVendor} onChange={handleChange} placeholder="Wheelchair, oxygen vendor, etc." className="w-full retro-input text-[14px]" />
                            </div>
                        </div>

                        {/* Safety Flags */}
                        <div className="border bg-legacy-surface px-3 py-2 space-y-2">
                            <span className="text-[10px] font-semibold text-black uppercase tracking-wide">Home Safety Flags</span>
                            <div className="flex flex-wrap gap-4 text-[11px]">
                                <div className="flex items-center gap-1">
                                    <input id="safetyPets" type="checkbox" name="safetyPets" checked={formData.safetyPets} onChange={handleChange} className="focus:ring-legacy-accent h-4 w-4 text-legacy-accent rounded" />
                                    <label htmlFor="safetyPets">Pets in Home</label>
                                </div>
                                <div className="flex items-center gap-1">
                                    <input id="safetyWeapons" type="checkbox" name="safetyWeapons" checked={formData.safetyWeapons} onChange={handleChange} className="focus:ring-legacy-accent h-4 w-4 text-legacy-accent rounded" />
                                    <label htmlFor="safetyWeapons">Weapons in Home</label>
                                </div>
                                <div className="flex items-center gap-1">
                                    <input id="safetySmokingO2" type="checkbox" name="safetySmokingO2" checked={formData.safetySmokingO2} onChange={handleChange} className="focus:ring-legacy-accent h-4 w-4 text-legacy-accent rounded" />
                                    <label htmlFor="safetySmokingO2">Smoking / O2 Risk</label>
                                </div>
                                <div className="flex items-center gap-1">
                                    <input id="safetyLockedBuilding" type="checkbox" name="safetyLockedBuilding" checked={formData.safetyLockedBuilding} onChange={handleChange} className="focus:ring-legacy-accent h-4 w-4 text-legacy-accent rounded" />
                                    <label htmlFor="safetyLockedBuilding">Locked Building / Gate</label>
                                </div>
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="safetyNotes">Safety Notes</label>
                                <textarea id="safetyNotes" name="safetyNotes" rows="2" value={formData.safetyNotes} onChange={handleChange} placeholder="Details on pets (size, containment, weapons (secured)), smoking rules, etc." className="w-full retro-input" ></textarea>
                            </div>
                        </div>
                    </section>

                    {/* ==================================== */}
                    {/* 8. CARE TEAM (Screen 3)              */}
                    {/* ==================================== */}
                    <section id="section-care-team" className="bg-white border px-2 py-2 space-y-2">
                        <h2 className="text-[16px] font-semibold text-black uppercase tracking-wide">Care Team (Internal)</h2>
                        <p className="text-[14px] text-legacy-muted mt-0.5">Who is responsible for this client inside your agency.</p>
                        
                        <div className="grid gap-2 md:grid-cols-4">
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="assignedRn">Assigned RN / Case Manager</label>
                                <input id="assignedRn" name="assignedRn" value={formData.assignedRn} onChange={handleChange} placeholder="RN name" className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="assignedScheduler">Scheduler</label>
                                <input id="assignedScheduler" name="assignedScheduler" value={formData.assignedScheduler} onChange={handleChange} placeholder="Scheduler name" className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="primaryCaregiver">Primary Caregiver (if known)</label>
                                <input id="primaryCaregiver" name="primaryCaregiver" value={formData.primaryCaregiver} onChange={handleChange} placeholder="Caregiver name" className="w-full retro-input text-[14px]" />
                            </div>
                            <div>
                                <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="secondaryCaregiver">Backup / Secondary Caregiver</label>
                                <input id="secondaryCaregiver" name="secondaryCaregiver" value={formData.secondaryCaregiver} onChange={handleChange} placeholder="Caregiver name" className="w-full retro-input text-[14px]" />
                            </div>
                        </div>
                        
                        <div>
                            <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="careTeamNotes">Care Team Notes</label>
                            <textarea id="careTeamNotes" name="careTeamNotes" rows="2" value={formData.careTeamNotes} onChange={handleChange} placeholder="Preferences for staff, gender preferences, continuity notes..." className="w-full retro-input" ></textarea>
                        </div>
                    </section>

                    {/* ==================================== */}
                    {/* 9. BILLING & AUTHORIZATIONS (Screen 4)*/}
                    {/* ==================================== */}
                    <section id="section-billing" className="bg-white border px-2 py-2 space-y-2">
                        <h2 className="text-[16px] font-semibold text-black uppercase tracking-wide">Billing & Authorizations</h2>
                        <p className="text-[14px] text-legacy-muted mt-0.5">Minimal payer / private pay setup needed on day one. Full details can be completed later.</p>

                        <div className="border bg-legacy-surface px-3 py-2 space-y-2">
                            <span className="text-[10px] font-semibold text-black uppercase tracking-wide">Primary Payer</span>
                            <div className="grid gap-2 md:grid-cols-3">
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="primaryPayerName">Payer Name</label>
                                    <input id="primaryPayerName" name="primaryPayerName" value={formData.primaryPayerName} onChange={handleChange} placeholder="Medicare, Medicaid, BCBS" className="w-full retro-input text-[14px]" />
                                </div>
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="primaryPayerPlan">Plan / Product</label>
                                    <input id="primaryPayerPlan" name="primaryPayerPlan" value={formData.primaryPayerPlan} onChange={handleChange} placeholder="Plan G, HMO, PPO, etc." className="w-full retro-input text-[14px]" />
                                </div>
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="primaryMemberId">Member ID</label>
                                    <input id="primaryMemberId" name="primaryMemberId" value={formData.primaryMemberId} onChange={handleChange} className="w-full retro-input text-[14px]" />
                                </div>
                            </div>

                            <div className="grid gap-2 md:grid-cols-3">
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="primaryGroupNumber">Group #</label>
                                    <input id="primaryGroupNumber" name="primaryGroupNumber" value={formData.primaryGroupNumber} onChange={handleChange} className="w-full retro-input text-[14px]" />
                                </div>
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="primaryAuthRequired">Authorization Required?</label>
                                    <select id="primaryAuthRequired" name="primaryAuthRequired" value={formData.primaryAuthRequired} onChange={handleChange} className="w-full retro-input text-[14px]">
                                        <option>Unknown</option>
                                        <option>No</option>
                                        <option>Yes</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="primaryCopay">Copay / Coinsurance</label>
                                    <input id="primaryCopay" name="primaryCopay" value={formData.primaryCopay} onChange={handleChange} placeholder="$ / % (optional)" className="w-full retro-input text-[14px]" />
                                </div>
                            </div>
                            
                            <div className="grid gap-2 md:grid-cols-3">
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="primaryAuthNumber">Auth # (if known)</label>
                                    <input id="primaryAuthNumber" name="primaryAuthNumber" value={formData.primaryAuthNumber} onChange={handleChange} className="w-full retro-input text-[14px]" />
                                </div>
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="primaryAuthStart">Auth Start</label>
                                    <input id="primaryAuthStart" type="date" name="primaryAuthStart" value={formData.primaryAuthStart} onChange={handleChange} className="w-full retro-input text-[14px]" />
                                </div>
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="primaryAuthEnd">Auth End</label>
                                    <input id="primaryAuthEnd" type="date" name="primaryAuthEnd" value={formData.primaryAuthEnd} onChange={handleChange} className="w-full retro-input text-[14px]" />
                                </div>
                            </div>
                        </div>

                        {/* Private Pay */}
                        <div className="border bg-legacy-surface px-3 py-2 space-y-2">
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] font-semibold text-black uppercase tracking-wide">Private Pay Setup</span>
                                <span className="text-[10px] text-legacy-muted">Optional if fully payer-funded</span>
                            </div>

                            <div className="grid gap-2 md:grid-cols-4">
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="privatePayRate">Private Pay Rate</label>
                                    <input id="privatePayRate" name="privatePayRate" value={formData.privatePayRate} onChange={handleChange} placeholder="$ / hr" className="w-full retro-input text-[14px]" />
                                </div>
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="billingFrequency">Billing Frequency</label>
                                    <select id="billingFrequency" name="billingFrequency" value={formData.billingFrequency} onChange={handleChange} className="w-full retro-input text-[14px]">
                                        <option value="">Select</option>
                                        <option>Weekly</option>
                                        <option>Bi-weekly</option>
                                        <option>Monthly</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="statementDelivery">Statement Delivery</label>
                                    <select id="statementDelivery" name="statementDelivery" value={formData.statementDelivery} onChange={handleChange} className="w-full retro-input text-[14px]">
                                        <option>Email</option>
                                        <option>Mail</option>
                                        <option>Both</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="billingResponsible">Billing Responsible Party</label>
                                    <input id="billingResponsible" name="billingResponsible" value={formData.billingResponsible} onChange={handleChange} placeholder="Name (often RP #1)" className="w-full retro-input text-[14px]" />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* ==================================== */}
                    {/* 10. DOCUMENTS & CONSENTS (Screen 4)   */}
                    {/* ==================================== */}
                    <section id="section-docs" className="bg-white border px-2 py-2 space-y-2">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-[16px] font-semibold text-black uppercase tracking-wide">Documents & Consents (Intake)</h2>
                                <p className="text-[14px] text-legacy-muted mt-0.5">Track which key intake documents have been received or will be uploaded later.</p>
                            </div>
                        </div>

                        <div className="grid gap-3 md:grid-cols-3 text-[11px]">
                            {/* Service Agreement */}
                            <div className="border bg-legacy-surface px-3 py-2">
                                <div className="text-[14px] text-legacy-muted uppercase font-semibold mb-1">Service Agreement</div>
                                <select name="docServiceAgreementStatus" value={formData.docServiceAgreementStatus} onChange={handleChange} className="w-full retro-input text-[14px]">
                                    <option>Not started</option>
                                    <option>Pending Signature</option>
                                    <option>Signed</option>
                                    <option>Will upload later</option>
                                </select>
                                <input type="date" name="docServiceAgreementDate" value={formData.docServiceAgreementDate} onChange={handleChange} className="mt-1 w-full retro-input text-[14px]" />
                            </div>

                            {/* HIPAA Authorization */}
                            <div className="border bg-legacy-surface px-3 py-2">
                                <div className="text-[14px] text-legacy-muted uppercase font-semibold mb-1">HIPAA Authorization</div>
                                <select name="docHipaaStatus" value={formData.docHipaaStatus} onChange={handleChange} className="w-full retro-input text-[14px]">
                                    <option>Not started</option>
                                    <option>Pending Signature</option>
                                    <option>Signed</option>
                                    <option>Will upload later</option>
                                </select>
                                <input type="date" name="docHipaaDate" value={formData.docHipaaDate} onChange={handleChange} className="mt-1 w-full retro-input text-[14px]" />
                            </div>

                            {/* Family Portal Access Form */}
                            <div className="border bg-legacy-surface px-3 py-2">
                                <div className="text-[14px] text-legacy-muted uppercase font-semibold mb-1">Family Portal Access Form</div>
                                <select name="docPortalFormStatus" value={formData.docPortalFormStatus} onChange={handleChange} className="w-full retro-input text-[14px]">
                                    <option>Not applicable</option>
                                    <option>Not started</option>
                                    <option>Pending Signature</option>
                                    <option>Signed</option>
                                </select>
                                <input type="date" name="docPortalFormDate" value={formData.docPortalFormDate} onChange={handleChange} className="mt-1 w-full retro-input text-[14px]" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-[14px] text-legacy-muted uppercase font-semibold mb-0.5" htmlFor="docsNotes">Additional Intake Notes / Follow-ups</label>
                            <textarea id="docsNotes" name="docsNotes" rows="3" value={formData.docsNotes} onChange={handleChange} placeholder="Next steps for missing signatures, pending documents, or clarifications..." className="w-full retro-input" ></textarea>
                        </div>
                    </section>
                </form>
            </main>
        </RetroModal>
    );
};

export default NewClientForm;