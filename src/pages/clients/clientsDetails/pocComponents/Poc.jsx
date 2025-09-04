import ClearIcon from '@mui/icons-material/Clear';
import DeleteIcon from '@mui/icons-material/Delete';
import CircularProgress from '@mui/material/CircularProgress';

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
import PsychologyIcon from '@mui/icons-material/Psychology';
import WcIcon from '@mui/icons-material/Wc';
import TransferWithinAStationIcon from '@mui/icons-material/TransferWithinAStation';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

import MedicationIcon from '@mui/icons-material/Medication';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PersonIcon from '@mui/icons-material/Person';
import InfoIcon from '@mui/icons-material/Info';


import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import NotesIcon from '@mui/icons-material/Notes';
import RecordVoiceOverIcon from '@mui/icons-material/RecordVoiceOver';
import PeopleIcon from '@mui/icons-material/People';
import CallIcon from '@mui/icons-material/Call';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';

import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { useState, useEffect } from 'react';
import { ToastModal } from '../../../../components/ToastModal';
import axios from 'axios';
import { useParams } from 'react-router-dom';

export const PocVitals = ({ vitals }) => {
    const items = [
        { label: 'Temperature', value: vitals.temperature, icon: <ThermostatIcon style={{ color: '#3b82f6' }} /> },
        { label: 'Heart Rate', value: vitals.heartRate, icon: <FavoriteIcon style={{ color: '#ef4444' }} /> },
        { label: 'Respiratory Rate', value: vitals.respiratoryRate, icon: <AirIcon style={{ color: '#10b981' }} /> },
        { label: 'Blood Pressure', value: vitals.bloodPressure, icon: <MonitorHeartIcon style={{ color: '#8b5cf6' }} /> },
        { label: 'Oxygen Saturation', value: vitals.oxygenSaturation, icon: <OpacityIcon style={{ color: '#14b8a6' }} /> },
        { label: 'Pain Scale', value: vitals.painScale, icon: <SentimentSatisfiedAltIcon style={{ color: '#facc15' }} /> },
    ];

    if (!vitals || Object.keys(vitals).length === 0) {
        return (
            <div className="w-full mx-auto p-4 rounded-xl shadow-md border border-gray-200 bg-white text-center text-gray-500">
                No vitals registered.
            </div>
        );
    }
    
    return (
        <div className="w-full mx-auto ">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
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

export const PocMedications = ({ selectedDateStr, handleAdministerMedication }) => {
    const [medicationsData, setMedicationsData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const { clientId } = useParams();

    const handleFetchClientMedications = async (id) => {
        try {
            setIsLoading(true);
            const response = await axios.get(`https://api.clockincare.com/CurrentClientMedication/ByPath/${id}/Size1/list?path=Client.clientId`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            setMedicationsData(response.data);
            console.log('client medications', JSON.stringify(response.data, null, 4));
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (clientId) {
            handleFetchClientMedications(clientId);
        }
    }, [clientId]);

    const filteredMedications = Array.isArray(medicationsData)
    ? medicationsData.filter(med => {
        const nextTime = new Date(med.nextTimeTimeToBeGiven);
        const selectedDate = new Date(selectedDateStr);

        return med.isActive &&
            med.enterPrescription &&
            nextTime.getFullYear() === selectedDate.getFullYear() &&
            nextTime.getMonth() === selectedDate.getMonth() &&
            nextTime.getDate() === selectedDate.getDate();
        })
    : [];

    if (isLoading) {
        return (
            <div className="w-full mx-auto p-4 rounded-xl shadow-md border border-gray-200 bg-white text-center text-gray-500">
                Loading medications...
            </div>
        );
    }

    if (filteredMedications.length === 0) {
        return (
            <div className="w-full mx-auto p-4 rounded-xl shadow-md border border-gray-200 bg-white text-center text-gray-500">
                No active medications with a prescription found for the selected date.
            </div>
        );
    }

    return (
        <div className="w-full mx-auto">
            <div className='flex flex-row flex-wrap gap-5 items-center pb-5'>
                <div className='flex flex-row gap-2 items-center'>
                    <div className='w-5 h-5 rounded-md bg-green-300'></div>
                    <span className='text-gray-700 font-normal text-[16px] capitalize'>administered</span>
                </div>
                <div className='flex flex-row gap-2 items-center'>
                    <div className='w-5 h-5 rounded-md bg-yellow-400'></div>
                    <span className='text-gray-700 font-normal text-[16px] capitalize'>waiting</span>
                </div>
                <div className='flex flex-row gap-2 items-center'>
                    <div className='w-5 h-5 rounded-md bg-red-300'></div>
                    <span className='text-gray-700 font-normal text-[16px] capitalize'>overdued</span>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredMedications.map((med, index) => {
                    const status = 'waiting';
                    const cardColor = status === 'administered' ? 'bg-green-300' : status === 'waiting' ? 'bg-yellow-400' : 'bg-red-300';
                    return (
                        <div onClick={() => handleAdministerMedication(med)} key={index} className={`${cardColor} flex flex-col p-4 rounded-xl shadow-md border border-gray-200 hover:shadow-md transition space-y-2 cursor-pointer`}>
                            <div className="flex items-center text-lg font-semibold text-gray-800">
                                <MedicationIcon style={{ color: '#3b82f6' }} className="mr-2" />
                                {med.medicationName}
                            </div>
                            <div className="text-sm text-gray-500 flex items-center">
                                <InfoIcon className="mr-1" fontSize="small" />
                                {med.genericName || 'N/A'} – {med.sideEffect || 'N/A'}
                            </div>
                            <div className="text-sm text-gray-600">
                                <span className="font-medium">Dose:</span> {med.dosageValue} {med.dosageUnit}
                            </div>
                            <div className="text-sm text-gray-600">
                                <span className="font-medium">Route:</span> {med.route}
                            </div>
                            <div className="flex justify-between text-sm text-gray-600">
                                <div className="flex items-center">
                                    <AccessTimeIcon className="mr-1" fontSize="small" />
                                    {med.time}
                                </div>
                                <div className="flex items-center">
                                    <PersonIcon className="mr-1" fontSize="small" />
                                    {med.createdBy}
                                </div>
                            </div>
                        </div>
                    );
                })}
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


export const PocHandOff = ({handoffNotes = [], generalNotes = [], patientRequestNotes = [], familyInputNotes = [], callLogNotes = [], healthConcernNotes = [],}) => {
    const noteSections = [
        {
            label: 'Handoff Notes',
            content: handoffNotes,
            icon: <SwapHorizIcon style={{ color: '#f59e0b' }} className="mr-2" />,
        },
        {
            label: 'General Notes from Staff',
            content: generalNotes,
            icon: <NotesIcon style={{ color: '#3b82f6' }} className="mr-2" />,
        },
        {
            label: 'Patient Request Notes',
            content: patientRequestNotes,
            icon: <RecordVoiceOverIcon style={{ color: '#10b981' }} className="mr-2" />,
        },
        {
            label: 'Family Member Input Notes',
            content: familyInputNotes,
            icon: <PeopleIcon style={{ color: '#6366f1' }} className="mr-2" />,
        },
        {
            label: 'Call Log Documentation Notes',
            content: callLogNotes,
            icon: <CallIcon style={{ color: '#ec4899' }} className="mr-2" />,
        },
        {
            label: 'Health Concern Notes',
            content: healthConcernNotes,
            icon: <LocalHospitalIcon style={{ color: '#ef4444' }} className="mr-2" />,
        },
    ];

    return (
        <div className="w-full mx-auto">
            <div className="p-4 rounded-xl shadow-md border border-gray-200 bg-white space-y-4">
                {noteSections.map(({ label, content, icon }) => (
                    <div key={label} className="p-3 rounded-lg border border-gray-100 bg-gray-50 shadow-sm hover:shadow-md transition">
                        <div className="flex items-center mb-2">
                            {icon}
                            <span className="text-sm font-semibold text-gray-800">{label}</span>
                        </div>
        
                        {Array.isArray(content) && content.length > 0 ? (
                            <ul className="list-disc list-inside space-y-1 pl-4 text-sm text-gray-700">
                            {content.map((note, idx) => (
                                <li key={idx} className="whitespace-pre-line leading-relaxed">
                                {note}
                                </li>
                            ))}
                            </ul>
                        ) : (
                            <div className="text-sm pl-8 text-gray-500 italic">No notes available.</div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};
export const PocIncidents = ({ incidents = [] }) => {
    if (incidents === null) {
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

    const [errors, setErrors] = useState({});

    const requiredFields = ['temperature', 'heartRate', 'respiratoryRate', 'bloodPressure', 'oxygenSaturation', 'bloodGlucose'];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear the specific error when the user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        let isValid = true;

        requiredFields.forEach(field => {
            if (!formData[field] || formData[field].trim() === '') {
                newErrors[field] = 'This field is required.';
                isValid = false;
            }
        });

        // You can add more specific validation rules here if needed
        // For example, checking if the input is a valid number

        setErrors(newErrors);
        return isValid;
    };

    const[vitalsData, setVitalsData] = useState([]);
    const [showPopup, setShowPopup] = useState(false);
    const [popupTitle, setPopupTitle] = useState('');
    const [popupMessage, setPopupMessage] = useState('');
    const { clientId } = useParams();
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) {
            return;
        }

        try {
            const vitalsArray = Object.entries(formData)
                .filter(([_, value]) => value !== "" && value !== null) 
                .map(([key, value]) => ({
                    vitalId: null,
                    type: key,
                    value: value,
                    unit: getUnitForVital(key),
                    recordedAt: new Date().toISOString(),
                    client: {
                        clientId: clientId
                    }
                }));

            const payload = vitalsArray;

            console.log("current request", JSON.stringify(payload, null, 4));

            const response = await axios.post(
                `https://api.clockincare.com/Vital/Addall`, 
                payload,
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            if (response.data) {
                setShowPopup(true);
                setPopupTitle("Vitals Recorded!");
                setPopupMessage("Vitals recorded successfully.");

                setVitalsData(prev => [...prev, ...response.data]);
            }
        } catch (error) {
            console.log(error);
            setShowPopup(true);
            setPopupTitle("Vitals!");
            setPopupMessage("Failed to record vitals.");
            return null;
        }
    };

    // helper: define expected units per vital
    const getUnitForVital = (key) => {
        const units = {
            temperature: "°C",
            heartRate: "bpm",
            respiratoryRate: "breaths/min",
            bloodPressure: "mmHg",
            oxygenSaturation: "%",
            painScale: "/10",
            bloodGlucose: "mg/dL",
            notes: "" // usually no unit
        };
        return units[key] || "";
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
                                <label className='text-[14px] text-gray-700'>
                                    {label}
                                    {requiredFields.includes(name) && <span className='text-red-700'> *</span>}
                                </label>
                                <input
                                    type="text"
                                    name={name}
                                    value={formData[name]}
                                    onChange={handleChange}
                                    className={`text-[14px] text-gray-700 outline-none border rounded-md p-2 w-full ${errors[name] ? 'border-red-500' : 'border-gray-300'}`}
                                />
                                {errors[name] && <span className='text-red-500 text-[12px]'>{errors[name]}</span>}
                            </div>
                        ))}
            
                        {/* Pain Scale - Not required, no validation needed */}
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
            
                        {/* Notes - Not required, no validation needed */}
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

export const TodaysADLs = ({selectedDateStr,todayStr}) => {
    const [formData, setFormData] = useState({
        mobility: false,
        bathing: false,
        feeding: false,
        dressing: false,
        toileting: false,
        transferring: false,
    });

    const handleChange = (e) => {
        const { name, checked } = e.target;
        setFormData((prev) => ({ ...prev, [name]: checked }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(JSON.stringify(formData, null, 4))
    };

    if (selectedDateStr !== todayStr) {
        return (
            <div className="w-full mx-auto p-4 rounded-xl shadow-md border border-gray-200 bg-white text-center text-gray-500">
                No incidents reported.
            </div>
        );
    }

    const adlItems = [
        { label: 'Mobility', name: 'mobility', icon: <ElderlyIcon className="text-blue-500" /> },
        { label: 'Bathing', name: 'bathing', icon: <ShowerIcon className="text-emerald-500" /> },
        { label: 'Feeding', name: 'feeding', icon: <RestaurantIcon className="text-orange-500" /> },
        { label: 'Dressing', name: 'dressing', icon: <HotelIcon className="text-violet-500" /> },
        { label: 'Toileting', name: 'toileting', icon: <WcIcon className="text-teal-500" /> },
        { label: 'Transferring', name: 'transferring', icon: <TransferWithinAStationIcon className="text-red-500" /> },
    ];
    

    return (
        <div className="w-full">
            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {adlItems.map(({ label, name, icon }) => {
                        const checked = formData[name];
                        return (
                            <div
                                key={name}
                                className="flex items-center justify-between p-4 rounded-xl shadow-md border border-gray-200 hover:shadow-md transition bg-white">
                                <div className="flex items-center">
                                    <div className="mr-4 text-2xl">{icon}</div>
                                    <div>
                                        <div className="text-sm text-gray-500">{label}</div>
                                        <div className="text-lg font-semibold text-gray-800">
                                            {checked ? 'Yes' : 'No'}
                                        </div>
                                    </div>
                                </div>
                                <div className="ml-4">
                                    <input
                                        type="checkbox"
                                        name={name}
                                        checked={checked}
                                        onChange={handleChange}
                                        className="w-5 h-5 text-blue-600"/>
                                </div>
                            </div>
                        );
                    })}
                </div>
                <button
                    type="submit"
                    className="mt-6 px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition text-sm cursor-pointer">
                    Submit ADLs
                </button>
            </form>
        </div>
    );
};

export const TodaysMedications = ({ setShowTodaysMedications, showTodaysMedications, details }) => {
    const[status, setStatus] = useState();
    const handleSubmitForm = () => {
        setShowTodaysMedications(false);
    }

    

    return (
            <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showTodaysMedications ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                <div className={`h-full bg-white shadow-lg flex flex-col justify-between transition-all ease-linear duration-300 ${showTodaysMedications ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                    <div className='flex flex-col'>
                        <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                            <ClearIcon className='text-white cursor-pointer' onClick={() => setShowTodaysMedications(false)} />
                            <h6 className='text-white text-nowrap'>Create Today's Medications</h6>
                        </div>

                        <div className='p-4 flex flex-col gap-4'>
                            <div className={` flex flex-col p-4 rounded-md shadow-md border border-gray-200 hover:shadow-md transition space-y-2`}>
                                <div className="flex items-center text-lg font-semibold text-gray-800">
                                    <MedicationIcon style={{ color: '#3b82f6' }} className="mr-2" />
                                    {details.name}
                                </div>
                                <div className="text-sm text-gray-500 flex items-center">
                                    <InfoIcon className="mr-1" fontSize="small" />
                                    {details.type} – {details.reason}
                                </div>
                                <div className="text-sm text-gray-600">
                                    <span className="font-medium">Dose:</span> {details.dose}
                                </div>
                                <div className="text-sm text-gray-600">
                                    <span className="font-medium">Route:</span> {details.route}
                                </div>
                                <div className="flex justify-between text-sm text-gray-600">
                                    <div className="flex items-center">
                                        <AccessTimeIcon className="mr-1" fontSize="small" />
                                        {details.timeGiven}
                                    </div>
                                    <div className="flex items-center">
                                        <PersonIcon className="mr-1" fontSize="small" />
                                        {details.givenBy}
                                    </div>
                                </div>
                            </div>
                            <select value={status || details.status} onChange={(e) => setStatus(e.target.value)} className='p-2 border border-gray-300 outline-blue-500 text-sm rounded-md'>
                                <option value="overdued">Overdued</option>
                                <option value="odmininstered">Admininstered</option>
                            </select>
                            <button
                                onClick = {handleSubmitForm}
                                type="submit"
                                className='p-2 bg-blue-600 cursor-pointer text-white text-sm rounded hover:bg-blue-700'>
                                Submit
                            </button>
                        </div>

                    </div>
                </div>
            </div>
    );
};

export const TodaysObservations = ({ setShowTodaysObservations, showTodaysObservations }) => {
    const { clientId } = useParams();
    const [observation, setObservation] = useState('');
    const [showPopup, setShowPopup] = useState(false);
    const [popupTitle, setPopupTitle] = useState('');
    const [popupMessage, setPopupMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate the field
        if (!observation.trim()) {
            setError('Observation notes are required.');
            return;
        }

        // Clear any previous error message
        setError('');

        try {
            const payload = {
                clientId: clientId,
                observationId: null,
                description: observation ?? null,
                conclusion: null,
                visit: null,
            };

            const response = await axios.post(
                "https://api.clockincare.com/Observation",
                payload,
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            if (response.data) {
                setShowPopup(true);
                setPopupTitle("Observation!");
                setPopupMessage(`Observation was added successfully!`);
            }

        } catch (error) {
            setShowPopup(true);
            setPopupTitle("Observation!");
            setPopupMessage("Observation was not added!");
            return null;
        }
    };

    return (
        <>
            {showPopup && <ToastModal
                title={popupTitle}
                message={popupMessage}
                onClose={() => setShowPopup(false)}
            />}
            <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showTodaysObservations ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                <div className={`h-full bg-white shadow-lg flex flex-col justify-between transition-all ease-linear duration-300 ${showTodaysObservations ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                    <div className='flex flex-col'>
                        <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                            <ClearIcon className='text-white cursor-pointer' onClick={() => setShowTodaysObservations(false)} />
                            <h6 className='text-white text-nowrap'>Create Today's Observations</h6>
                        </div>

                        <form onSubmit={handleSubmit} className='flex flex-col p-4 gap-4 h-full'>
                            <label className='text-sm text-gray-700'>
                                Observation Notes
                                <span className='text-red-700'> *</span>
                            </label>
                            <textarea
                                value={observation}
                                onChange={(e) => {
                                    setObservation(e.target.value);
                                    if (error) {
                                        setError(''); // Clear error on change
                                    }
                                }}
                                rows={8}
                                placeholder="Enter observations here..."
                                className={`p-2 border rounded-md resize-none text-sm outline-blue-500 ${error ? 'border-red-500' : 'border-gray-300'}`}
                            />
                            {error && <span className='text-red-500 text-[12px]'>{error}</span>}

                            <button
                                type="submit"
                                className='mt-auto p-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700'>
                                Submit Observation
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
};

const NoteField = ({ label, notes, setNotes, hasError, onFocus }) => {
    const handleNoteChange = (index, value) => {
        const updated = [...notes];
        updated[index] = value;
        setNotes(updated);
    };

    const addNote = () => setNotes([...notes, '']);

    const removeNote = (index) => {
        const updated = notes.filter((_, i) => i !== index);
        setNotes(updated.length > 0 ? updated : ['']);
    };

    return (
        <div>
            <div className='flex items-center justify-between'>
                <label className='text-sm font-semibold text-gray-700'>{label}</label>
                <button
                    type="button"
                    onClick={addNote}
                    className='text-xs text-blue-600 hover:underline cursor-pointer'
                >
                    Add Another Input
                </button>
            </div>
            {notes.map((note, index) => (
                <div key={index} className='relative'>
                    <textarea
                        value={note}
                        onChange={(e) => handleNoteChange(index, e.target.value)}
                        onFocus={onFocus} // This will clear the form-wide error when a user starts typing
                        rows={3}
                        placeholder={`Enter ${label.toLowerCase()}...`}
                        className={`mt-1 mb-2 p-2 border rounded-md resize-none text-sm outline-blue-500 w-full ${hasError && note.trim() === '' ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {notes.length > 1 && (
                        <DeleteIcon
                            fontSize='small'
                            onClick={() => removeNote(index)}
                            className="absolute top-2 right-2 text-red-500 cursor-pointer"
                        />
                    )}
                </div>
            ))}
        </div>
    );
};

export const TodaysHandOffNotes = ({ setShowTodaysHandOffNotes, showTodaysHandOffNotes }) => {
    const [handoffNotes, setHandoffNotes] = useState(['']);
    const [generalNotes, setGeneralNotes] = useState(['']);
    const [patientRequestNotes, setPatientRequestNotes] = useState(['']);
    const [familyInputNotes, setFamilyInputNotes] = useState(['']);
    const [callLogNotes, setCallLogNotes] = useState(['']);
    const [healthConcernNotes, setHealthConcernNotes] = useState(['']);

    const [showPopup, setShowPopup] = useState(false);
    const [popupTitle, setPopupTitle] = useState('');
    const [popupMessage, setPopupMessage] = useState('');
    const [formError, setFormError] = useState('');
    const { clientId } = useParams();

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Check if any of the note fields have content
        const allNotes = [
            ...handoffNotes,
            ...generalNotes,
            ...patientRequestNotes,
            ...familyInputNotes,
            ...callLogNotes,
            ...healthConcernNotes,
        ];

        const hasContent = allNotes.some(note => note.trim() !== '');

        if (!hasContent) {
            setFormError('At least one note field must be filled out.');
            return;
        }

        // Clear the error if validation passes
        setFormError('');

        try {
            const payload = {
                clientId: clientId ?? null,
                handoffNotes: handoffNotes.filter(note => note.trim() !== ''),
                generalNotes: generalNotes.filter(note => note.trim() !== ''),
                patientRequestNotes: patientRequestNotes.filter(note => note.trim() !== ''),
                familyInputNotes: familyInputNotes.filter(note => note.trim() !== ''),
                callLogNotes: callLogNotes.filter(note => note.trim() !== ''),
                healthConcernNotes: healthConcernNotes.filter(note => note.trim() !== ''),
            };

            const response = await axios.post(
                "https://api.clockincare.com/HandOffNote",
                payload,
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            if (response.data) {
                setShowPopup(true);
                setPopupTitle("HandOff Notes!");
                setPopupMessage("Notes were added successfully!");
            }

        } catch (error) {
            setShowPopup(true);
            setPopupTitle("HandOff Notes!");
            setPopupMessage("Notes were not added!");
        }
    };

    return (
        <>
            {showPopup && (
                <ToastModal
                    title={popupTitle}
                    message={popupMessage}
                    onClose={() => setShowPopup(false)}
                />
            )}
            <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showTodaysHandOffNotes ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                <div className={`h-full bg-white shadow-lg flex flex-col justify-between transition-all ease-linear duration-300 ${showTodaysHandOffNotes ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'} overflow-x-hidden`}>
                    <div className='flex flex-col'>
                        <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                            <ClearIcon className='text-white cursor-pointer' onClick={() => setShowTodaysHandOffNotes(false)} />
                            <h6 className='text-white text-nowrap'>Create Today's Handoff Notes</h6>
                        </div>

                        <form onSubmit={handleSubmit} className='flex flex-col p-4 gap-4 h-full overflow-y-auto'>
                            <NoteField label="Handoff Notes" notes={handoffNotes} setNotes={setHandoffNotes} hasError={!!formError} onFocus={() => setFormError('')} />
                            <NoteField label="General Notes from Staff" notes={generalNotes} setNotes={setGeneralNotes} hasError={!!formError} onFocus={() => setFormError('')} />
                            <NoteField label="Patient Request Notes" notes={patientRequestNotes} setNotes={setPatientRequestNotes} hasError={!!formError} onFocus={() => setFormError('')} />
                            <NoteField label="Family Member Input Notes" notes={familyInputNotes} setNotes={setFamilyInputNotes} hasError={!!formError} onFocus={() => setFormError('')} />
                            <NoteField label="Call Log Documentation Notes" notes={callLogNotes} setNotes={setCallLogNotes} hasError={!!formError} onFocus={() => setFormError('')} />
                            <NoteField label="Health Concern Notes" notes={healthConcernNotes} setNotes={setHealthConcernNotes} hasError={!!formError} onFocus={() => setFormError('')} />

                            {formError && <span className='text-red-500 text-sm'>* {formError}</span>}

                            <button
                                type="submit"
                                className='mt-auto p-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700'
                            >
                                Submit All Notes
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </>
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

    const [errors, setErrors] = useState([]);
    const [showPopup, setShowPopup] = useState(false);
    const [popupTitle, setPopupTitle] = useState('');
    const [popupMessage, setPopupMessage] = useState('');
    const { clientId } = useParams();

    const handleChange = (index, e) => {
        const { name, value } = e.target;
        setIncidents(prev => {
            const updated = [...prev];
            updated[index][name] = value;
            return updated;
        });

        // Clear the specific error when the user starts typing in a field
        setErrors(prevErrors => {
            const newErrors = [...prevErrors];
            if (newErrors[index] && newErrors[index][name]) {
                delete newErrors[index][name];
            }
            return newErrors;
        });
    };

    const handleAddIncident = () => {
        setIncidents(prev => [
            ...prev,
            { time: '', description: '', staffNotified: '', location: '' }
        ]);
        setErrors(prevErrors => [...prevErrors, {}]);
    };

    const handleRemoveIncident = (index) => {
        setIncidents(prev => prev.filter((_, i) => i !== index));
        setErrors(prevErrors => prevErrors.filter((_, i) => i !== index));
    };

    const validateForm = () => {
        const newErrors = incidents.map(() => ({}));
        let isValid = true;

        incidents.forEach((incident, index) => {
            if (!incident.time.trim()) {
                newErrors[index].time = 'Time is required.';
                isValid = false;
            }
            if (!incident.description.trim()) {
                newErrors[index].description = 'Description is required.';
                isValid = false;
            }
            if (!incident.staffNotified.trim()) {
                newErrors[index].staffNotified = 'Staff notified is required.';
                isValid = false;
            }
            if (!incident.location.trim()) {
                newErrors[index].location = 'Location is required.';
                isValid = false;
            }
        });

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            console.log('Form has validation errors.');
            return;
        }

        try {
            const now = new Date().toISOString();

            const payload = incidents.map((incident) => ({
                clientId: clientId,
                visitIncidentId: null,
                type: null,
                description: incident.description ?? null,
                actionsTaken: null,
                caregiverReport: null,
                followUpRequired: null,
                witnessReport: null,
                notes: null,
                dateAndTimeOccurred: incident.time ? `${new Date().toISOString().slice(0, 10)}T${incident.time}:00` : now,
                staffNotified: incident.staffNotified ?? null,
                location: incident.location ?? null,
                visit: null,
            }));

            const response = await axios.post(
                "https://api.clockincare.com/VisitIncident",
                payload,
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            if (response.data) {
                setShowPopup(true);
                setPopupTitle("Incidents!");
                setPopupMessage("Incidents were added successfully!");
            }
        } catch (error) {
            console.log(error);
            setShowPopup(true);
            setPopupTitle("Incidents!");
            setPopupMessage("Incidents were not added!");
            return null;
        }
    };

    return (
        <>
            {showPopup && (
                <ToastModal
                    title={popupTitle}
                    message={popupMessage}
                    onClose={() => setShowPopup(false)}
                />
            )}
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
                                                onClick={() => handleRemoveIncident(index)} />
                                        )}
                                        <div className='flex flex-col gap-1'>
                                            <label className='text-sm text-gray-700'>Time<span className='text-red-700'> *</span></label>
                                            <input
                                                type="time"
                                                name="time"
                                                value={incident.time}
                                                onChange={(e) => handleChange(index, e)}
                                                className={`p-2 border outline-blue-500 text-sm rounded-md ${errors[index]?.time ? 'border-red-500' : 'border-gray-300'}`}
                                            />
                                            {errors[index]?.time && <span className='text-red-500 text-[12px]'>{errors[index].time}</span>}
                                        </div>

                                        <div className='flex flex-col gap-1'>
                                            <label className='text-sm text-gray-700'>Description<span className='text-red-700'> *</span></label>
                                            <textarea
                                                name="description"
                                                value={incident.description}
                                                onChange={(e) => handleChange(index, e)}
                                                rows={4}
                                                className={`p-2 border outline-blue-500 text-sm rounded-md resize-none ${errors[index]?.description ? 'border-red-500' : 'border-gray-300'}`}
                                                placeholder="e.g. Patient experienced dizziness..."
                                            />
                                            {errors[index]?.description && <span className='text-red-500 text-[12px]'>{errors[index].description}</span>}
                                        </div>

                                        <div className='flex flex-col gap-1'>
                                            <label className='text-sm text-gray-700'>Staff Notified (ID)<span className='text-red-700'> *</span></label>
                                            <input
                                                type="text"
                                                name="staffNotified"
                                                value={incident.staffNotified}
                                                onChange={(e) => handleChange(index, e)}
                                                className={`p-2 border outline-blue-500 text-sm rounded-md ${errors[index]?.staffNotified ? 'border-red-500' : 'border-gray-300'}`}
                                            />
                                            {errors[index]?.staffNotified && <span className='text-red-500 text-[12px]'>{errors[index].staffNotified}</span>}
                                        </div>

                                        <div className='flex flex-col gap-1'>
                                            <label className='text-sm text-gray-700'>Location<span className='text-red-700'> *</span></label>
                                            <input
                                                type="text"
                                                name="location"
                                                value={incident.location}
                                                onChange={(e) => handleChange(index, e)}
                                                className={`p-2 border outline-blue-500 text-sm rounded-md ${errors[index]?.location ? 'border-red-500' : 'border-gray-300'}`}
                                            />
                                            {errors[index]?.location && <span className='text-red-500 text-[12px]'>{errors[index].location}</span>}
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
        </>
    );
};