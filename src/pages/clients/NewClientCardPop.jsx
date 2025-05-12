import React, { useRef, useState } from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

const pages = ['profile', 'respParty','health_History', 'medications', 'vital', 'document'];

const pageFields = {
    profile: ['firstName','middleName', 'lastName', 'nickName', 'status', 'admin', 'gender','dateOfBirth','age','race','occupation','maritalStatus', 'phone', 'email', 'primaryInsuarance', 'policyNumber', 'location', 'exeStatus', 'class', /* 'street', 'city', 'state','zip' */],
    respParty: ['respParty'],
    medications: ['medications'],
    health_History: ['treatmentHistory'],
    vital: ['bloodPressure', 'heartRate', 'temperature', 'pulse', 'weight'],
    document: ['documents']
};

const selectOptions = {
    status: ['Pending', 'Active', 'Assigned', 'Unassigned'],
    gender: ['Male', 'Female', 'Other'],
    race: ['american', 'Asian', 'African', 'white'],
    maritalStatus: ['married', 'single', 'others'],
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
        respParty: [{ firstName: '',middleName:'', lastName: '',powerOfAntony:'',billingContact:'',emergencyContact:'',communicationPreference:'',  phone: '' }],
        documents: [{ title: '', file: null }]
    });

    const [treatmentHistory, setTreatmentHistory] = useState([
        {date: '', title: '', treatmentName: '', treatedBy: '', description: '' }
    ]);
    const [staticTreatmentHistory, setStaticTreatmentHistory] = useState({
        reason:'',
        presentingHealthStatus:''
    })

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

    const [selectedOptions, setSelectedOptions] = useState([]);
    const [selectedEarlyOptions, setSelectedEarlyOptions] = useState([]);
    const handleCheckboxChange = (option) => {
        setSelectedOptions((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };
    const handleCheckboxEarlyChange = (option) => {
        setSelectedEarlyOptions((prevSelected) =>
            prevSelected.includes(option)
                ? prevSelected.filter(item => item !== option)
                : [...prevSelected, option]
        );
    };
    const chronicDiseases = [
        'Anemia','Asthma','Artery Disease','Arthritis, Osteo','Athritis, Rheumatoid','Bronchititis','Cholecystitis','Chronic obstructive','cirhosis','communicable disease','Congestive Heart Failure','Coronary Heart Disease','Emphysema','Glaucoma','Gout','Hemophilia','Hernia','Hypertension','Irritable Bowel Syndrome','Multiple Sclerosis','Osteoporosis','Parkinsons Disease','Psoriasis','Renal Failure','Seizure Disorder','Thyroid Disease','Venous insufficiency','Vision Disturbance','Cancer','Tuberclosis','Recurrent','Stroke','Other:'
    ];
    const[expandChronic, setExpandChronic] = useState(false)
    const[expandEarly, setExpandEaexpandEarly] = useState(false)

    const childHoodIllness = [
        'Measles','Mumps','Rubeils','Chicken pox','Pertusis','Influenza','Ear infection','Throat infection'
    ]

    const renderFields = () => {
        const current = pages[currentPage];

        if (current === 'medications') {
            
            return (
                <div className="flex flex-col gap-4">
                    {clientData.medications.map((med, i) => (
                        <div key={i} className="relative border border-gray-300  p-4 rounded grid grid-cols-2 gap-2">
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
                            <FormInput label="Middle Name" name="middleName" value={party.middleName} onChange={e => handleRespPartyChange(i, 'middleName', e.target.value)} required />
                            <FormInput label="Last Name" name="lastName" value={party.lastName} onChange={e => handleRespPartyChange(i, 'lastName', e.target.value)} />
                            <FormInput label="Nick Name" name="nickName" value={party.nickName} onChange={e => handleRespPartyChange(i, 'nickName', e.target.value)} />
                            <FormInput label="Phone" name="phone" value={party.phone} onChange={e => handleRespPartyChange(i, 'phone', e.target.value)} required />
                            <FormInput label="Power Of Antony" name="powerOfAntony" value={party.powerOfAntony} onChange={e => handleRespPartyChange(i, 'powerOfAntony', e.target.value)}  />
                            <FormInput label="Billing Contact" name="billingContact" value={party.billingContact} onChange={e => handleRespPartyChange(i, 'billingContact', e.target.value)}  />
                            <FormInput label="Emergency Contact" name="emergencyContact" value={party.emergencyContact} onChange={e => handleRespPartyChange(i, 'emergencyContact', e.target.value)}  />
                            <FormInput label="Communication Preference" name="comunicationPreference" value={party.communicationPreference} onChange={e => handleRespPartyChange(i, 'communicationPreference', e.target.value)}  />
                            <button onClick={() => handleRemoveRespParty(i)} className="text-red-500 text-sm absolute top-2 right-2">Remove</button>
                        </div>
                    ))}
                    <button onClick={handleAddRespParty} className="self-start px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">+ Add Responsible Party</button>
                </div>
            );
        }

        if (current === 'health_History') {
            return (
                <div className="flex flex-col gap-4">
                    <FormInput label="Reason For Seaking Home Care" name="date" type="text" value={staticTreatmentHistory.reason}  />
                    <FormInput label="Presenting Health Status" name="date" type="text" value={staticTreatmentHistory.presentingHealthStatus} />
                    <div onClick={() => setExpandChronic(!expandChronic)} className='w-full cursor-pointer  p-2 bg-gray-100 shadow-sm flex items-center border border-gray-200 justify-between'>
                        <span className='text-sm text-gray-700'>Chronic Illnesses(Check all that Apply)</span>
                        {expandChronic ? <RemoveIcon  fontSize='medium' className='text-gray-700'/> :<AddIcon  fontSize='medium' className='text-gray-700'/>}
                    </div>
                    <div className={`${expandChronic ? 'h-[80vh]' : 'h-0 overflow-hidden transition-all ease-linear duration-300'} flex-col gap-2 px-4`}>
                        <div className={` w-[95%] grid grid-cols-2 pt-2 gap-2 `}>
                            {chronicDiseases.map((item,index) => (
                                <div key={index} className='flex flex-row gap-5 wrap'>
                                    <input
                                        type="checkbox"
                                        checked={selectedOptions.includes(item)}
                                        onChange={() => handleCheckboxChange(item)}/>
                                    <span className='text-sm text-gray-700'>{item}</span>
                                </div>
                            ))}
                        </div>
                        <div className='flex flex-row gap-2 py-2 wrap'>
                            <span className='text-sm text-gray-700 font-bold'>Female:</span>
                            {['Dysfunctional Uterine Bleeding','Fibrocystic Breast Disease','Premenstrual Syndrome'].map((item,index) => (
                                <div key={index} className='flex flex-row gap-2 wrap'>
                                    <input
                                        type="checkbox"/>
                                    <span className='text-sm text-gray-700'>{item}</span>
                                </div>
                            ))}
                        </div>
                        <div className='flex flex-row pb-2 gap-5 wrap'>
                            <span className='text-sm text-gray-700 font-bold'>Male:</span>
                            {['Prostrate Disease'].map((item,index) => (
                                <div key={index} className='flex flex-row gap-2 wrap'>
                                    <input
                                        type="checkbox"/>
                                    <span className='text-sm text-gray-700'>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <span className='text-sm  capitalize text-gray-700 border-gray-400'>Alergies to medicine/Food/medical products/others</span>
                    <div className='w-full grid grid-cols-2 gap-0'>
                        <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1  border-t-[2px]'>Allergic To</span>
                        <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1 border-r-[2px] border-t-[2px]'>Type of reaction</span>

                        <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1'></textarea>
                        <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-r-[2px] border-gray-400 p-1'></textarea>

                        <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1'></textarea>
                        <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-r-[2px] border-gray-400 p-1'></textarea>

                        <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1'></textarea>
                        <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-r-[2px] border-gray-400 p-1'></textarea>

                        <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1 '></textarea>
                        <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-r-[2px] border-gray-400 p-1 '></textarea>
                    </div>
                    <span className='text-sm  capitalize text-gray-700 border-gray-400 pt-4'>Past Medical history</span>
                    {treatmentHistory.map((entry, i) => (
                        <div className=' border border-gray-300 rounded '>
                            <div className="relative  p-4 grid grid-cols-2 gap-2">
                                <button onClick={() => handleRemoveTreatment(i)} className="text-red-500  text-sm absolute top-2 right-2">Remove</button>
                                <FormInput label="Date" name="date" type="date" value={entry.date} onChange={e => handleTreatmentChange(i, 'date', e.target.value)} />
                                <FormInput label="Title" name="title" value={entry.title} onChange={e => handleTreatmentChange(i, 'title', e.target.value)} />
                                <FormInput label="Treatment Name" name="treatmentName" value={entry.treatmentName} onChange={e => handleTreatmentChange(i, 'treatmentName', e.target.value)} />
                                <FormInput label="Treated By" name="treatedBy" value={entry.treatedBy} onChange={e => handleTreatmentChange(i, 'treatedBy', e.target.value)} />
                                <FormInput label="Description" name="description" value={entry.description} onChange={e => handleTreatmentChange(i, 'description', e.target.value)} />
                                
                            </div>
                        </div>
                    ))}
                    <button onClick={handleAddTreatment} className="self-start px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">+ Add Health History</button>
                    <div onClick={() => setExpandEaexpandEarly(!expandEarly)} className='w-full cursor-pointer  p-2 bg-gray-100 shadow-sm flex items-center border border-gray-200 justify-between'>
                        <span className='text-sm text-gray-700'>Childhood illnesses(Check all that appy)</span>
                        {expandEarly ? <RemoveIcon  fontSize='medium' className='text-gray-700'/> :<AddIcon  fontSize='medium' className='text-gray-700'/>}
                    </div>
                    <div className={`${expandEarly ? 'h-[25vh]' : 'h-0 overflow-hidden'} w-[95%] grid grid-cols-2 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                        {childHoodIllness.map((item,index) => (
                            <div key={index} className='flex flex-row gap-5 items-center wrap'>
                                <input
                                    type="checkbox"
                                    checked={selectedEarlyOptions.includes(item)}
                                    onChange={() => handleCheckboxEarlyChange(item)}/>
                                <span className='text-sm text-gray-700'>{item}</span>
                            </div>
                        ))}
                    </div>

                    
                    <span className='text-sm  capitalize text-gray-700 border-gray-400'>Major Health History</span>
                    <div className='w-full grid grid-cols-4 gap-0'>
                        <span className=''></span>
                        <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1  border-t-[2px]  border-l-[2px]'>Name and Type</span>
                        <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1  border-t-[2px]'>Date/year</span>
                        <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1 border-r-[2px] border-t-[2px]'>Resedual Problems</span>

                        <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1  border-t-[2px]  border-l-[2px]'>Previous medical condition or problem</span>
                        <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1'></textarea>
                        <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1'></textarea>
                        <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-r-[2px] border-gray-400 p-1'></textarea>

                        <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1 border-l-[2px]'>Acidents/ injuries</span>
                        <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1'></textarea>
                        <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1'></textarea>
                        <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-r-[2px] border-gray-400 p-1'></textarea>

                        <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1 border-l-[2px]'>Previous Hospitalization</span>
                        <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1'></textarea>
                        <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1'></textarea>
                        <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-r-[2px] border-gray-400 p-1'></textarea>

                        <span className='text-[12px] font-bold capitalize text-gray-700 border border-gray-400 p-1 border-l-[2px] '>Sugeries</span>
                        <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1 '></textarea>
                        <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-gray-400 p-1 '></textarea>
                        <textarea className='w-full h-full text-[12px] text-gray-700 resize-none outline-none border border-r-[2px] border-gray-400 p-1 '></textarea>
                    </div>
                    <span className='text-sm  capitalize text-gray-700 border-gray-400'>Immunisations Records</span>
                    <div className='w-full flex flex-col'>
                        <div className='grid grid-cols-2 gap-2 border border-gray-400 '>
                            <span className='text-sm text-gray-700 font-bold border-r border-r-gray-400 p-2'>Immunization</span>
                            <span className='text-sm text-gray-700 font-bold p-2'>Date/s</span>
                        </div>
                        {['Diphtheria','Pertusis','Tetanus','Inactivated poliomyclitis(IPV)','Haemophilus influenza type b (Hib)','Hepatitis B','Meningococcal conjugate vaccine (MCV)','Pneumococcal','Measles, mumps, rubella (MMR)', 'Varicella', 'Influenza vaccine', 'Hepatitis A','Human papillomavirus(HPV)'].map((item,index) => (
                            <div key={index} className='grid grid-cols-2 gap-2 border border-gray-400  h-20'>
                                <span className='text-sm text-gray-700 font-normal border-r border-r-gray-400 p-2'>{item}</span>
                                <textarea className='w-full py-2 resize-none border-none text-[15px] text-gray-700 outline-none' type="text" />
                            </div>
                        ))}
                    </div>
                    <span className='text-sm  capitalize text-gray-700 border-gray-400'>Last Examination</span>
                    <div className='w-full flex flex-col'>
                        <div className='grid grid-cols-3 gap-2 border border-gray-400 '>
                            <span className='text-sm text-gray-700 font-bold border-r border-r-gray-400 p-2'>Last examinations</span>
                            <span className='text-sm text-gray-700 font-bold p-2 border-r border-r-gray-400'>Date/s</span>
                            <span className='text-sm text-gray-700 font-bold p-2'>Outcome</span>
                        </div>
                        {['Last Physical','Last Vision','Last Dental','other(describe)'].map((item,index) => (
                            <div key={index} className='grid grid-cols-3 gap-2 border border-gray-400  h-20'>
                                <span className='text-sm text-gray-700 font-normal border-r border-r-gray-400 p-2'>{item}</span>
                                <div className='border-r border-r-gray-400'>
                                    <textarea className='w-full py-2 resize-none border-none text-[15px] text-gray-700 outline-none ' type="text" />
                                </div>
                                <textarea className='w-full py-2 resize-none border-none text-[15px] text-gray-700 outline-none' type="text" />
                            </div>
                        ))}
                        <div className='grid grid-cols-1 gap-2 border border-gray-400  h-10'>
                            <span className='text-sm text-gray-700 font-bold bg-gray-300 border-r border-r-gray-400 p-2'>Women Only</span>
                        </div>
                        {['Last Mestrual Period (LMP)','Last Pregnancy','Last Pap Smear'].map((item,index) => (
                            <div key={index} className='grid grid-cols-3 gap-2 border border-gray-400  h-20'>
                                <span className='text-sm text-gray-700 font-normal border-r border-r-gray-400 p-2'>{item}</span>
                                <div className='border-r border-r-gray-400'>
                                    <textarea className='w-full py-2 resize-none border-none text-[15px] text-gray-700 outline-none ' type="text" />
                                </div>
                                <textarea className='w-full py-2 resize-none border-none text-[15px] text-gray-700 outline-none' type="text" />
                            </div>
                        ))}
                    </div>
                    <span className='text-sm  capitalize text-gray-700 border-gray-400'><span className='font-bold'>Family history</span> (Indicate age and current health. If deceased, indicate age and couse of death.)</span>
                    <div className='w-full flex flex-col'>
                        <div className='grid grid-cols-3 gap-2 border border-gray-400 '>
                            <span className='text-sm text-gray-700 font-bold border-r border-r-gray-400 p-2'>Persona</span>
                            <span className='text-sm text-gray-700 font-bold p-2  border-r border-r-gray-400'>Age</span>
                            <span className='text-sm text-gray-700 font-bold p-2'>
                                Current Health<br/>
                                A&W = alive and well        Deceased<br />
                                Chronic Problem(describe)   UmK = Unknown
                                </span>
                        </div>
                        {['Mother','Father','Maternal Grandmother','Marternal GrandFather','Paternal Grandmother','Paternal Grandmother','Maternal Aunts/Uncles','Paternal Aunts/Uncles','Sister 1', 'Sister 2','Sister 3', 'Brother 1', 'Brother 2','Brother 3'].map((item,index) => (
                            <div key={index} className='grid grid-cols-3 gap-2 border border-gray-400  h-20'>
                                <span className='text-sm text-gray-700 font-normal border-r border-r-gray-400 p-2'>{item}</span>
                                <div className='border-r border-r-gray-400'>
                                    <textarea className='w-full py-2 resize-none border-none text-[15px] text-gray-700 outline-none ' type="text" />
                                </div>
                                
                                <textarea className='w-full py-2 resize-none border-none text-[15px] text-gray-700 outline-none' type="text" />
                            </div>
                        ))}
                    </div>
                    <div className='border flex flex-col gap-2 border-gray-400 rounded p-2'>
                        <span className='text-sm font-bold -p-l-1 capitalize text-gray-700 border-gray-400'>Personal and Phychological History</span>
                        <FormInput label="Family/ Social Relationships (significant others)" />
                        <span className='text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>Personal and Phychological History</span>
                        <textarea className='w-full py-2 border border-gray-300 p-2 resize-none  text-[15px] text-gray-700 outline-none' type="text" />
                        <span className='text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>Funtional Ability (indicates ability to indipendently perform following self care activities)</span>
                        <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                            {['Dressing','Toiletting','Bathing','Eating','Ambulating','Shopping','Cooking','HouseKeeping'].map((item,index) => (
                                <div key={index} className='flex flex-row gap-5 items-center wrap'>
                                    <input
                                        type="checkbox"/>
                                    <span className='text-sm text-gray-700'>{item}</span>
                                </div>
                            ))}
                        </div>
                        <FormInput label="If unable Indicate" />
                        <span className='text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>Mental Health</span>
                        <textarea className='w-full py-2 border border-gray-300 p-2 resize-none  text-[15px] text-gray-700 outline-none' type="text" />
                        <span className='text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>Personal Habits</span>
                        <div className='flex flex-row justify-between'>
                            <div className='pt-3 flex-row justify-center wrap gap-2 item-center'>
                                <input type="checkbox" />
                                <span className='pl-2 text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>
                                Tobacco/marijuana use
                                </span>
                            </div>
                            <div className='flex pl-2 flex-row wrap gap-2 item-center '>
                                <label className='text-sm text-gray-700'>
                                Packs Per Day
                                <input
                                    type="number"
                                    className='block w-full border rounded border-gray-300 p-1 text-sm text-gray-700 outline-none'
                                    placeholder="0"
                                />
                                </label>
                            </div>
                            <div className='flex pl-2 flex-row wrap gap-2 item-center '>
                                <label className='text-sm text-gray-700'>
                                Years Smoked
                                <input
                                    type="number"
                                    className='block w-full border border-gray-300 rounded p-1 text-sm text-gray-700  outline-none'
                                    placeholder="0"
                                />
                                </label>
                            </div>
                        </div>
                        <div className='flex flex-row gap-15'>
                            <div className=' pt-3  flex-row  gap-2 item-center'>
                                <input type="checkbox" />
                                <span className='pl-2 text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>
                                Alcohol intake
                                </span>
                            </div>
                            <div className='flex pl-2 flex-row wrap gap-2 item-center '>
                                <label className='text-sm text-gray-700'>
                                Drinks per day
                                <input
                                    type="number"
                                    className='block w-full border border-gray-300 rounded p-1 text-sm text-gray-700  outline-none'
                                    placeholder="0"
                                />
                                </label>
                            </div>
                        </div>
                        <div className='flex flex-row gap-15'>
                            <div className=' pt-3  flex-row  gap-2 item-center'>
                                <input type="checkbox" />
                                <span className='pl-2 text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>
                                Recreational drug use:
                                </span>
                            </div>
                            <div className='flex pl-2 flex-row wrap gap-2 item-center '>
                                <label className='text-sm text-gray-700'>
                                Describe
                                <input
                                    type="text"
                                    className='block w-full border border-gray-300 rounded p-1 text-sm text-gray-700  outline-none'
                                />
                                </label>
                            </div>
                        </div>
                        <div className='flex flex-row gap-15'>
                            <div className=' pt-3  flex-row  gap-2 item-center'>
                                <input type="checkbox" />
                                <span className='pl-2 text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>
                                Deny use of any above
                                </span>
                            </div>
                        </div>
                        <span className='text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>Health Promotion</span>
                        <div className='flex flex-col gap-4 pt-4 h-auto '>
                            <FormInput label="Excersice (type/frequency):" name="alery"  />
                            <FormInput label="Self-examination (type/frequency):" name="alery"  />
                            <FormInput label="Oral hygine practice (frequency of brushing/flossing)" name="alery"  />
                        </div>
                        <span className='text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>Date of last screening examination (blood pressure, prostrate,breat,glucose)</span>
                        <textarea className='w-full py-2 border border-gray-300 p-2 resize-none  text-[15px] text-gray-700 outline-none' type="text" />
                        <span className='text-sm -p-l-1 capitalize text-gray-700 border-gray-400'>Environment (iclude living and work enviroment)</span>
                        <textarea className='w-full py-2 border border-gray-300 p-2 resize-none  text-[15px] text-gray-700 outline-none' type="text" />

                        <span className='text-sm  capitalize text-gray-700 border-gray-400'>Review of Sytem (Check all that apply and comment below)</span>
                        <span className='text-sm  capitalize text-gray-700 border-gray-400'>General Sytems:</span>

                        <div className={`h-auto w-full grid grid-cols-2 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                            {['Pain','Fatique','Weakness','Fever','Problems Sleeping','Unexplained changes in weight','Dryness of skin or Hair','Intolerance of Heat/Cold','Excessive Thirst','Denies all the above'].map((item,index) => (
                                <div key={index} className='flex flex-row gap-5 items-center wrap'>
                                    <input
                                        type="checkbox"/>
                                    <span className='text-sm text-gray-700'>{item}</span>
                                </div>
                            ))}
                        </div>
                        <FormInput label="Comment" name="comment"  /><br />
                        <span className='text-sm  capitalize text-gray-700 border-gray-400'>Integumentary System:</span>
                        <div className={`h-auto w-full grid grid-cols-2 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                            {['Changes in skin Color/texture','Excessive bruising','Itching','Skin lesions','Sores that do not heal','changes in mole','Recent hair loss','changes in nails or hair texture','Do you see sunscreen?','How much sun exposure do you experience?','Excessive diaphoresis','Areas of breakdown','denies all of the above'].map((item,index) => (
                                <div key={index} className='flex flex-row gap-5 items-center wrap'>
                                    <input
                                        type="checkbox"/>
                                    <span className='text-sm text-gray-700'>{item}</span>
                                </div>
                            ))}
                        </div>
                        <FormInput label="Comment" name="comment"  /><br />
                        <span className='text-sm  capitalize text-gray-700 border-gray-400'>Eyes:</span>
                        <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                            {['Changes in vision','Discharge','Excessive tearing','Eye pain','Sensitivity to light','Flashing lights','Halos around lights','Difficulty reading','Do you wear corrective lenses?','Contact lenses','Eye glasses','Denies all above'].map((item,index) => (
                                <div key={index} className='flex flex-row gap-5 items-center wrap'>
                                    <input
                                        type="checkbox"/>
                                    <span className='text-sm text-gray-700'>{item}</span>
                                </div>
                            ))}
                        </div>
                        <FormInput label="Comment" name="comment"  /><br />
                        <span className='text-sm  capitalize text-gray-700 border-gray-400'>Nose, Nasopharynx, Sinuses</span>
                        <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                            {['Changes in vision','Discharge','Excessive tearing','Eye pain','Sensitivity to light','Flashing lights','Halos around lights','Difficulty reading','Do you wear corrective lenses?','Contact lenses','Eye glasses','Denies all above'].map((item,index) => (
                                <div key={index} className='flex flex-row gap-5 items-center wrap'>
                                    <input
                                        type="checkbox"/>
                                    <span className='text-sm text-gray-700'>{item}</span>
                                </div>
                            ))}
                        </div>
                        <FormInput label="Comment" name="comment"  /><br />

                        <span className='text-sm capitalize text-gray-700 border-gray-400'>Nose, Nasopharynx, Sinuses</span>
                        <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                            {['Nasal discharge','Frequent nosebleeds','Sneezing','Nasal obstruction','Sinus pain','Postnasal drip','Change in smell','Snoring','Denies all of the above'].map((item,index) => (
                                <div key={index} className='flex flex-row gap-5 items-center wrap'>
                                    <input type="checkbox"/>
                                    <span className='text-sm text-gray-700'>{item}</span>
                                </div>
                            ))}
                        </div>
                        <FormInput label="Comment" name="comment_nose"  /><br />

                        <span className='text-sm capitalize text-gray-700 border-gray-400'>Mouth/Oropharynx</span>
                        <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                            {['Sore throat','Sore in mouth','Bleeding gums','Change in taste','Trouble chewing','Trouble swallowing','Dental prosthesis','Change in voice','Denies all of the above'].map((item,index) => (
                                <div key={index} className='flex flex-row gap-5 items-center wrap'>
                                    <input type="checkbox"/>
                                    <span className='text-sm text-gray-700'>{item}</span>
                                </div>
                            ))}
                        </div>
                        <FormInput label="Comment" name="comment_mouth"  /><br />

                        <span className='text-sm capitalize text-gray-700 border-gray-400'>Neck</span>
                        <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                            {['Lymph node enlargement','Swelling or mass in neck','Neck pain','Neck stiffness','Denies all of the above'].map((item,index) => (
                                <div key={index} className='flex flex-row gap-5 items-center wrap'>
                                    <input type="checkbox"/>
                                    <span className='text-sm text-gray-700'>{item}</span>
                                </div>
                            ))}
                        </div>
                        <FormInput label="Comment" name="comment_neck"  /><br />

                        <span className='text-sm capitalize text-gray-700 border-gray-400'>Breasts</span>
                        <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                            {['Pain','Swelling','Lumps or masses','Change in appearance','Nipple discharge','Denies all of the above'].map((item,index) => (
                                <div key={index} className='flex flex-row gap-5 items-center wrap'>
                                    <input type="checkbox"/>
                                    <span className='text-sm text-gray-700'>{item}</span>
                                </div>
                            ))}
                        </div>
                        <FormInput label="Comment" name="comment_breasts"  /><br />

                        <span className='text-sm capitalize text-gray-700 border-gray-400'>Respiratory System</span>
                        <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                            {['Frequent colds','Shortness of breath','Wheezing','Pain with breathing','Cough','Coughing up blood','Night sweats','Home Oxygen','Exposure to noxious fumes','Sputum Production (Color, Consistency, Amount)','Denies all of the above'].map((item,index) => (
                                <div key={index} className='flex flex-row gap-5 items-center wrap'>
                                    <input type="checkbox"/>
                                    <span className='text-sm text-gray-700'>{item}</span>
                                </div>
                            ))}
                        </div>
                        <FormInput label="Comment" name="comment_respiratory"  /><br />

                        <span className='text-sm capitalize text-gray-700 border-gray-400'>Cardiovascular System</span>
                        <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                            {[
                                'Chest pain','Palpitations','Dyspnea','Dyspnea during sleep','Edema','Coldness to extremities',
                                'Discoloration','Varicose veins','Leg pain with activity','Paresthesia','Hypertension','Heart Conditions',
                                'Phlebitis','Rheumatic fever','Denies all of the above'
                            ].map((item,index) => (
                                <div key={index} className='flex flex-row gap-5 items-center wrap'>
                                    <input type="checkbox"/>
                                    <span className='text-sm text-gray-700'>{item}</span>
                                </div>
                            ))}
                        </div>
                        <FormInput label="Comment" name="comment_cardiovascular"  /><br />

                        <span className='text-sm capitalize text-gray-700 border-gray-400'>Gastrointestinal System</span>
                        <div className={`h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300`}>
                            {[
                                'Pain','Heartburn','Nausea/vomiting','Vomiting blood','Jaundice','Change in appetite',
                                'Diarrhea','Constipation','Flatus','Change in bowel habits','Hemorrhoids','Denies all of the above'
                            ].map((item,index) => (
                                <div key={index} className='flex flex-row gap-5 items-center wrap'>
                                    <input type="checkbox"/>
                                    <span className='text-sm text-gray-700'>{item}</span>
                                </div>
                            ))}
                        </div>
                        <FormInput label="Comment" name="comment_gastrointestinal"  /><br />

                        <span className='text-sm capitalize text-gray-700 border-gray-400'>Urinary System</span>
                        <div className='h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300'>
                            {['Hesitancy','Frequency','Change in stream','Nocturia','Pain/burning with urination','Flank pain','Blood in urine','Excessive urinary volume','Decreased urinary volume','Denies all of the above'].map((item,index) => (
                                <div key={index} className='flex flex-row gap-5 items-center wrap'>
                                    <input type="checkbox"/>
                                    <span className='text-sm text-gray-700'>{item}</span>
                                </div>
                            ))}
                        </div>
                        <FormInput label="Comment" name="comment"  /><br />

                        <span className='text-sm capitalize text-gray-700 border-gray-400'>Musculoskeletal System</span>
                        <div className='h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300'>
                            {['Muscle pain','Weakness','Joint swelling','Joint pain','Stiffness','Limitations in range of motion','Limitations in mobility','Back pain','Tendon, ligament, muscle pain or stain','Denies all of the above'].map((item,index) => (
                                <div key={index} className='flex flex-row gap-5 items-center wrap'>
                                    <input type="checkbox"/>
                                    <span className='text-sm text-gray-700'>{item}</span>
                                </div>
                            ))}
                        </div>
                        <FormInput label="Comment" name="comment"  /><br />
                
                        <span className='text-sm capitalize text-gray-700 border-gray-400'>Neurologic System</span>
                        <div className='h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300'>
                            {[
                                'Pain','Seizures','Fainting','Changes in cognition','Changes in memory','Problems with coordination/movement','Tremor','Spasms',
                                'Changes in sensation','Dizziness or blackouts','Tingling/numbness/weakness','Headaches',
                                'History of stroke, residual effects, paralysis','Changes in vision','Head injury','Denies all of the above'
                            ].map((item,index) => (
                                <div key={index} className='flex flex-row gap-5 items-center wrap'>
                                    <input type="checkbox"/>
                                    <span className='text-sm text-gray-700'>{item}</span>
                                </div>
                            ))}
                        </div>
                        <FormInput label="Comment" name="comment"  /><br />

                        <span className='text-sm capitalize text-gray-700 border-gray-400'>Reproductive System</span>
                        <div className='h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300'>
                            {['Lesions','Discharge','Pain or masses','Denies all of the above'].map((item,index) => (
                                <div key={index} className='flex flex-row gap-5 items-center wrap'>
                                    <input type="checkbox"/>
                                    <span className='text-sm text-gray-700'>{item}</span>
                                </div>
                            ))}
                        </div>
                        <FormInput label="Comment" name="comment"  /><br />

                        <span className='text-sm capitalize text-gray-700 border-gray-400'>Females</span>
                        <div className='h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300'>
                            {['Pain during menses','Heavy bleeding or prolonged menses','No menses'].map((item,index) => (
                                <div key={index} className='flex flex-row gap-5 items-center wrap'>
                                    <input type="checkbox"/>
                                    <span className='text-sm text-gray-700'>{item}</span>
                                </div>
                            ))}
                        </div>
                        <FormInput label="Comment" name="comment"  /><br />

                        <span className='text-sm capitalize text-gray-700 border-gray-400'>Sexual Activity</span>
                        <div className='grid grid-cols-1'>
                            <FormInput label="Are your currently involved in sexual relationship(s)?" name="comment"  /><br />
                            <FormInput label="If yes, what is the nature of relationship(s)?" name="comment"  /><br />
                            <FormInput label="Number of sexula partners in the last 3 months?" name="comment"  /><br />
                            <FormInput label="Do you protect your self from sexual transmitted deseases (STD)?" name="comment"  /><br />
                            <FormInput label="If yes, method(s) used?" name="comment"  /><br />
                            <FormInput label="Do you use birth control?" name="comment"  /><br />
                            <FormInput label="If yes, method(s) used?" name="comment"  /><br />
                        </div>

                        <span className='text-sm capitalize text-gray-700 border-gray-400'>Problems with Sexual Activity</span>
                        <div className='h-auto w-full grid grid-cols-3 px-4 pt-2 gap-2 transition-all ease-linear duration-300'>
                            {['Painful intercourse','Change in sex drive','Infertility','Impotence','Denies all of the above'].map((item,index) => (
                                <div key={index} className='flex flex-row gap-5 items-center wrap'>
                                    <input type="checkbox"/>
                                    <span className='text-sm text-gray-700'>{item}</span>
                                </div>
                            ))}
                        </div>
                        <FormInput label="Comment" name="comment"  /><br />

                    </div>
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
            <>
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
                            /* 'street', 'city', 'state','zip' */
                        )
                    ))}
                </div>
                {current === 'profile' && (
                    <fieldset className='grid grid-cols-2 p-4 gap-4 border border border-gray-400 rounded'>
                        <legend className='text-[12px] font-[600] capitalize text-gray-700 px-1'>Address</legend>
                        <FormInput label='Street' />
                        <FormInput label='City' />
                        <FormInput label='State' />
                        <FormInput label='Zip' />
                    </fieldset>
                )}
            </>
        );
    };

    return (
        <div className="w-full max-w-[700px] h-full bg-white rounded shadow-lg mx-auto flex flex-col justify-between overflow-hidden">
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
