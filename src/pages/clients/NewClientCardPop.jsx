import React, { useRef, useState } from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

const pages = ['profile', 'respParty', 'medications', 'treatment_History', 'vital', 'document'];

const pageFields = {
    profile: ['firstName', 'lastName', 'nickName', 'status', 'admin', 'gender', 'phone', 'email', 'caregiver', 'primaryInsuarance', 'policyNumber', 'location', 'exeStatus', 'class', 'Preference', 'zip', 'street', 'city', 'state'],
    respParty: ['respParty'],
    medications: ['medications'],
    treatment_History: ['treatmentHistory'],
    vital: ['bloodPressure', 'heartRate', 'temperature', 'pulse', 'weight'],
    document: ['documents']
};

const selectOptions = {
    status: ['Pending', 'Active', 'Assigned', 'Unassigned'],
    gender: ['Male', 'Female', 'Other'],
    exeStatus: ['Pending', 'In Progress', 'Completed'],
    class: ['A', 'B', 'C'],
    Preference: ['Home Visit', 'Telehealth', 'Clinic Visit'],
    medicationType: ['Tablet', 'Capsule', 'Injection', 'Syrup']
};

const FormInput = ({ label, name, value, onChange, type = 'text', required = false }) => (
    <div className="flex flex-col">
        <label className="text-[13px] mb-[5px] text-gray-700 capitalize">
            {label}{required && <span className="text-red-500"> *</span>}
        </label>
        <input
            name={name}
            value={value}
            onChange={onChange}
            type={type}
            placeholder={`Enter ${label}`}
            required={required}
            className="border border-gray-300 rounded p-2 text-sm focus:outline-none focus:border-blue-500" />
    </div>
);

const MuiSelectInput = ({ label, name, value, options, onChange }) => (
    <div className="flex flex-col">
        <label className="text-[13px] mb-[5px] text-gray-700 capitalize">{label}</label>
        <Autocomplete
            disablePortal
            options={options}
            value={value || ''}
            onChange={(event, newValue) => onChange({ target: { name, value: newValue } })}
            renderInput={(params) => <TextField {...params} size="small" variant="outlined" />}
        />
    </div>
);

const NewClientCardPop = ({ onClose, onSave }) => {
    const [currentPage, setCurrentPage] = useState(0);
    const [clientData, setClientData] = useState({
        ...Object.fromEntries(
            Object.values(pageFields).flat().map((field) => [field, ['medications', 'respParty', 'documents'].includes(field) ? [] : ''])
        ),
        medications: [{ name: '', dosage: '', schedule: '', reason: '', instructions: '', medicationType: '', date: '', genericName: '', frequency: '', period: '', note: '' }],
        respParty: [{ firstName: '', lastName: '', nickName: '', phone: '' }],
        documents: [{ title: '', file: null }]
    });

    const [treatmentHistory, setTreatmentHistory] = useState([
        { date: '', title: '', treatmentName: '', treatedBy: '', description: '' }
    ]);

    const fileInputRefs = useRef([]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setClientData((prev) => ({ ...prev, [name]: value }));
    };

    const handleAddDocument = () => setClientData(prev => ({ ...prev, documents: [...prev.documents, { title: '', file: null }] }));
    const handleRemoveDocument = (i) => setClientData(prev => ({ ...prev, documents: prev.documents.filter((_, index) => index !== i) }));
    const handleDocumentChange = (i, key, value) => {
        const docs = [...clientData.documents];
        docs[i][key] = value;
        setClientData(prev => ({ ...prev, documents: docs }));
    };

    const handleAddMedication = () => setClientData(prev => ({ ...prev, medications: [...prev.medications, { name: '', dosage: '', schedule: '', reason: '', instructions: '', medicationType: '', date: '', genericName: '', frequency: '', period: '', note: '' }] }));
    const handleRemoveMedication = (i) => setClientData(prev => ({ ...prev, medications: prev.medications.filter((_, index) => index !== i) }));
    const handleMedicationChange = (i, field, val) => setClientData(prev => {
        const meds = [...prev.medications];
        meds[i][field] = val;
        return { ...prev, medications: meds };
    });

    const handleAddRespParty = () => setClientData(prev => ({ ...prev, respParty: [...prev.respParty, { firstName: '', lastName: '', nickName: '', phone: '' }] }));
    const handleRemoveRespParty = (i) => setClientData(prev => ({ ...prev, respParty: prev.respParty.filter((_, index) => index !== i) }));
    const handleRespPartyChange = (i, key, val) => setClientData(prev => {
        const parties = [...prev.respParty];
        parties[i][key] = val;
        return { ...prev, respParty: parties };
    });

    const handleAddTreatment = () => setTreatmentHistory(prev => [...prev, { date: '', title: '', treatmentName: '', treatedBy: '', description: '' }]);
    const handleRemoveTreatment = (i) => setTreatmentHistory(prev => prev.filter((_, index) => index !== i));
    const handleTreatmentChange = (i, key, val) => {
        const history = [...treatmentHistory];
        history[i][key] = val;
        setTreatmentHistory(history);
    };

    const isCurrentPageValid = () => {
        const current = pages[currentPage];
        if (current === 'medications') return clientData.medications.every(med => med.name.trim() && med.dosage.trim());
        if (current === 'respParty') return clientData.respParty.every(p => p.firstName.trim() && p.phone.trim());
        if (current === 'document') return clientData.documents.every(d => d.title.trim() && d.file instanceof File);
        if (current === 'profile') return !!clientData.gender;
        return true;
    };

    const renderFields = () => {
        const current = pages[currentPage];

        if (current === 'medications') {
            return (
                <div className="flex flex-col gap-4">
                    {clientData.medications.map((med, i) => (
                        <div key={i} className="relative border border-gray-300  p-4 rounded grid grid-cols-2 gap-2">
                            <FormInput label="Medication Name" name="name" value={med.name} onChange={e => handleMedicationChange(i, 'name', e.target.value)} required />
                            <FormInput label="Generic Name" name="genericName" value={med.genericName} onChange={e => handleMedicationChange(i, 'genericName', e.target.value)} />
                            <FormInput label="Dosage" name="dosage" value={med.dosage} onChange={e => handleMedicationChange(i, 'dosage', e.target.value)} required />
                            <FormInput label="Schedule" name="schedule" value={med.schedule} onChange={e => handleMedicationChange(i, 'schedule', e.target.value)} />
                            <FormInput label="Instructions" name="instructions" value={med.instructions} onChange={e => handleMedicationChange(i, 'instructions', e.target.value)} />
                            <MuiSelectInput label="Medication Type" name="medicationType" value={med.medicationType} options={selectOptions.medicationType} onChange={e => handleMedicationChange(i, 'medicationType', e.target.value)} />
                            <FormInput label="Date" name="date" type="date" value={med.date} onChange={e => handleMedicationChange(i, 'date', e.target.value)} />
                            <FormInput label="Frequency" name="frequency" value={med.frequency} onChange={e => handleMedicationChange(i, 'frequency', e.target.value)} />
                            <FormInput label="Period" name="period" value={med.period} onChange={e => handleMedicationChange(i, 'period', e.target.value)} />
                            <FormInput label="Additional Info" name="note" value={med.note} onChange={e => handleMedicationChange(i, 'note', e.target.value)} />
                            <button onClick={() => handleRemoveMedication(i)} className="text-red-500 text-sm absolute top-2 right-2">Remove</button>
                        </div>
                    ))}
                    <button onClick={handleAddMedication} className="self-start px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">+ Add Medication</button>
                </div>
            );
        }

        if (current === 'respParty') {
            return (
                <div className="flex flex-col gap-4">
                    {clientData.respParty.map((party, i) => (
                        <div key={i} className="relative border border-gray-300 p-4 rounded grid grid-cols-2 gap-2">
                            <FormInput label="First Name" name="firstName" value={party.firstName} onChange={e => handleRespPartyChange(i, 'firstName', e.target.value)} required />
                            <FormInput label="Last Name" name="lastName" value={party.lastName} onChange={e => handleRespPartyChange(i, 'lastName', e.target.value)} />
                            <FormInput label="Nick Name" name="nickName" value={party.nickName} onChange={e => handleRespPartyChange(i, 'nickName', e.target.value)} />
                            <FormInput label="Phone" name="phone" value={party.phone} onChange={e => handleRespPartyChange(i, 'phone', e.target.value)} required />
                            <button onClick={() => handleRemoveRespParty(i)} className="text-red-500 text-sm absolute top-2 right-2">Remove</button>
                        </div>
                    ))}
                    <button onClick={handleAddRespParty} className="self-start px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">+ Add Responsible Party</button>
                </div>
            );
        }

        if (current === 'treatment_History') {
            return (
                <div className="flex flex-col gap-4">
                    {treatmentHistory.map((entry, i) => (
                        <div key={i} className="relative border border-gray-300 p-4 rounded grid grid-cols-2 gap-2">
                            <FormInput label="Date" name="date" type="date" value={entry.date} onChange={e => handleTreatmentChange(i, 'date', e.target.value)} />
                            <FormInput label="Title" name="title" value={entry.title} onChange={e => handleTreatmentChange(i, 'title', e.target.value)} />
                            <FormInput label="Treatment Name" name="treatmentName" value={entry.treatmentName} onChange={e => handleTreatmentChange(i, 'treatmentName', e.target.value)} />
                            <FormInput label="Treated By" name="treatedBy" value={entry.treatedBy} onChange={e => handleTreatmentChange(i, 'treatedBy', e.target.value)} />
                            <FormInput label="Description" name="description" value={entry.description} onChange={e => handleTreatmentChange(i, 'description', e.target.value)} />
                            <button onClick={() => handleRemoveTreatment(i)} className="text-red-500 text-sm absolute top-2 right-2">Remove</button>
                        </div>
                    ))}
                    <button onClick={handleAddTreatment} className="self-start px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">+ Add Treatment Entry</button>
                </div>
            );
        }

        if (current === 'document') {
            return (
                <div className="flex flex-col gap-4">
                {clientData.documents.map((doc, i) => (
                    <div key={i} className="border border-gray-300  p-4 rounded relative">
                        <FormInput label="Document Title" name="documentTitle" value={doc.title} onChange={e => handleDocumentChange(i, 'title', e.target.value)} required />
                        <input type="file" onChange={e => handleDocumentChange(i, 'file', e.target.files[0])} className="mt-2" />
                        {doc.file && <p className="text-sm mt-1 text-gray-600">{doc.file.name}</p>}
                        <button onClick={() => handleRemoveDocument(i)} className="text-red-500 text-sm absolute top-2 right-2">Remove</button>
                    </div>
                ))}
                <button onClick={handleAddDocument} className="self-start px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">+ Add Document</button>
                </div>
            );
        }

        return (
            <div className="grid grid-cols-2 gap-4">
                {pageFields[current].map(field => (
                    selectOptions[field] ? (
                        <MuiSelectInput
                            key={field}
                            label={field}
                            name={field}
                            value={clientData[field]}
                            options={selectOptions[field]}
                            onChange={handleChange}
                        />
                    ) : (
                        <FormInput
                            key={field}
                            label={field}
                            name={field}
                            value={clientData[field]}
                            onChange={handleChange}
                            type={field === 'date' ? 'date' : field.toLowerCase().includes('email') ? 'email' : 'text'}
                            required={field === 'gender'}
                        />
                    )
                ))}
            </div>
        );
    };

    return (
        <div className="w-full max-w-[700px] h-[90vh] bg-white rounded shadow-lg mx-auto flex flex-col justify-between overflow-hidden">
            <div className="h-[80%]">
                <div className="bg-gray-100 p-4 border-b border-gray-300">
                    <h2 className="text-lg font-semibold text-gray-800">New Client - {pages[currentPage].toUpperCase()}</h2>
                    <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div style={{ width: `${((currentPage + 1) / pages.length) * 100}%` }} className="h-full bg-blue-500 transition-all duration-300" />
                    </div>
                </div>
                <div className="p-5 h-[90%] flex flex-col gap-5 justify-start overflow-y-auto">
                    {renderFields()}
                </div>
            </div>

            <div className="flex justify-between items-center mt-4 px-5 my-6">
                <button
                    onClick={() => setCurrentPage(p => p - 1)}
                    disabled={currentPage === 0}
                    className={`px-4 py-2 text-sm rounded ${currentPage === 0 ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-blue-500 text-white hover:bg-blue-600'}`}>
                    Previous
                </button>
                <div className="flex gap-3">
                    {currentPage === pages.length - 1 ? (
                        <button
                            onClick={() => onSave({ ...clientData, treatmentHistory })}
                            disabled={!isCurrentPageValid()}
                            className={`px-4 py-2 text-sm rounded ${!isCurrentPageValid() ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-green-600 text-white hover:bg-green-700'}`}>
                            Submit
                        </button>
                    ) : (
                        <>
                            <button
                                onClick={() => setCurrentPage(p => p + 1)}
                                disabled={!isCurrentPageValid()}
                                className={`px-4 py-2 text-sm rounded ${!isCurrentPageValid() ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-blue-500 text-white hover:bg-blue-600'}`}>
                                Next
                            </button>
                            <button
                                onClick={() => setCurrentPage(p => p + 1)}
                                className="px-4 py-2 text-sm rounded bg-yellow-500 text-white hover:bg-yellow-600">
                                Skip
                            </button>
                        </>
                    )}
                    <button onClick={onClose} className="bg-[#cc2b2b] text-sm rounded text-white px-4 py-2 shadow hover:bg-gray-300">Cancel</button>
                </div>
            </div>
        </div>
    );
};

export default NewClientCardPop;
