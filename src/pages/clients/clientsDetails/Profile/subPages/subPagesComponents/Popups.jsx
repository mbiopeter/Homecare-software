import ClearIcon from '@mui/icons-material/Clear';
import { useState } from 'react';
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
    const inputs =['allergen','type','category','reaction','severity']
    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showAlergies ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg flex flex-col  transition-all ease-linear duration-300 ${showAlergies ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                    <ClearIcon className='text-white cursor-pointer' onClick={() => setShowAlergies(false)} />
                    <h6 className='text-white text-nowrap'>Add Allergy</h6>
                </div>
                <div className='flex flex-col gap-5 p-4'>
                    <span className='text-[14px] text-gray-700 font-[700]'>New Allergy</span>
                    {inputs.map((item,index) => (
                        <div key={index} className="flex flex-col min-w-[200px]">
                            <label className="text-sm text-gray-600 mb-1 capitalize">{item}</label>
                            <input
                                value={alergyFields.item}
                                onChange={e => handleChange(field, e.target.value)}
                                className={`p-2 w-full text-sm rounded border outline-none border-gray-300`}
                                type="text"/>
                        </div>
                    ))}
                    <button className="bg-[#3f0aff] hover:bg-[#3f0aff] text-white text-[14px] px-4 py-2 rounded-sm cursor-pointer shadow">
                        Submit
                    </button>
                </div>
            </div>
        </div>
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

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showDiagnosis ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg flex flex-col transition-all ease-linear duration-300 ${showDiagnosis ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                    <ClearIcon className='text-white cursor-pointer' onClick={() => setShowDiagnosis(false)} />
                    <h6 className='text-white text-nowrap'>New Diagnosis</h6>
                </div>
                <div className='flex flex-col gap-5 p-4 overflow-auto'>
                    <span className='text-[14px] text-gray-700 font-[700]'>New Diagnosis</span>

                    {['code', 'description', 'date', 'resolvedDate', 'rank', 'classification'].map((field, index) => (
                        <div key={index} className="flex flex-col min-w-[200px]">
                            <label className="text-sm text-gray-600 mb-1 capitalize">{field === 'resolvedDate' ? 'Resolved Date' : field}</label>
                            <input
                                value={diagnosisFields[field]}
                                onChange={e => handleChange(field, e.target.value)}
                                className={`p-2 w-full text-sm rounded border outline-none border-gray-300`}
                                type={field.toLowerCase().includes('date') ? 'date' : 'text'}
                            />
                        </div>
                    ))}

                    <div className="flex flex-col min-w-[200px]">
                        <label className="text-sm text-gray-600 mb-1">Comments</label>
                        <textarea
                            value={diagnosisFields.comments}
                            onChange={e => handleChange('comments', e.target.value)}
                            className={`p-2 w-full text-sm rounded border outline-none border-gray-300`}
                            rows="3"
                        />
                    </div>

                    <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2 text-sm text-gray-600">
                            <input
                                type="checkbox"
                                checked={diagnosisFields.confidential}
                                onChange={e => handleChange('confidential', e.target.checked)}
                            />
                            Confidential
                        </label>
                        <label className="flex items-center gap-2 text-sm text-gray-600">
                            <input
                                type="checkbox"
                                checked={diagnosisFields.therapy}
                                onChange={e => handleChange('therapy', e.target.checked)}
                            />
                            Therapy
                        </label>
                    </div>
                </div>
                    <button  className="bg-[#3f0aff] m-4 hover:bg-[#3f0aff] text-white text-[14px] px-4 py-2 rounded-sm cursor-pointer shadow">
                        Submit
                    </button>
            </div>
        </div>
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
        setFields({ immunization: '', date: '', outcome: '', notes: '' });
    };

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showImmunizationForm ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg flex flex-col transition-all ease-linear duration-300 ${showImmunizationForm ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                    <ClearIcon className='text-white cursor-pointer' onClick={() => setShowImmunizationForm(false)} />
                    <h6 className='text-white text-nowrap'>Add Immunization</h6>
                </div>
                <div className='flex flex-col gap-5 p-4'>
                    <span className='text-[14px] text-gray-700 font-[700]'>New Immunization</span>

                    {['immunization', 'date', 'outcome', 'notes'].map((field, index) => (
                        <div key={index} className="flex flex-col min-w-[200px]">
                            <label className="text-sm text-gray-600 mb-1 capitalize">{field === 'date' ? 'Date(s)' : field}</label>
                            {field === 'notes' ? (
                                <textarea
                                    value={fields[field]}
                                    onChange={e => handleChange(field, e.target.value)}
                                    className={`p-2 w-full text-sm rounded border outline-none border-gray-300`}
                                    rows="3"
                                />
                            ) : (
                                <input
                                    value={fields[field]}
                                    onChange={e => handleChange(field, e.target.value)}
                                    className={`p-2 w-full text-sm rounded border outline-none border-gray-300`}
                                    type={field === 'date' ? 'date' : 'text'}
                                />
                            )}
                        </div>
                    ))}

                    <button
                        onClick={handleSubmit}
                        className="bg-[#3f0aff] hover:bg-[#3f0aff] text-white text-[14px] px-4 py-2 rounded-sm cursor-pointer shadow">
                        Submit
                    </button>
                </div>
            </div>
        </div>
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
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showVitalsForm ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg flex flex-col transition-all ease-linear duration-300 ${showVitalsForm ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                    <ClearIcon className='text-white cursor-pointer' onClick={() => setShowVitalsForm(false)} />
                    <h6 className='text-white text-nowrap'>Add Vitals</h6>
                </div>
                <div className='flex flex-col gap-5 p-4'>
                    <span className='text-[14px] text-gray-700 font-[700]'>New Vitals</span>

                    {fields.map((field, index) => (
                        <div key={index} className="flex flex-col min-w-[200px]">
                            <label className="text-sm text-gray-600 mb-1">{field.label}</label>
                            <input
                                value={vitalFields[field.name]}
                                onChange={e => handleChange(field.name, e.target.value)}
                                className={`p-2 w-full text-sm rounded border outline-none border-gray-300`}
                                type="text"
                            />
                        </div>
                    ))}

                    <button
                        onClick={handleSubmit}
                        className="bg-[#3f0aff] hover:bg-[#3f0aff] text-white text-[14px] px-4 py-2 rounded-sm cursor-pointer shadow">
                        Submit
                    </button>
                </div>
            </div>
        </div>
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
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showForm ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg flex flex-col transition-all ease-linear duration-300 ${showForm ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                    <ClearIcon className='text-white cursor-pointer' onClick={() => setShowForm(false)} />
                    <h6 className='text-white text-nowrap'>Add Progress Note</h6>
                </div>
                <div className='flex flex-col gap-5 p-4'>
                    <span className='text-[14px] text-gray-700 font-[700]'>New Progress Note</span>

                    <div className="flex flex-col min-w-[200px]">
                        <label className="text-sm text-gray-600 mb-1">Care plan item or task</label>
                        <select value={setFormFields.carePlanItem} onChange={e => handleChange('carePlanItem', e.target.value)} className="p-2 w-full text-sm rounded border outline-none border-gray-300">
                            <option value="Improve mobility">Improve mobility</option>
                            <option value="Improve dietary habits">Improve dietary habits</option>
                        </select>
                    </div>
                    {textInputs.map((field, idx) => (
                        <div key={idx} className="flex flex-col min-w-[200px]">
                            <label className="text-sm text-gray-600 mb-1">{field.label}</label>
                            <input
                                type={field.type || 'text'}
                                value={formFields[field.name]}
                                onChange={e => handleChange(field.name, e.target.value)}
                                className="p-2 w-full text-sm rounded border outline-none border-gray-300"
                            />
                        </div>
                    ))}

                    <div className="flex flex-col">
                        <label className="text-sm text-gray-600 mb-1">Notes</label>
                        <textarea
                            value={formFields.notes}
                            onChange={e => handleChange('notes', e.target.value)}
                            className="p-2 w-full text-sm rounded border outline-none border-gray-300"
                            rows={4}/>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                        {checkboxes.map((item, idx) => (
                            <label key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={formFields[item.name]}
                                    onChange={e => handleChange(item.name, e.target.checked)}/>
                                {item.label}
                            </label>
                        ))}
                    </div>

                    <button
                        onClick={handleSubmit}
                        className="bg-[#3f0aff] hover:bg-[#3f0aff] text-white text-[14px] px-4 py-2 rounded-sm cursor-pointer shadow">
                        Submit
                    </button>
                </div>
            </div>
        </div>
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
        addInsights(formFields);
        setShowForm(false);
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
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showForm ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg flex flex-col transition-all ease-linear duration-300 ${showForm ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                    <ClearIcon className='text-white cursor-pointer' onClick={() => setShowForm(false)} />
                    <h6 className='text-white text-nowrap'>Add Insight</h6>
                </div>
                <div className='flex flex-col gap-5 p-4'>
                    <span className='text-[14px] text-gray-700 font-[700]'>New Insight</span>

                    <div className="flex flex-col min-w-[200px]">
                    <label className="text-sm text-gray-600 mb-1">Caregiver</label>
                    <select
                        value={formFields.caregiver}
                        onChange={e => handleChange('caregiver', e.target.value)}
                        className="p-2 w-full text-sm rounded border outline-none border-gray-300">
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
                            <label className="text-sm text-gray-600 mb-1">{field.label}</label>
                            <input
                                type={field.type || 'text'}
                                value={formFields[field.name]}
                                onChange={e => handleChange(field.name, e.target.value)}
                                className="p-2 w-full text-sm rounded border outline-none border-gray-300"
                            />
                        </div>
                    ))}

                    <button onClick={handleSubmit} className="bg-[#3f0aff] hover:bg-[#3f0aff] text-white text-[14px] px-4 py-2 rounded-sm cursor-pointer shadow">
                        Submit
                    </button>
                </div>
            </div>
        </div>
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

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showCarePlan ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg flex flex-col transition-all ease-linear duration-300 ${showCarePlan ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                    <ClearIcon className='text-white cursor-pointer' onClick={() => setShowCarePlan(false)} />
                    <h6 className='text-white text-nowrap'>Add Care Plan</h6>
                </div>
                <div className='flex flex-col gap-5 p-4'>
                    <span className='text-[14px] text-gray-700 font-[700]'>New Care Plan</span>
                    {fields.map(({ name, label, type = 'text' }, index) => (
                        <div key={index} className="flex flex-col min-w-[200px]">
                            <label className="text-sm text-gray-600 mb-1">{label}</label>
                            <input
                                value={carePlanFields[name]}
                                onChange={e => handleChange(name, e.target.value)}
                                className={`p-2 w-full text-sm rounded border outline-none border-gray-300`}
                                type={type}
                            />
                        </div>
                    ))}
                    <button className="bg-[#3f0aff] hover:bg-[#3f0aff] text-white text-[14px] px-4 py-2 rounded-sm cursor-pointer shadow">
                        Submit
                    </button>
                </div>
            </div>
        </div>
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
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showMDS ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg flex flex-col transition-all ease-linear duration-300 ${showMDS ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                    <ClearIcon className='text-white cursor-pointer' onClick={() => setShowMDS(false)} />
                    <h6 className='text-white text-nowrap'>New MDS Assessment</h6>
                </div>
                <div className='flex flex-col gap-4 p-4'>
                    {fields.map((field, index) => (
                        <div key={index} className="flex flex-col">
                            <label className="text-sm text-gray-600 mb-1">{field.label}</label>
                            <input
                                value={mdsFields[field.name]}
                                onChange={e => handleChange(field.name, e.target.value)}
                                type={field.type}
                                className="p-2 text-sm rounded border border-gray-300 outline-none"
                            />
                        </div>
                    ))}
                    <button className="bg-[#3f0aff] text-white text-[14px] px-4 py-2 rounded-sm cursor-pointer">Submit</button>
                </div>
            </div>
        </div>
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

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showAssessmentForm ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg flex flex-col transition-all ease-linear duration-300 ${showAssessmentForm ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                <div className="w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]">
                    <ClearIcon className="text-white cursor-pointer" onClick={() => setShowAssessmentForm(false)} />
                    <h6 className="text-white text-nowrap">New Assessment</h6>
                </div>
                <div className="flex flex-col gap-5 p-4">
                    <span className="text-[14px] text-gray-700 font-[700]">Assessment Details</span>
                    {fields.map(({ name, label, type = 'text' }, index) => (
                        <div key={index} className="flex flex-col min-w-[200px]">
                            <label className="text-sm text-gray-600 mb-1">{label}</label>
                            <input
                                value={assessment[name]}
                                onChange={e => handleChange(name, e.target.value)}
                                className="p-2 w-full text-sm rounded border outline-none border-gray-300"
                                type={type}
                            />
                        </div>
                    ))}
                    <button className="bg-[#3f0aff] hover:bg-[#3f0aff] text-white text-[14px] px-4 py-2 rounded-sm cursor-pointer shadow">
                        Submit
                    </button>
                </div>
            </div>
        </div>
    );
};
