import ClearIcon from '@mui/icons-material/Clear';
import { useState } from 'react';
import { RetroModal } from '../../../../../../components/RetroModal';
export const NewAllergy = ({ setShowAlergies, showAlergies }) => {
    const [alergyFields, setAlergyFields] = useState({
        allergen:'',
        type:'',
        category:'',
        reaction:'',
        severity:'',
    });
    const handleChange = (name, value) => {
        setAlergyFields(prev => ({
            ...prev,
            [name]:value
        }))
    }
    const inputs =['allergen','type','category','reaction','severity'];

    const handleSaveAllergy = () => {
        console.log('Alergy Payload', JSON.stringify(alergyFields, null, 4));
    }
    return (
        <RetroModal open={showAlergies} onClose={() => setShowAlergies(false)} onSave={handleSaveAllergy} title="Alergies">
            <div className='flex flex-col gap-5 p-4'>
                <span className='text-[14px] text-gray-700 font-[700]'>New Allergy</span>
                {inputs.map((item,index) => (
                    <div key={index} className="flex flex-col min-w-[200px]">
                        <label className="text-sm text-black mb-1 capitalize">{item}</label>
                        <input
                            value={alergyFields.item}
                            onChange={e => handleChange(field, e.target.value)}
                            className={`retro-input`}
                            type="text"/>
                    </div>
                ))}
            </div>
        </RetroModal>
    );
};

export const NewDiagnosis = ({ setShowDiagnosis, showDiagnosis }) => {
    const [diagnosisFields, setDiagnosisFields] = useState({
        code: '',
        description: '',
        date: '',
        resolvedDate: '',
        rank: '',
        classification: '',
        comments: '',
        confidential: false,
        therapy: false,
    });

    const handleChange = (name, value) => {
        setDiagnosisFields(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSaveDiagnosis = () => {
        console.log('Diagnosis Payload', JSON.stringify(diagnosisFields, null, 4));
    }

    return (
        <RetroModal open={showDiagnosis} onClose={() => setShowDiagnosis(false)} onSave={handleSaveDiagnosis}  title="Diagnosis">
            <div className='flex flex-col gap-5 p-4 overflow-auto'>
                {['code', 'description', 'date', 'resolvedDate', 'rank', 'classification'].map((field, index) => (
                    <div key={index} className="flex flex-col min-w-[200px]">
                        <label className="text-sm text-black mb-1 capitalize">{field === 'resolvedDate' ? 'Resolved Date' : field}</label>
                        <input
                            value={diagnosisFields[field]}
                            onChange={e => handleChange(field, e.target.value)}
                            className={`retro-input`}
                            type={field.toLowerCase().includes('date') ? 'date' : 'text'}
                        />
                    </div>
                ))}

                <div className="flex flex-col min-w-[200px]">
                    <label className="text-sm text-black mb-1">Comments</label>
                    <textarea
                        value={diagnosisFields.comments}
                        onChange={e => handleChange('comments', e.target.value)}
                        className={`retro-input`}
                        rows="3"
                    />
                </div>

                <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 text-sm text-black">
                        <input
                            type="checkbox"
                            checked={diagnosisFields.confidential}
                            onChange={e => handleChange('confidential', e.target.checked)}
                        />
                        Confidential
                    </label>
                    <label className="flex items-center gap-2 text-sm text-black">
                        <input
                            type="checkbox"
                            checked={diagnosisFields.therapy}
                            onChange={e => handleChange('therapy', e.target.checked)}
                        />
                        Therapy
                    </label>
                </div>
            </div>
        </RetroModal>
    );
};
export const NewImmunization = ({ showImmunizationForm, setShowImmunizationForm, addImmunization }) => {
    const [fields, setFields] = useState({
        immunization: '',
        date: '',
        outcome: '',
        notes: '',
    });

    const handleChange = (name, value) => {
        setFields(prev => ({ ...prev, [name]: value }));
    };
    const handleSubmit = () => {
        addImmunization(fields);
        setShowImmunizationForm(false);
        console.log('Alergy Payload', JSON.stringify(fields, null, 4));
        setFields({ immunization: '', date: '', outcome: '', notes: '' });

    };

    return (
        <RetroModal open={showImmunizationForm} onSave={handleSubmit} onClose={() => setShowImmunizationForm(false)}  title="Immunization">
            <div className='flex flex-col gap-5 p-4'>
                {['immunization', 'date', 'outcome', 'notes'].map((field, index) => (
                    <div key={index} className="flex flex-col min-w-[200px]">
                        <label className="text-sm text-black mb-1 capitalize">{field === 'date' ? 'Date(s)' : field}</label>
                        {field === 'notes' ? (
                            <textarea
                                value={fields[field]}
                                onChange={e => handleChange(field, e.target.value)}
                                className={`retro-input`}
                                rows="3"
                            />
                        ) : (
                            <input
                                value={fields[field]}
                                onChange={e => handleChange(field, e.target.value)}
                                className={`retro-input`}
                                type={field === 'date' ? 'date' : 'text'}
                            />
                        )}
                    </div>
                ))}
            </div>
        </RetroModal>
    );
};
export const NewVital = ({ showVitalsForm, setShowVitalsForm, addVital }) => {
    const [vitalFields, setVitalFields] = useState({
        bloodPressure: '',
        heartRate: '',
        temperature: '',
        pulse: '',
        weight: '',
    });

    const handleChange = (name, value) => {
        setVitalFields(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = () => {
        addVital(vitalFields);
        setShowVitalsForm(false);
        setVitalFields({
            bloodPressure: '',
            heartRate: '',
            temperature: '',
            pulse: '',
            weight: '',
        });
    };

    const fields = [
        { label: 'Blood Pressure', name: 'bloodPressure' },
        { label: 'Heart Rate', name: 'heartRate' },
        { label: 'Temperature', name: 'temperature' },
        { label: 'Pulse', name: 'pulse' },
        { label: 'Weight', name: 'weight' },
    ];

    return (
        <RetroModal open={showVitalsForm} onSave={handleSubmit} onClose={() => setShowVitalsForm(false)}  title="Vitals">
            <div className='flex flex-col gap-5 p-4'>

                {fields.map((field, index) => (
                    <div key={index} className="flex flex-col min-w-[200px]">
                        <label className="text-sm text-black mb-1">{field.label}</label>
                        <input
                            value={vitalFields[field.name]}
                            onChange={e => handleChange(field.name, e.target.value)}
                            className={`retro-input`}
                            type="text"
                        />
                    </div>
                ))}
            </div>
        </RetroModal>
    );
};

export const NewProgNote = ({ showForm, setShowForm, addNote }) => {
    const [formFields, setFormFields] = useState({
        type: '',
        followUpTo: '',
        carePlanItem: '',
        effectiveDate: '',
        notes: '',
        shiftReport: false,
        report24h: false,
        communicationReport: false,
        editCarePlan: false,
        position: '',
        createdBy: '',
        createdDate: new Date().toISOString().split('T')[0],
    });

    const handleChange = (name, value) => {
        setFormFields(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = () => {
        addNote(formFields);
        setShowForm(false);
        console.log('Prog Note getUniqPayload', JSON.stringify(formFields, null, 4))
        setFormFields({
            type: '',
            followUpTo: '',
            carePlanItem: '',
            effectiveDate: '',
            notes: '',
            shiftReport: false,
            report24h: false,
            communicationReport: false,
            editCarePlan: false,
            position: '',
            createdBy: '',
            createdDate: new Date().toISOString().split('T')[0],
        });
    };

    const textInputs = [
        { label: 'Type', name: 'type' },
        { label: 'This note is a follow up to', name: 'followUpTo' },
        { label: 'Effective Date (Date & Time)', name: 'effectiveDate', type: 'datetime-local' },
        { label: 'Position', name: 'position' },
        { label: 'Created By', name: 'createdBy' },
    ];

    const checkboxes = [
        { label: 'Show on shift report', name: 'shiftReport' },
        { label: 'Show on 24 hour report', name: 'report24h' },
        { label: 'Nursing communication report', name: 'communicationReport' },
        { label: 'Edit care plan immediately', name: 'editCarePlan' },
    ];

    return (
        <RetroModal open={showForm} onSave={handleSubmit} onClose={() => setShowForm(false)}  title="Prog Notes">
            <div className='flex flex-col gap-5 p-4'>
                <div className="flex flex-col min-w-[200px]">
                    <label className="text-sm text-black mb-1">Care plan item or task</label>
                    <select value={setFormFields.carePlanItem} onChange={e => handleChange('carePlanItem', e.target.value)} className="retro-input">
                        <option value="Improve mobility">Improve mobility</option>
                        <option value="Improve dietary habits">Improve dietary habits</option>
                    </select>
                </div>
                {textInputs.map((field, idx) => (
                    <div key={idx} className="flex flex-col min-w-[200px]">
                        <label className="text-sm text-black mb-1">{field.label}</label>
                        <input
                            type={field.type || 'text'}
                            value={formFields[field.name]}
                            onChange={e => handleChange(field.name, e.target.value)}
                            className="retro-input"
                        />
                    </div>
                ))}

                <div className="flex flex-col">
                    <label className="text-sm text-black mb-1">Notes</label>
                    <textarea
                        value={formFields.notes}
                        onChange={e => handleChange('notes', e.target.value)}
                        className="retro-input"
                        rows={4}/>
                </div>

                <div className="grid grid-cols-2 gap-2">
                    {checkboxes.map((item, idx) => (
                        <label key={idx} className="text-sm text-black flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={formFields[item.name]}
                                onChange={e => handleChange(item.name, e.target.checked)}/>
                            {item.label}
                        </label>
                    ))}
                </div>
            </div>
        </RetroModal>
    );
};

export const NewInsights = ({ showForm, setShowForm, addInsights }) => {
    const [formFields, setFormFields] = useState({
        dateSubmitted: new Date().toISOString().split('T')[0],
        dateVisited: '',
        caregiver: '',
        question: '',
    });

    const handleChange = (name, value) => {
        setFormFields(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = () => {
        //addInsights(formFields);
        setShowForm(false);
        console.log('insight Payload', JSON.stringify(formFields, null, 4));
        setFormFields({
            dateSubmitted: new Date().toISOString().split('T')[0],
            dateVisited: '',
            caregiver: '',
            question: '',
        });
    };

    const textInputs = [
        { label: 'Date Visited', name: 'dateVisited', type: 'date' },
        { label: 'Caregiver', name: 'caregiver' },
        { label: 'Question', name: 'question' },
    ];


    return (
        <RetroModal open={showForm} onSave={handleSubmit} onClose={() => setShowForm(false)}  title="Prog Notes">
            <div className='flex flex-col gap-5 p-4'>
                <div className="flex flex-col min-w-[200px]">
                <label className="text-sm text-black mb-1">Caregiver</label>
                <select
                    value={formFields.caregiver}
                    onChange={e => handleChange('caregiver', e.target.value)}
                    className="retro-input">
                    <option value="">Select a caregiver</option>
                    <option value="Nurse Joy">Nurse Joy</option>
                    <option value="John Doe">John Doe</option>
                    <option value="Jane Roe">Jane Roe</option>
                    <option value="Alex Kim">Alex Kim</option>
                </select>
            </div>

            {/* Remaining text inputs (excluding caregiver) */}
            {textInputs
                .filter(field => field.name !== 'caregiver')
                .map((field, idx) => (
                    <div key={idx} className="flex flex-col min-w-[200px]">
                        <label className="text-sm text-black mb-1">{field.label}</label>
                        <input
                            type={field.type || 'text'}
                            value={formFields[field.name]}
                            onChange={e => handleChange(field.name, e.target.value)}
                            className="retro-input"
                        />
                    </div>
                ))}
            </div>
        </RetroModal>
    );
};

export const NewCarePlan = ({ setShowCarePlan, showCarePlan }) => {
    const [carePlanFields, setCarePlanFields] = useState({
        goal: '',
        problem: '',
        intervention: '',
        outcome: '',
        responsibleParty: '',
        startDate: '',
        reviewDate: '',
        status: '',
    });

    const handleChange = (name, value) => {
        setCarePlanFields(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const fields = [
        { name: 'goal', label: 'Goal' },
        { name: 'problem', label: 'Problem' },
        { name: 'intervention', label: 'Intervention' },
        { name: 'outcome', label: 'Expected Outcome' },
        { name: 'responsibleParty', label: 'Responsible Party' },
        { name: 'startDate', label: 'Start Date', type: 'date' },
        { name: 'reviewDate', label: 'Review Date', type: 'date' },
        { name: 'status', label: 'Status' },
    ];

    const handleSavecarePlan = () => {
        console.log('care plane Payload', JSON.stringify(carePlanFields, null, 4));
    }

    return (
        <RetroModal open={showCarePlan} onSave={handleSavecarePlan} onClose={() => setShowCarePlan(false)}  title="Care Plan">
                <div className='flex flex-col gap-5 p-4'>
                    {fields.map(({ name, label, type = 'text' }, index) => (
                        <div key={index} className="flex flex-col min-w-[200px]">
                            <label className="text-sm text-black mb-1">{label}</label>
                            <input
                                value={carePlanFields[name]}
                                onChange={e => handleChange(name, e.target.value)}
                                className={`retro-input`}
                                type={type}
                            />
                        </div>
                    ))}
                </div>
            </RetroModal>
    );
};

export const NewMDS = ({ showMDS, setShowMDS }) => {
    const [mdsFields, setMDSFields] = useState({
        residentName: '',
        dob: '',
        gender: '',
        admissionDate: '',
        cognitiveStatus: '',
        adlFunction: '',
        mood: '',
        treatments: '',
        assessmentDate: '',
        completedBy: '',
        position: '',
    });

    const handleChange = (field, value) => {
        setMDSFields(prev => ({ ...prev, [field]: value }));
    };

    const handleSaveMDS = () => {
        console.log('Mds Payload', JSON.stringify(mdsFields, null, 4));
    }
    const fields = [
        { label: 'Resident Name', name: 'residentName', type: 'text' },
        { label: 'Date of Birth', name: 'dob', type: 'date' },
        { label: 'Gender', name: 'gender', type: 'text' },
        { label: 'Admission Date', name: 'admissionDate', type: 'date' },
        { label: 'Cognitive Status', name: 'cognitiveStatus', type: 'text' },
        { label: 'ADL Function', name: 'adlFunction', type: 'text' },
        { label: 'Mood/Behavior', name: 'mood', type: 'text' },
        { label: 'Special Treatments', name: 'treatments', type: 'text' },
        { label: 'Assessment Date', name: 'assessmentDate', type: 'datetime-local' },
        { label: 'Completed By', name: 'completedBy', type: 'text' },
        { label: 'Position', name: 'position', type: 'text' },
    ];

    return (
        <RetroModal open={showMDS}  onClose={() => setShowMDS(false)} onSave={handleSaveMDS}  title="MDS">
            <div className='flex flex-col gap-4 p-4'>
                {fields.map((field, index) => (
                    <div key={index} className="flex flex-col">
                        <label className="text-sm text-black mb-1">{field.label}</label>
                        <input
                            value={mdsFields[field.name]}
                            onChange={e => handleChange(field.name, e.target.value)}
                            type={field.type}
                            className="retro-input"
                        />
                    </div>
                ))}
                <button className="bg-[#3f0aff] text-white text-[14px] px-4 py-2 rounded-sm cursor-pointer">Submit</button>
            </div>
        </RetroModal>
    );
};


export const NewAboutAssessment = ({ setShowAssessmentForm, showAssessmentForm }) => {
    const [assessment, setAssessment] = useState({
        type: '',
        date: '',
        result: '',
        conductedBy: '',
        status: '',
    });

    const handleChange = (field, value) => {
        setAssessment(prev => ({
            ...prev,
            [field]: value,
        }));
    };

    const fields = [
        { name: 'type', label: 'Assessment Type' },
        { name: 'date', label: 'Date', type: 'date' },
        { name: 'result', label: 'Result' },
        { name: 'conductedBy', label: 'Conducted By' },
        { name: 'status', label: 'Status' },
    ];
    const handleSaveAssessment = () => {
        console.log('assessment Payload', JSON.stringify(assessment, null, 4));
    }
    return (
        <RetroModal open={showAssessmentForm} onSave={handleSaveAssessment}  onClose={() => setShowAssessmentForm(false)}  title="Assesment Form">
            <div className="flex flex-col gap-5 p-4">
                <span className="text-[14px] text-gray-700 font-[700]">Assessment Details</span>
                {fields.map(({ name, label, type = 'text' }, index) => (
                    <div key={index} className="flex flex-col min-w-[200px]">
                        <label className="text-sm text-black mb-1">{label}</label>
                        <input
                            value={assessment[name]}
                            onChange={e => handleChange(name, e.target.value)}
                            className="retro-input"
                            type={type}
                        />
                    </div>
                ))}
            </div>
        </RetroModal>
    );
};
