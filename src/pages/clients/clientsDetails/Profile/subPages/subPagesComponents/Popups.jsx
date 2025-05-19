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


