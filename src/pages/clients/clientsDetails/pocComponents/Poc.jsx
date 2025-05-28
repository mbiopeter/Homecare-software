import ClearIcon from '@mui/icons-material/Clear';
import DeleteIcon from '@mui/icons-material/Delete';

import ThermostatIcon from '@mui/icons-material/Thermostat';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AirIcon from '@mui/icons-material/Air';
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';
import OpacityIcon from '@mui/icons-material/Opacity';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';

import ElderlyIcon from '@mui/icons-material/Elderly';
import ShowerIcon from '@mui/icons-material/Shower';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import HotelIcon from '@mui/icons-material/Hotel';
import WcIcon from '@mui/icons-material/Wc';
import TransferWithinAStationIcon from '@mui/icons-material/TransferWithinAStation';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

import MedicationIcon from '@mui/icons-material/Medication';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PersonIcon from '@mui/icons-material/Person';
import InfoIcon from '@mui/icons-material/Info';

import NotesIcon from '@mui/icons-material/Notes';

import SwapHorizIcon from '@mui/icons-material/SwapHoriz';

import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { useState } from 'react';

export const PocVitals = ({ vitals }) => {
    const items = [
        { label: 'Temperature', value: vitals.temperature, icon: <ThermostatIcon style={{ color: '#3b82f6' }} /> },
        { label: 'Heart Rate', value: vitals.heartRate, icon: <FavoriteIcon style={{ color: '#ef4444' }} /> },
        { label: 'Respiratory Rate', value: vitals.respiratoryRate, icon: <AirIcon style={{ color: '#10b981' }} /> },
        { label: 'Blood Pressure', value: vitals.bloodPressure, icon: <MonitorHeartIcon style={{ color: '#8b5cf6' }} /> },
        { label: 'Oxygen Saturation', value: vitals.oxygenSaturation, icon: <OpacityIcon style={{ color: '#14b8a6' }} /> },
        { label: 'Pain Scale', value: vitals.painScale, icon: <SentimentSatisfiedAltIcon style={{ color: '#facc15' }} /> },
    ];
    
    return (
        <div className="w-full mx-auto ">
            <div className="grid grid-cols-3 gap-4">
            {items.map((item) => (
                <div
                key={item.label}
                className="flex items-center p-4  rounded-xl shadow-md border border-gray-200 hover:shadow-md transition">
                    <div className="mr-4 text-2xl">{item.icon}</div>
                    <div>
                        <div className="text-sm text-gray-500">{item.label}</div>
                        <div className="text-lg font-semibold text-gray-800">{item.value}</div>
                    </div>
                </div>
            ))}
            </div>
        </div>
    );
};

export const PocADLs = ({ adls }) => {
    const items = [
        { label: 'Mobility', value: adls.mobility, icon: <ElderlyIcon style={{ color: '#3b82f6' }} /> },
        { label: 'Bathing', value: adls.bathing, icon: <ShowerIcon style={{ color: '#10b981' }} /> },
        { label: 'Feeding', value: adls.feeding, icon: <RestaurantIcon style={{ color: '#f97316' }} /> },
        { label: 'Dressing', value: adls.dressing, icon: <HotelIcon style={{ color: '#8b5cf6' }} /> },
        { label: 'Toileting', value: adls.toileting, icon: <WcIcon style={{ color: '#14b8a6' }} /> },
        { label: 'Transferring', value: adls.transferring, icon: <TransferWithinAStationIcon style={{ color: '#ef4444' }} /> },
    ];

    return (
        <div className="w-full mx-auto">
            <div className="grid grid-cols-3 gap-4">
                {items.map((item) => {
                    const status = Boolean(item.value);
                    return (
                        <div key={item.label} className="flex items-center justify-between p-4 rounded-xl shadow-md border border-gray-200 hover:shadow-md transition">
                            <div className="flex items-center">
                                <div className="mr-4 text-2xl">{item.icon}</div>
                                <div>
                                    <div className="text-sm text-gray-500">{item.label}</div>
                                    <div className="text-lg font-semibold text-gray-800">
                                        {status ? 'Yes' : 'No'}
                                    </div>
                                </div>
                            </div>
                            <div className="ml-4">
                                {status ? (
                                    <CheckCircleIcon style={{ color: '#22c55e' }} />
                                ) : (
                                    <CancelIcon style={{ color: '#ef4444' }} />
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export const PocMedications = ({ medications = [] }) => {
    return (
        <div className="w-full mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {medications.map((med, index) => (
                    <div key={index} className="flex flex-col p-4 rounded-xl shadow-md border border-gray-200 hover:shadow-md transition space-y-2">
                        <div className="flex items-center text-lg font-semibold text-gray-800">
                            <MedicationIcon style={{ color: '#3b82f6' }} className="mr-2" />
                            {med.name}
                        </div>
                        <div className="text-sm text-gray-500 flex items-center">
                            <InfoIcon className="mr-1" fontSize="small" />
                            {med.type} – {med.reason}
                        </div>
                        <div className="text-sm text-gray-600">
                            <span className="font-medium">Dose:</span> {med.dose}
                        </div>
                        <div className="text-sm text-gray-600">
                            <span className="font-medium">Route:</span> {med.route}
                        </div>
                        <div className="flex justify-between text-sm text-gray-600">
                            <div className="flex items-center">
                                <AccessTimeIcon className="mr-1" fontSize="small" />
                                {med.timeGiven}
                            </div>
                            <div className="flex items-center">
                                <PersonIcon className="mr-1" fontSize="small" />
                                {med.givenBy}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const PocObservations = ({ observation = '' }) => {
    return (
        <div className="w-full mx-auto">
            <div className="p-4 rounded-xl shadow-md border border-gray-200 hover:shadow-md transition bg-white">
                <div className="flex items-center mb-2">
                    <NotesIcon style={{ color: '#6366f1' }} className="mr-2" />
                    <span className="text-lg font-semibold text-gray-800">Observation</span>
                </div>
                <div className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
                    {observation || 'No observations recorded.'}
                </div>
            </div>
        </div>
    );
};

export const PocHandOff = ({ handoffNotes = '' }) => {
    return (
        <div className="w-full mx-auto">
            <div className="p-4 rounded-xl shadow-md border border-gray-200 hover:shadow-md transition bg-white">
            <div className="flex items-center mb-2">
                <SwapHorizIcon style={{ color: '#f59e0b' }} className="mr-2" />
                <span className="text-lg font-semibold text-gray-800">Handoff Notes</span>
            </div>
            <div className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
                {handoffNotes || 'No handoff notes available.'}
            </div>
            </div>
        </div>
    );
};

export const PocIncidents = ({ incidents = [] }) => {
    if (incidents.length === 0) {
        return (
            <div className="w-full mx-auto p-4 rounded-xl shadow-md border border-gray-200 bg-white text-center text-gray-500">
                No incidents reported.
            </div>
        );
    }

    return (
        <div className="w-full mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {incidents.map((incident, index) => (
                    <div key={index} className="p-4 rounded-xl shadow-md border border-gray-200 hover:shadow-md transition bg-white">
                        <div className="flex items-center mb-2 text-lg font-semibold text-red-600">
                            <ReportProblemIcon className="mr-2" />
                            Incident
                        </div>
                        <div className="text-sm text-gray-800 mb-2">{incident.description}</div>
                        <div className="flex text-sm text-gray-600 space-x-4">
                            <div className="flex items-center">
                                <AccessTimeIcon className="mr-1" fontSize="small" />
                                {incident.time}
                            </div>
                            <div className="flex items-center">
                                <PersonIcon className="mr-1" fontSize="small" />
                                {incident.staffNotified}
                            </div>
                            <div className="flex items-center">
                                <LocationOnIcon className="mr-1" fontSize="small" />
                                {incident.location}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const TodaysVital = ({ setShowTodaysVitals, showTodaysVitals }) => {
    const [formData, setFormData] = useState({
        temperature: '',
        heartRate: '',
        respiratoryRate: '',
        bloodPressure: '',
        oxygenSaturation: '',
        painScale: '0/10',
        bloodGlucose: '',
        notes: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
    };
    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showTodaysVitals ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg flex flex-col justify-between transition-all ease-linear duration-300 ${showTodaysVitals ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                <div className='flex flex-col'>
                    <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                        <ClearIcon className='text-white cursor-pointer' onClick={() => setShowTodaysVitals(false)} />
                        <h6 className='text-white text-nowrap'>Create Today's Vitals</h6>
                    </div>
        
                    <form onSubmit={handleSubmit} className='flex flex-col gap-3 w-full h-[90vh] overflow-auto p-4'>
        
                        {[
                            { label: 'Temperature (°C)', name: 'temperature' },
                            { label: 'Heart Rate (bpm)', name: 'heartRate' },
                            { label: 'Respiratory Rate (breaths/min)', name: 'respiratoryRate' },
                            { label: 'Blood Pressure (mmHg)', name: 'bloodPressure' },
                            { label: 'Oxygen Saturation (%)', name: 'oxygenSaturation' },
                            { label: 'Blood Glucose (mg/dL)', name: 'bloodGlucose' }
                        ].map(({ label, name }) => (
                            <div className='flex flex-col gap-1 w-full' key={name}>
                                <label className='text-[14px] text-gray-700'>{label}</label>
                                <input
                                    type="text"
                                    name={name}
                                    value={formData[name]}
                                    onChange={handleChange}
                                    className='text-[14px] text-gray-700 outline-none border border-gray-300 rounded-md p-2 w-full'/>
                            </div>
                        ))}
            
                        {/* Pain Scale */}
                        <div className='flex flex-col gap-1 w-full'>
                            <label className='text-[14px] text-gray-700'>Pain Scale (0-10)</label>
                            <select
                            name="painScale"
                            value={formData.painScale}
                            onChange={handleChange}
                            className='text-[14px] text-gray-700 outline-none border border-gray-300 rounded-md p-2 w-full'
                            >
                            {Array.from({ length: 11 }, (_, i) => (
                                <option key={i} value={`${i}/10`}>{i}/10</option>
                            ))}
                            </select>
                        </div>
            
                        {/* Notes */}
                        <div className='flex flex-col gap-1 w-full'>
                            <label className='text-[14px] text-gray-700'>Additional Notes</label>
                            <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            rows={3}
                            className='text-[14px] text-gray-700 outline-none border border-gray-300 rounded-md p-2 w-full'
                            />
                        </div>
            
                        {/* Submit Button */}
                        <button
                            type="submit"
                            className='mt-2 p-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700'
                        >
                            Submit Vitals
                        </button>
        
                    </form>
                </div>
            </div>
        </div>
    );
};


export const TodaysADLs = ({ setShowTodaysADLs, showTodaysADLs }) => {
    const [formData, setFormData] = useState({
        mobility: false,
        bathing: false,
        feeding: false,
        toileting: false,
        dressing: false,
        continence: false,
        cognitiveStatus: false
    });

    const handleChange = (e) => {
        const { name, checked } = e.target;
        setFormData(prev => ({ ...prev, [name]: checked }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
    };
    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showTodaysADLs ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg flex flex-col justify-between transition-all ease-linear duration-300 ${showTodaysADLs ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
            <div className='flex flex-col'>
                <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                    <ClearIcon className='text-white cursor-pointer' onClick={() => setShowTodaysADLs(false)} />
                    <h6 className='text-white text-nowrap'>Create Today's ADLs</h6>
                </div>
    
                <form onSubmit={handleSubmit} className='flex flex-col  w-full p-4'>
                    <div className='h-[80vh] flex flex-col gap-5'>
                        {[
                            { label: 'Mobility (Independent)', name: 'mobility' },
                            { label: 'Bathing (Independent)', name: 'bathing' },
                            { label: 'Feeding (Independent)', name: 'feeding' },
                            { label: 'Toileting (Independent)', name: 'toileting' },
                            { label: 'Dressing (Independent)', name: 'dressing' },
                            { label: 'Continence (No incontinence)', name: 'continence' },
                            { label: 'Cognitive Status (Alert and Oriented)', name: 'cognitiveStatus' }
                        ].map(({ label, name }) => (
                            <label key={name} className='flex items-center gap-3 text-sm text-gray-700'>
                            <input
                                type="checkbox"
                                name={name}
                                checked={formData[name]}
                                onChange={handleChange}
                                className='w-4 h-4'/>
                                {label}
                            </label>
                        ))}
                    </div>
                    <button
                        type="submit"
                        className='mt-4 p-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 cursor-pointer'>
                        Submit ADLs
                    </button>
                </form>
            </div>
            </div>
        </div>
    )
}

export const TodaysMedications = ({ setShowTodaysMedications, showTodaysMedications }) => {
    const [medications, setMedications] = useState([
        {
            name: '',
            dose: '',
            route: '',
            timeGiven: '',
            givenBy: '',
            type: 'Scheduled'
        }
    ]);

    const handleChange = (index, e) => {
        const { name, value } = e.target;
        setMedications(prev => {
            const updated = [...prev];
            updated[index][name] = value;
            return updated;
        });
    };

    const handleAddMedication = () => {
        setMedications(prev => [
            ...prev,
            {
                name: '',
                dose: '',
                route: '',
                timeGiven: '',
                givenBy: '',
                type: 'Scheduled'
            }
        ]);
    };

    const handleDeleteMedication = (index) => {
        setMedications(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

    };

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showTodaysMedications ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg flex flex-col justify-between transition-all ease-linear duration-300 ${showTodaysMedications ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                <div className='flex flex-col'>
                    <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                        <ClearIcon className='text-white cursor-pointer' onClick={() => setShowTodaysMedications(false)} />
                        <h6 className='text-white text-nowrap'>Create Today's Medications</h6>
                    </div>

                    <form onSubmit={handleSubmit} className='flex flex-col gap-4 p-4 overflow-y-auto'>
                        <div className='flex flex-col gap-4 h-[80vh] overflow-auto'>
                            {medications.map((med, index) => (
                                <fieldset key={index} className='relative border border-gray-300 p-3 rounded-md shadow-sm bg-gray-50 flex flex-col gap-2'>

                                    {medications.length > 1 && (
                                        <DeleteIcon
                                            onClick={() => handleDeleteMedication(index)}
                                            className="absolute top-2 right-2 text-red-500 hover:text-red-600 cursor-pointer"/>
                                    )}

                                    <legend className='text-[14px] px-2 font-[600] text-gray-700'>Medications {index + 1}</legend>

                                    <div className='flex flex-col gap-1'>
                                        <label className='text-sm text-gray-700'>Medication Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={med.name}
                                            onChange={(e) => handleChange(index, e)}
                                            className='p-2 border border-gray-300 outline-blue-500 text-[14px] text-gray700 rounded-md text-sm'
                                            required/>
                                    </div>

                                    <div className='flex flex-col gap-1'>
                                        <label className='text-sm text-gray-700'>Dose</label>
                                        <input
                                            type="text"
                                            name="dose"
                                            value={med.dose}
                                            onChange={(e) => handleChange(index, e)}
                                            className='p-2 border border-gray-300 outline-blue-500 text-[14px] text-gray700 rounded-md text-sm'
                                            required/>
                                    </div>

                                    <div className='flex flex-col gap-1'>
                                        <label className='text-sm text-gray-700'>Route</label>
                                        <select
                                            name="route"
                                            value={med.route}
                                            onChange={(e) => handleChange(index, e)}
                                            className='p-2 border border-gray-300 outline-blue-500 text-[14px] text-gray700 rounded-md text-sm'
                                            required>
                                            <option value="">Select route</option>
                                            <option value="oral">Oral</option>
                                            <option value="iv">IV</option>
                                            <option value="im">IM</option>
                                            <option value="subcutaneous">Subcutaneous</option>
                                        </select>
                                    </div>

                                    <div className='flex flex-col gap-1'>
                                        <label className='text-sm text-gray-700'>Time Given</label>
                                        <input
                                            type="time"
                                            name="timeGiven"
                                            value={med.timeGiven}
                                            onChange={(e) => handleChange(index, e)}
                                            className='p-2 border border-gray-300 outline-blue-500 text-[14px] text-gray700 rounded-md text-sm'
                                            required/>
                                    </div>

                                    <div className='flex flex-col gap-1'>
                                        <label className='text-sm text-gray-700'>Given By (Staff ID)</label>
                                        <input
                                            type="text"
                                            name="givenBy"
                                            value={med.givenBy}
                                            onChange={(e) => handleChange(index, e)}
                                            className='p-2 border border-gray-300 outline-blue-500 text-[14px] text-gray700 rounded-md text-sm'
                                            required/>
                                    </div>

                                    <div className='flex flex-col gap-1'>
                                        <label className='text-sm text-gray-700'>Type</label>
                                        <select
                                            name="type"
                                            value={med.type}
                                            onChange={(e) => handleChange(index, e)}
                                            className='p-2 border border-gray-300 outline-blue-500 text-[14px] text-gray700 rounded-md text-sm'
                                            required>
                                            <option value="Scheduled">Scheduled</option>
                                            <option value="PRN">PRN</option>
                                            <option value="STAT">STAT</option>
                                        </select>
                                    </div>
                                </fieldset>
                            ))}

                            <button
                                type="button"
                                onClick={handleAddMedication}
                                className='p-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700'>
                                Add Another Medication
                            </button>
                        </div>

                        <button
                            type="submit"
                            className='p-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700'>
                            Submit Medications
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export const TodaysObservations = ({ setShowTodaysObservations, showTodaysObservations }) => {
    const [observation, setObservation] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
    };

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showTodaysObservations ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg flex flex-col justify-between transition-all ease-linear duration-300 ${showTodaysObservations ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                <div className='flex flex-col'>
                    <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                        <ClearIcon className='text-white cursor-pointer' onClick={() => setShowTodaysObservations(false)} />
                        <h6 className='text-white text-nowrap'>Create Today's Observations</h6>
                    </div>

                    <form onSubmit={handleSubmit} className='flex flex-col p-4 gap-4 h-full'>
                        <label className='text-sm text-gray-700'>Observation Notes</label>
                        <textarea
                            value={observation}
                            onChange={(e) => setObservation(e.target.value)}
                            rows={8}
                            placeholder="Enter observations here..."
                            className='p-2 border border-gray-300 rounded-md resize-none text-sm outline-blue-500'
                            required/>

                        <button
                            type="submit"
                            className='mt-auto p-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700'>
                            Submit Observation
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};
export const TodaysHandOffNotes = ({ setShowTodaysHandOffNotes, showTodaysHandOffNotes }) => {
    const [handoffNotes, setHandoffNotes] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

    };

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showTodaysHandOffNotes ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg flex flex-col justify-between transition-all ease-linear duration-300 ${showTodaysHandOffNotes ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                <div className='flex flex-col'>
                    <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                        <ClearIcon className='text-white cursor-pointer' onClick={() => setShowTodaysHandOffNotes(false)} />
                        <h6 className='text-white text-nowrap'>Create Today's Handoff Notes</h6>
                    </div>

                    <form onSubmit={handleSubmit} className='flex flex-col p-4 gap-4 h-full'>
                        <label className='text-sm text-gray-700'>Handoff Notes</label>
                        <textarea
                            value={handoffNotes}
                            onChange={(e) => setHandoffNotes(e.target.value)}
                            rows={8}
                            placeholder="e.g. Monitor ankle swelling; continue diuretic therapy..."
                            className='p-2 border border-gray-300 rounded-md resize-none text-sm outline-blue-500'
                            required/>

                        <button
                            type="submit"
                            className='mt-auto p-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700'>
                            Submit Handoff Notes
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export const TodaysIncidents = ({ setShowTodaysIncidents, showTodaysIncidents }) => {
    const [incidents, setIncidents] = useState([
        {
            time: '',
            description: '',
            staffNotified: '',
            location: ''
        }
    ]);

    const handleChange = (index, e) => {
        const { name, value } = e.target;
        setIncidents(prev => {
            const updated = [...prev];
            updated[index][name] = value;
            return updated;
        });
    };

    const handleAddIncident = () => {
        setIncidents(prev => [
            ...prev,
            { time: '', description: '', staffNotified: '', location: '' }
        ]);
    };

    const handleRemoveIncident = (index) => {
        setIncidents(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
    };

    return (
        <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showTodaysIncidents ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className={`h-full bg-white shadow-lg flex flex-col justify-between transition-all ease-linear duration-300 ${showTodaysIncidents ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                <div className='flex flex-col'>
                    <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                        <ClearIcon className='text-white cursor-pointer' onClick={() => setShowTodaysIncidents(false)} />
                        <h6 className='text-white text-nowrap'>Create Today's Incidents</h6>
                    </div>

                    <form onSubmit={handleSubmit} className='flex flex-col p-4 gap-4 h-full'>
                        <div className='flex flex-col gap-4 h-[80vh] overflow-auto'>
                            {incidents.map((incident, index) => (
                                <fieldset key={index} className='border border-gray-300 p-3 rounded-md shadow-sm bg-gray-50 relative flex flex-col gap-2'>
                                    <legend className='text-[14px] px-2 font-[600] text-gray-700'>Incident {index + 1}</legend>
                                    {incidents.length > 1 && (
                                        <DeleteIcon
                                            className="absolute top-2 right-2 text-red-500 hover:text-red-600 cursor-pointer"
                                            onClick={() => handleRemoveIncident(index)}/>
                                    )}
                                    <div className='flex flex-col gap-1'>
                                        <label className='text-sm text-gray-700'>Time</label>
                                        <input
                                            type="time"
                                            name="time"
                                            value={incident.time}
                                            onChange={(e) => handleChange(index, e)}
                                            className='p-2 border border-gray-300 outline-blue-500 text-sm rounded-md'
                                            required/>
                                    </div>

                                    <div className='flex flex-col gap-1'>
                                        <label className='text-sm text-gray-700'>Description</label>
                                        <textarea
                                            name="description"
                                            value={incident.description}
                                            onChange={(e) => handleChange(index, e)}
                                            rows={4}
                                            className='p-2 border border-gray-300 outline-blue-500 text-sm rounded-md resize-none'
                                            placeholder="e.g. Patient experienced dizziness..."
                                            required
                                        />
                                    </div>

                                    <div className='flex flex-col gap-1'>
                                        <label className='text-sm text-gray-700'>Staff Notified (ID)</label>
                                        <input
                                            type="text"
                                            name="staffNotified"
                                            value={incident.staffNotified}
                                            onChange={(e) => handleChange(index, e)}
                                            className='p-2 border border-gray-300 outline-blue-500 text-sm rounded-md'
                                            required
                                        />
                                    </div>

                                    <div className='flex flex-col gap-1'>
                                        <label className='text-sm text-gray-700'>Location</label>
                                        <input
                                            type="text"
                                            name="location"
                                            value={incident.location}
                                            onChange={(e) => handleChange(index, e)}
                                            className='p-2 border border-gray-300 outline-blue-500 text-sm rounded-md'
                                            required
                                        />
                                    </div>
                                </fieldset>
                            ))}
                            <button
                                type="button"
                                onClick={handleAddIncident}
                                className='p-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700'>
                                Add Another Incident
                            </button>
                        </div>

                        <button
                            type="submit"
                            className='p-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700'>
                            Submit Incidents
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};