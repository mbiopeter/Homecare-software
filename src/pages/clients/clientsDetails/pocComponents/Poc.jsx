import DeleteIcon from '@mui/icons-material/Delete';
import { FaChevronRight, FaChevronDown } from 'react-icons/fa';
import * as XLSX from "xlsx";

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

import { useState, useEffect, useRef, useContext } from 'react';
import { ToastModal } from '../../../../components/ToastModal';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { RetroModal } from '../../../../components/RetroModal';
import { ConfirmationModal} from '../../../../components/ConfirmationModal';

import AddTaskIcon from '@mui/icons-material/AddTask';

import { sortData, toggleSort } from "../../../../utils/sorting";
import { ArrowDownUp } from 'lucide-react';

import notification from "../../../../assets/notification.mp3";
import CircularProgress from '@mui/material/CircularProgress';

import {
    PencilIcon,
    ArrowPathIcon
} from '@heroicons/react/20/solid';

import {
    ChevronDownIcon,
    ArrowDownTrayIcon,
    MagnifyingGlassIcon,
    PlusIcon,
    LockClosedIcon
} from '@heroicons/react/24/outline';
import Loader from '../../../../components/Loader';
import { getGlobalCaregiverDetails, getGlobalClientDetails, VisitsContext } from '../../../../api/FetchContextApi';
import { DateFilter } from '../Profile/subPages/subPagesComponents/DateFilter';


//EMAR MODALS
export const FollowUpEmarModal = ({ showModal, setShowModal, currentMedication }) => {
    const { clientName } = useParams();

    const [followUpData, setFollowUpData] = useState({
        time: '',
        painScore: '',
        effectiveness: 'Not specified',
        adverse: 'None',
        note: '',
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (showModal) {
            // Automatically set the current time in ISO format when the modal opens
            const now = new Date();
            const localDateTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, -1);
            setFollowUpData(prev => ({
                ...prev,
                time: localDateTime.slice(0, 16) // Format for datetime-local input
            }));
        }
    }, [showModal]);

    const handleInputChange = (e, field) => {
        const { value } = e.target;
        setFollowUpData(prev => ({
            ...prev,
            [field]: value
        }));
        if (errors[field]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[field];
                return newErrors;
            });
        }
    };

    const validateFields = () => {
        const newErrors = {};
        if (!followUpData.time) newErrors.time = 'Time is required';
        if (followUpData.painScore && (followUpData.painScore < 0 || followUpData.painScore > 10)) {
            newErrors.painScore = 'Pain score must be between 0 and 10';
        }
        return newErrors;
    };

    const handleSave = () => {
        const validationErrors = validateFields();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        const dataToSave = {
            time: new Date(followUpData.time).toISOString(), // Convert back to ISO format for storage
            painScore: parseInt(followUpData.painScore, 10),
            effectiveness: followUpData.effectiveness,
            adverse: followUpData.adverse,
            note: followUpData.note,
        };

        console.log("Follow-up data to save:", JSON.stringify(dataToSave, null, 4));
        // Add your logic to save the follow-up data to your backend here

        setShowModal(false);
    };

    return (
        <RetroModal open={showModal} onClose={() => setShowModal(false)} onSave={handleSave} title="Follow Up">
            <div className="p-2 rounded-lg">
                {/* Patient and Medication Info */}
                <div className="mb-4 text-sm text-black">
                    <p className="font-bold text-gray-900">{clientName}</p>
                    {currentMedication && (
                        <p>{currentMedication.medication} · {currentMedication.dose} · {currentMedication.route}</p>
                    )}
                </div>

                {/* Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {/* Time */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="time">Time</label>
                        <input
                            type="datetime-local"
                            id="time"
                            value={followUpData.time}
                            onChange={(e) => handleInputChange(e, 'time')}
                            className={`retro-input w-full ${errors.time && 'border-red-500'}`}
                        />
                        {errors.time && <p className="mt-1 text-xs text-red-500">{errors.time}</p>}
                    </div>

                    {/* Pain Score */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="painScore">Pain Score (0-10)</label>
                        <input
                            type="number"
                            id="painScore"
                            value={followUpData.painScore}
                            onChange={(e) => handleInputChange(e, 'painScore')}
                            className={`retro-input w-full ${errors.painScore && 'border-red-500'}`}
                            placeholder="e.g., 3"
                            min="0"
                            max="10"
                        />
                        {errors.painScore && <p className="mt-1 text-xs text-red-500">{errors.painScore}</p>}
                    </div>

                    {/* Effectiveness */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="effectiveness">Effectiveness</label>
                        <select
                            id="effectiveness"
                            value={followUpData.effectiveness}
                            onChange={(e) => handleInputChange(e, 'effectiveness')}
                            className="retro-input w-full"
                        >
                            <option value="Not specified">Not specified</option>
                            <option value="Effective">Effective</option>
                            <option value="Partially effective">Partially effective</option>
                            <option value="Not effective">Not effective</option>
                        </select>
                    </div>

                    {/* Adverse Reactions */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="adverse">Adverse Reactions</label>
                        <select
                            id="adverse"
                            value={followUpData.adverse}
                            onChange={(e) => handleInputChange(e, 'adverse')}
                            className="retro-input w-full"
                        >
                            <option value="None">None</option>
                            <option value="Mild">Mild</option>
                            <option value="Moderate">Moderate</option>
                            <option value="Severe">Severe</option>
                        </select>
                    </div>
                </div>

                {/* Notes */}
                <div className="mt-4">
                    <label className="block text-sm font-medium text-black" htmlFor="note">Notes</label>
                    <textarea
                        id="note"
                        rows="3"
                        value={followUpData.note}
                        onChange={(e) => handleInputChange(e, 'note')}
                        className="retro-input w-full"
                    ></textarea>
                </div>
            </div>
        </RetroModal>
    );
};

export const GiveEmarModal = ({ showModal, setShowModal, currentMedication, date }) => {
    const [adminTime, setAdminTime] = useState('');
    const [dose, setDose] = useState(100);
    const [site, setSite] = useState('');
    const [vitals, setVitals] = useState('');
    const [pain, setPain] = useState('');
    const [reason, setReason] = useState(''); // State for the PRN reason
    const [notes, setNotes] = useState('');

    const [errors, setErrors] = useState({});
    const { clientName } = useParams();

    // Set the initial admin time to the current local time
    useEffect(() => {
        if (showModal) {
            const now = new Date();
            const localDateTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
            setAdminTime(localDateTime);
        }
    }, [showModal]);

    const validateFields = () => {
        const newErrors = {};
        if (!adminTime) newErrors.adminTime = 'Admin Time is required.';
        if (currentMedication.isPrn && !reason.trim()) {
            newErrors.reason = 'Reason for administering PRN medication is required.';
        }
        return newErrors;
    };

    const handleSave = () => {
        const validationErrors = validateFields();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        const payload = { adminTime, dose, site, vitals, pain, reason, notes }
        console.log('give payload', JSON.stringify(payload, null, 4));
        setShowModal(false);
        // Add logic here to submit the data to your backend or state management
    };

    const handleInputChange = (e, field) => {
        const value = e.target.value;
        const newErrors = { ...errors };

        if (newErrors[field]) {
            delete newErrors[field];
            setErrors(newErrors);
        }

        switch (field) {
            case 'adminTime':
                setAdminTime(value);
                break;
            case 'dose':
                setDose(value);
                break;
            case 'site':
                setSite(value);
                break;
            case 'vitals':
                setVitals(value);
                break;
            case 'pain':
                setPain(value);
                break;
            case 'reason':
                setReason(value);
                break;
            case 'notes':
                setNotes(value);
                break;
            default:
                break;
        }
    };

    return (
        <RetroModal open={showModal} onClose={() => setShowModal(false)} onSave={handleSave} title="Give Medication">
            <div className="p-2 rounded-lg">
                {/* Patient and Medication Info */}
                <div className="mb-4 text-sm text-black">
                    <p className="font-bold text-gray-900">{clientName}</p>
                    {currentMedication.type === 'bulk' ? (
                        <div className="flex flex-row items-center gap-2">
                            {currentMedication.items.map((med, index) => (
                                <span key={index}>
                                    {med.medication} {index === currentMedication.items.length - 1 ? '' : '·'}
                                </span>
                            ))}
                        </div>
                    ) : (
                        <p>{currentMedication.medication} · {currentMedication.dose} · {currentMedication.route}</p>
                    )}
                    <p>Due: {date}, {currentMedication.due}</p>
                </div>

                {/* Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {/* Admin Time */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="adminTime">Admin Time *</label>
                        <input
                            type="datetime-local"
                            id="adminTime"
                            value={adminTime}
                            onChange={(e) => handleInputChange(e, 'adminTime')}
                            className={`retro-input w-full ${errors.adminTime ? 'border-red-500' : ''}`}
                        />
                        {errors.adminTime && <p className="mt-1 text-xs text-red-500">{errors.adminTime}</p>}
                    </div>

                    {/* Dose */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="dose">Dose (optional, %)</label>
                        <input
                            type="number"
                            id="dose"
                            value={dose}
                            onChange={(e) => handleInputChange(e, 'dose')}
                            className="retro-input w-full"
                            placeholder="100"
                        />
                    </div>

                    {/* Site */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="site">Site (if applicable)</label>
                        <select
                            id="site"
                            value={site}
                            onChange={(e) => handleInputChange(e, 'site')}
                            className="retro-input w-full"
                        >
                            <option value="">—</option>
                            {/* Add other site options here */}
                        </select>
                    </div>

                    {/* Vitals */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="vitals">Vitals (if required)</label>
                        <input
                            type="text"
                            id="vitals"
                            value={vitals}
                            onChange={(e) => handleInputChange(e, 'vitals')}
                            className="retro-input w-full"
                            placeholder="e.g., BP 118/72, HR 76, BG 132"
                        />
                    </div>

                    {/* Pain score for PRN */}
                    {currentMedication.isPrn && (
                        <div>
                            <label className="block text-sm font-medium text-black" htmlFor="pain">Pain score</label>
                            <input
                                type="text"
                                id="pain"
                                value={pain}
                                onChange={(e) => handleInputChange(e, 'pain')}
                                className="retro-input w-full"
                                placeholder="1-10"
                            />
                        </div>
                    )}
                </div>

                {/* Reason for PRN (Mandatory if isPrn is true) */}
                {currentMedication.isPrn && (
                    <div className="mt-4">
                        <label className="block text-sm font-medium text-black" htmlFor="reason">Reason for PRN *</label>
                        <textarea
                            id="reason"
                            rows="3"
                            value={reason}
                            onChange={(e) => handleInputChange(e, 'reason')}
                            className={`retro-input w-full ${errors.reason ? 'border-red-500' : ''}`}
                        ></textarea>
                        {errors.reason && <p className="mt-1 text-xs text-red-500">{errors.reason}</p>}
                    </div>
                )}

                {/* Notes */}
                <div className="mt-4">
                    <label className="block text-sm font-medium text-black" htmlFor="notes">Notes</label>
                    <textarea
                        id="notes"
                        rows="3"
                        value={notes}
                        onChange={(e) => handleInputChange(e, 'notes')}
                        className="retro-input w-full"
                    ></textarea>
                </div>
            </div>
        </RetroModal>
    );
};

const NotAdministeredEmar = ({ showModal, setShowModal, currentMedication, date, handleSnooze }) => {
    // State to hold the reason, notes, and follow-up reminder details
    const [reason, setReason] = useState('');
    const [notes, setNotes] = useState('');
    const [reminderValue, setReminderValue] = useState('');
    const [reminderUnit, setReminderUnit] = useState('minutes');

    const [errors, setErrors] = useState({});

    const validateFields = () => {
        const newErrors = {};
        if (!reason) {
            newErrors.reason = 'Reason for non-administration is required.';
        }
        // If a reminder value is entered, make sure it's a number.
        if (reminderValue && isNaN(reminderValue)) {
            newErrors.reminderValue = 'Reminder must be a number.';
        }
        return newErrors;
    };

    const handleSave = () => {
        const validationErrors = validateFields();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        const payload = {reason, notes,reminderValue,  }
        handleSnooze(currentMedication.id, reminderValue);
        console.log('Not Given', JSON.stringify(payload, null, 4));
        setShowModal(false);
    };

    const handleInputChange = (e, field) => {
        if (errors[field]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[field];
                return newErrors;
            });
        }
        switch (field) {
            case 'reason':
                setReason(e.target.value);
                break;
            case 'notes':
                setNotes(e.target.value);
                break;
            case 'reminderValue':
                setReminderValue(e.target.value);
                break;
            case 'reminderUnit':
                setReminderUnit(e.target.value);
                break;
            default:
                break;
        }
    };

    const { clientName } = useParams();

    return (
        <RetroModal open={showModal} onClose={() => setShowModal(false)} onSave={handleSave} title="Not Administered">
            <div className="p-2 rounded-lg">
                {/* Patient and Medication Info */}
                <div className="mb-4 text-sm text-black">
                    <p className="font-bold text-gray-900">{clientName}</p>
                    {currentMedication.type === 'bulk' ? <div className='flex flex-row items-center gap-2'>
                        {currentMedication.items.map((med, index) => (
                            <span>{med.medication} {index === med.length - 1 ? '' : '·'}</span>
                        ))}
                    </div> :
                        <p>{currentMedication.medication} · {currentMedication.dose} · {currentMedication.route}</p>}
                    <p>Due: {date}, {currentMedication.due}</p>
                </div>

                {/* Main Form Fields */}
                <div className="grid grid-cols-1 gap-2">
                    {/* Reason for non-administration */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="reason">Reason</label>
                        <select
                            id="reason"
                            value={reason}
                            onChange={(e) => handleInputChange(e, 'reason')}
                            className={`retro-input w-full ${errors.reason && 'border-red-500'}`}>
                            <option value="">— Select a reason —</option>
                            <option value="Patient refusal">Patient refusal</option>
                            <option value="Medication not available">Medication not available</option>
                            <option value="NPO (Nothing by mouth)">NPO (Nothing by mouth)</option>
                            <option value="Vomiting">Vomiting</option>
                            <option value="Other">Other (provide details in notes)</option>
                        </select>
                        {errors.reason && <p className="mt-1 text-xs text-red-500">{errors.reason}</p>}
                    </div>

                    {/* Follow-up Reminder Section */}
                    <div className="flex items-end gap-2 mt-2">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-black" htmlFor="reminderValue">Follow-up Reminder in</label>
                            <input
                                type="number"
                                id="reminderValue"
                                value={reminderValue}
                                onChange={(e) => handleInputChange(e, 'reminderValue')}
                                className={`retro-input w-full ${errors.reminderValue && 'border-red-500'}`}
                                placeholder="e.g., 30"
                            />
                            {errors.reminderValue && <p className="mt-1 text-xs text-red-500">{errors.reminderValue}</p>}
                        </div>
                        <div className="w-1/3">
                            <label className="block text-sm font-medium text-black invisible" htmlFor="reminderUnit">Unit</label>
                            <select
                                id="reminderUnit"
                                value={reminderUnit}
                                onChange={(e) => handleInputChange(e, 'reminderUnit')}
                                className="retro-input w-full">
                                <option value="minutes">Minutes</option>
                                <option value="hours">Hours</option>
                                <option value="days">Days</option>
                            </select>
                        </div>
                    </div>

                    {/* Notes */}
                    <div className="mt-2">
                        <label className="block text-sm font-medium text-black" htmlFor="notes">Notes</label>
                        <textarea
                            id="notes"
                            rows="3"
                            value={notes}
                            onChange={(e) => handleInputChange(e, 'notes')}
                            className="retro-input w-full"
                            placeholder="Provide additional details here..."></textarea>
                    </div>
                </div>
            </div>
        </RetroModal>
    );
};

const VerifyEmarModal = ({ showModal, setShowModal, currentMedication, date, recentHistory, setRecentHistory }) => {

    const { clientName } = useParams();

    const handleClose = () => {
        setShowModal(false);
    };
    const medHistory = currentMedication?.id ? recentHistory[currentMedication.id] || [] : [];

    const handleUndoLast = () => {
        if (!currentMedication?.id) return;
        setRecentHistory(prev => {
            const prevMedHistory = prev[currentMedication.id] || [];
            if (prevMedHistory.length === 0) return prev;
            return {
                ...prev,
                [currentMedication.id]: prevMedHistory.slice(0, -1)
            };
        });
    };

    return (
        <RetroModal open={showModal} onClose={handleClose} title="Medication Details">
            <div className="p-2 rounded-lg">
                {/* Patient and Medication Info */}
                <div className="mb-4 text-sm text-black">
                    <p className="font-bold text-gray-900">{clientName}</p>
                    {currentMedication && (
                        <>
                            {currentMedication.type === 'bulk' ? (
                                <div className="flex flex-row items-center gap-2">
                                    {currentMedication.items.map((med, index) => (
                                        <span key={med.id}>
                                            {med.medication} {index === currentMedication.items.length - 1 ? '' : '·'}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <p>{currentMedication.medication} · {currentMedication.dose} · {currentMedication.route}</p>
                            )}
                            <p>Due: {date}, {currentMedication.due} · Status: {currentMedication.status}</p>
                        </>
                    )}
                </div>

                {/* Recent History Section */}
                <div className="mt-6">
                    <h3 className="text-base font-bold text-gray-900 mb-2">Recent History</h3>
                    {medHistory.length > 0 ? (
                        <div className="space-y-2">
                            {medHistory.map((entry, index) => (
                                <div key={index} className="flex items-center gap-2 text-sm">
                                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                                        {entry.action}
                                    </span>
                                    <span className="text-black">{new Date(entry.time).toLocaleString()}</span>
                                </div>
                            ))}

                            {/* Undo Button */}
                            <div className='w-full mt-5'>
                                <button
                                    onClick={handleUndoLast}
                                    className="retro-btn">
                                    Undo Last Action
                                </button>                                
                            </div>

                        </div>
                    ) : (
                        <p className="text-sm text-black">No recent history available.</p>
                    )}
                </div>
            </div>
        </RetroModal>
    );
};


const SettingEmarModal = ({ showModal, setShowModal }) => {
    const [nurseName, setNurseName] = useState('RN Demo');
    const [overdueWindow, setOverdueWindow] = useState(60);
    const [showAlert, setShowAlert] = useState(true);

    const handleSave = () => {
        const settings = {
            nurseName,
            overdueWindow,
            showAlert
        };
        localStorage.setItem('emarSettings', JSON.stringify(settings));
        console.log('Settings saved:', settings);
        setShowModal(false);
    };

    const handleClose = () => {
        setShowModal(false);
    };

    return (
        <RetroModal open={showModal} onClose={handleClose} onSave={handleSave} title="Settings">
            <div className="p-2 rounded-lg">
                {/* Nurse Name */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-black" htmlFor="nurseName">Nurse Name</label>
                    <input
                        type="text"
                        id="nurseName"
                        value={nurseName}
                        onChange={(e) => setNurseName(e.target.value)}
                        className="retro-input w-full"
                    />
                </div>

                {/* Overdue Window */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-black" htmlFor="overdueWindow">Overdue Window (minutes after due time)</label>
                    <input
                        type="number"
                        id="overdueWindow"
                        value={overdueWindow}
                        onChange={(e) => setOverdueWindow(e.target.value)}
                        className="retro-input w-full"
                    />
                </div>

                {/* Pop an alert checkbox */}
                <div className="flex items-center mb-4">
                    <input
                        type="checkbox"
                        id="showAlert"
                        checked={showAlert}
                        onChange={(e) => setShowAlert(e.target.checked)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label className="ml-2 block text-sm text-gray-900" htmlFor="showAlert">Pop an alert when items become due</label>
                </div>

                {/* Local storage note */}
                <div className="mt-6 text-xs text-black border-t pt-4">
                    All data is stored locally in your browser (localStorage).
                </div>
            </div>
        </RetroModal>
    );
};

//ADLS MODALS
const SettingAdlModal = ({ showModal, setShowModal }) => {
    const {clientId} = useParams();
    const [overdueWindow, setOverdueWindow] = useState(60);
    const [upcomingWindow, setUpcomingWindow] = useState(60);
    const [showAlert, setShowAlert] = useState(false);
    const [alertTitle, setAlertTitle] = useState();
    const [alertMessage, setAlertMessage] = useState();

    const handleSave = async () => {
        try{
            const settings = {
                adlDurationBefore:upcomingWindow,
                adlDurationAfter:overdueWindow,            
            };
            const response = await axios.patch(`https://api.clockincare.com/Client/${clientId} `,settings,{
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })
            if (response) {
                console.log('response:',response);
                setShowAlert(true);
                setAlertTitle("ADLS!");
                setAlertMessage("Adl window set successfully!");
                setShowModal(false);
            }
        }catch(error){
            console.log('error editing adls',error);
            setShowAlert(true);
            setAlertTitle("ADLS!");
            setAlertMessage("Unable to set Adl window at the moment!");
            setShowModal(false);
        }

    };

    const handleClose = () => {
        setShowModal(false);
    };

    return (
        <>
            {showAlert && <ToastModal 
                title={alertTitle}
                message={alertMessage}
                onClose={() => setShowAlert(false)}/>}
            <RetroModal open={showModal} onClose={handleClose} onSave={handleSave} title="Settings">
                <div className="p-2 rounded-lg">

                    {/* Overdue Window */}
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-black" htmlFor="upcomingWindow">Time Before Adls Window (minutes before adl time)</label>
                        <input
                            type="number"
                            id="upcomingWindow"
                            value={upcomingWindow}
                            onChange={(e) => setUpcomingWindow(e.target.value)}
                            className="retro-input w-full"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-black" htmlFor="overdueWindow">Overdue Window (minutes after due time)</label>
                        <input
                            type="number"
                            id="overdueWindow"
                            value={overdueWindow}
                            onChange={(e) => setOverdueWindow(e.target.value)}
                            className="retro-input w-full"
                        />
                    </div>

                </div>
            </RetroModal>
        </>
    );
};

export const EditTodaysPocAdls = ({ showModal, setShowModal, activity, onAddTask }) => {
    const {clientId} = useParams();
    const [showAlert, setShowAlert] = useState();
    const [alertTitle, setAlertTitle] = useState();
    const [alertMessage, setAlertMessage] = useState();

    

    const [formData, setFormData] = useState({
        taskName: '',
        category: '',
        assistanceLevel: '',
        frequency: 'Daily',
        clientADLTimesOfDay: {
            morning: false,
            noon: false,
            evening: false,
            night: false
        },
        customTime: '',
        startDate: '',
        endDate: '',
        instructions: ''
    });

    useEffect(() => {
        if (showModal && activity) {
            const currentDate = new Date().toISOString().slice(0, 10);
            const times = {
                morning: activity.clientADLTimesOfDay.morning,
                noon: activity.clientADLTimesOfDay.noon,
                evening: activity.clientADLTimesOfDay.evening,
                night: activity.clientADLTimesOfDay.night
            };
            const timeMap = {
                '08:00': 'morning',
                '12:00': 'noon',
            };
            if (timeMap[activity.time]) {
                times[timeMap[activity.time]] = true;
            }

            setFormData({
                taskName: activity.type,
                category: activity.category,
                assistanceLevel: activity.details,
                frequency: activity.frequency,
                clientADLTimesOfDay: times,
                customTime: activity.time,
                startDate: activity.startDate,
                endDate: activity.endDate,
                instructions: activity.instructions
            });
        }
        console.log('Activity:', JSON.stringify(formData, null, 4));
    }, [showModal, activity]);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (type === 'checkbox') {
            setFormData(prev => ({
                ...prev,
                clientADLTimesOfDay: {
                    ...prev.clientADLTimesOfDay,
                    [name]: checked
                }
            }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSave = async() => {
        try{
            const response = await axios.patch(`https://api.clockincare.com/ClientADL/${activity.clientADLId}`,formData,{
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })
            if (response) {
                onAddTask(response.data);
                setShowAlert(true);
                setAlertTitle("ADLS!");
                setAlertMessage("Adl Info edited successfully!");
                setShowModal(false);
            }
        }catch(error){
            console.log('error editing adls',error);
            setShowAlert(true);
            setAlertTitle("ADLS!");
            setAlertMessage("Unable to edit Adl record at the moment!");
            setShowModal(false);
        }
    };

    return (
        <>
            {showAlert && <ToastModal 
                title={alertTitle}
                message={alertMessage}
                onClose={() => setShowAlert(false)}
            />}
            <RetroModal open={showModal} onClose={() => setShowModal(false)} onSave={handleSave} title="Edit ADL">
                <div className="p-2 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {/* Task Name */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-black" htmlFor="taskName">Task Name *</label>
                            <input
                                type="text"
                                id="taskName"
                                name="taskName"
                                value={formData.taskName}
                                onChange={handleInputChange}
                                className="retro-input w-full"
                            />
                        </div>
                        {/* Category */}
                        <div>
                            <label className="block text-sm font-medium text-black" htmlFor="category">Category *</label>
                            <select
                                id="category"
                                name="category"
                                value={formData.category}
                                onChange={handleInputChange}
                                className="retro-input w-full">
                                <option value="">Select Category</option>
                                <option value="Bathing">Bathing</option>
                                <option value="Dressing">Dressing</option>
                                <option value="Grooming">Grooming</option>
                                <option value="Oral Care">Oral Care</option>
                                <option value="Toileting">Toileting</option>
                                <option value="Continence">Continence</option>
                                <option value="Feeding">Feeding</option>
                                <option value="Mobility/Transfer">Mobility/Transfer</option>
                                <option value="Ambulation">Ambulation</option>
                                <option value="HouseKeeping">HouseKeeping</option>
                                <option value="Meal Prep">Meal Prep</option>
                                <option value="Laundary">Laundary</option>
                                <option value="Medication reminder">Medication reminder</option>
                                <option value="Safety Check">Safety Check</option>
                                <option value="Wound Care">Wound Care</option>
                            </select>
                        </div>
                        {/* Assistance Level */}
                        <div>
                            <label className="block text-sm font-medium text-black" htmlFor="assistanceLevel">Assistance Level</label>
                            <select
                                id="assistanceLevel"
                                name="assistanceLevel"
                                value={formData.assistanceLevel}
                                onChange={handleInputChange}
                                className="retro-input w-full">
                                <option value="">Select Level</option>
                                <option value="Independent">Independent</option>
                                <option value="Supervision">Independent</option>
                                <option value="Standby Assist">Standby Assist</option>
                                <option value="Contact Guard">Contact Guard</option>
                                <option value="Minimal Assist">Minimal Assist</option>
                                <option value="Moderate Assist">Moderate Assist</option>
                                <option value="Maximal Assist">Maximal Assist</option>
                                <option value="Total Care">Total Assist</option>
                            </select>
                        </div>
                        {/* Frequency */}
                        <div>
                            <label className="block text-sm font-medium text-black" htmlFor="frequency">Frequency *</label>
                            <select
                                id="frequency"
                                name="frequency"
                                value={formData.frequency}
                                onChange={handleInputChange}
                                className="retro-input w-full">
                                <option value="Daily">Daily</option>
                                <option value="Each Shift">Each Shift</option>
                                <option value="Custome Times">Custome Times</option>
                                <option value="Specific Days">Specific Days</option>
                            </select>
                        </div>
                        {/* Times of Day */}
                        <div>
                            <label className="block text-sm font-medium text-black">Times of Day</label>
                            <div className="flex flex-wrap gap-2 mt-2">
                                <label className="flex items-center text-black">
                                    <input
                                        type="checkbox"
                                        name="morning"
                                        checked={formData.clientADLTimesOfDay.morning}
                                        onChange={handleInputChange}
                                        className="h-4 w-4 text-indigo-600 rounded" />
                                    <span className="ml-2">Morning</span>
                                </label>
                                <label className="flex items-center text-black">
                                    <input
                                        type="checkbox"
                                        name="noon"
                                        checked={formData.clientADLTimesOfDay.noon}
                                        onChange={handleInputChange}
                                        className="h-4 w-4 text-indigo-600 rounded" />
                                    <span className="ml-2">Noon</span>
                                </label>
                                <label className="flex items-center text-black">
                                    <input
                                        type="checkbox"
                                        name="evening"
                                        checked={formData.clientADLTimesOfDay.evening}
                                        onChange={handleInputChange}
                                        className="h-4 w-4 text-indigo-600 rounded" />
                                    <span className="ml-2">Evening</span>
                                </label>
                                <label className="flex items-center text-black">
                                    <input
                                        type="checkbox"
                                        name="night"
                                        checked={formData.clientADLTimesOfDay.night}
                                        onChange={handleInputChange}
                                        className="h-4 w-4 text-indigo-600 rounded" />
                                    <span className="ml-2">Night</span>
                                </label>
                            </div>
                        </div>
                        {/* Custom Time */}
                        <div>
                            <label className="block text-sm font-medium text-black" htmlFor="customTime">Custom Time (HH:MM)</label>
                            <input
                                type="time"
                                id="customTime"
                                name="customTime"
                                value={formData.customTime}
                                onChange={handleInputChange}
                                className="retro-input w-full" />
                        </div>
                        {/* Start Date */}
                        <div>
                            <label className="block text-sm font-medium text-black" htmlFor="startDate">Start Date</label>
                            <input
                                type="date"
                                id="startDate"
                                name="startDate"
                                value={formData.startDate}
                                onChange={handleInputChange}
                                className="retro-input w-full" />
                        </div>
                        {/* End Date */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-black" htmlFor="endDate">End Date</label>
                            <input
                                type="date"
                                id="endDate"
                                name="endDate"
                                value={formData.endDate}
                                onChange={handleInputChange}
                                className="retro-input w-full" />
                        </div>
                        {/* Instructions */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-black" htmlFor="instructions">Instructions</label>
                            <textarea
                                id="instructions"
                                name="instructions"
                                rows="3"
                                value={formData.instructions}
                                onChange={handleInputChange}
                                className="retro-input w-full"
                            ></textarea>
                        </div>
                    </div>
                </div>
            </RetroModal>
        </>
    );
};

export const AddTodaysPocAdls = ({ showModal, setShowModal, onAddTask }) => {
    const {clientId} = useParams();
    const [loading, setLoading] = useState(false);
    const [showAlert, setShowAlert] = useState();
    const [alertTitle, setAlertTitle] = useState();
    const [alertMessage, setAlertMessage] = useState();
    const [formData, setFormData] = useState({
        taskName: '',
        category: '',
        assistanceLevel: '',
        frequency: 'Daily',
        timesOfDay: {
            morning: false,
            noon: false,
            evening: false,
            night: false
        },
        customTime: '',
        startDate: new Date().toISOString().slice(0, 10),
        endDate: '',
        instructions: ''
    });

    // Reset form data when the modal is opened
    useEffect(() => {
        if (showModal) {
            setFormData({
                taskName: '',
                category: '',
                assistanceLevel: '',
                frequency: 'Daily',
                timesOfDay: {
                    morning: false,
                    noon: false,
                    evening: false,
                    night: false
                },
                customTime: '',
                startDate: new Date().toISOString().slice(0, 10),
                endDate: '',
                instructions: ''
            });
        }
    }, [showModal]);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (type === 'checkbox') {
            setFormData(prev => ({
                ...prev,
                timesOfDay: {
                    ...prev.timesOfDay,
                    [name]: checked
                }
            }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSave = async () => {
        setLoading(true);
        try{
            const newTask = {
                taskName: formData.taskName,
                category: formData.category,
                assistanceLevel: formData.assistanceLevel,
                frequency: formData.frequency,
                clientADLTimesOfDay: formData.timesOfDay,
                customTime: formData.customTime,
                startDate: formData.startDate,
                endDate: formData.endDate,
                instructions: formData.instructions,    
                client:{
                    clientId:clientId
                }
            }
            const response = await axios.post('https://api.clockincare.com/ClientADL ',newTask,{
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })
            if (response) {
                onAddTask(response.data);
                setShowAlert(true);
                setAlertTitle("ADLS!");
                setAlertMessage("Adl Info created successfully!");
            }
            setShowModal(false);
        }catch(error){
            setShowAlert(true);
            setAlertTitle("ADLS!");
            setAlertMessage("Unable to create Adl record at the moment!");
        }finally{
            setLoading(false);
        }
    };

    return (
        <>
            {showAlert && <ToastModal
                title={alertTitle}
                message={alertMessage}
                onClose={() => setShowAlert(false)}
            />}
            <RetroModal open={showModal} onClose={() => setShowModal(false)} onSave={handleSave} title="Add New ADL Task" loading={loading}>
                <div className="p-2 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {/* Task Name */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-black" htmlFor="taskName">Task Name *</label>
                            <input
                                type="text"
                                id="taskName"
                                name="taskName"
                                value={formData.taskName}
                                onChange={handleInputChange}
                                className="retro-input w-full"
                            />
                        </div>
                        {/* Category */}
                        <div>
                            <label className="block text-sm font-medium text-black" htmlFor="category">Category * uigu</label>
                            <select
                                id="category"
                                name="category"
                                value={formData.category}
                                onChange={handleInputChange}
                                className="retro-input w-full">
                                <option value="">Select Category</option>
                                <option value="Bathing">Bathing</option>
                                <option value="Dressing">Dressing</option>
                                <option value="Grooming">Grooming</option>
                                <option value="Oral Care">Oral Care</option>
                                <option value="Toileting">Toileting</option>
                                <option value="Continence">Continence</option>
                                <option value="Feeding">Feeding</option>
                                <option value="Mobility/Transfer">Mobility/Transfer</option>
                                <option value="Ambulation">Ambulation</option>
                                <option value="HouseKeeping">HouseKeeping</option>
                                <option value="Meal Prep">Meal Prep</option>
                                <option value="Laundary">Laundary</option>
                                <option value="Medication reminder">Medication reminder</option>
                                <option value="Safety Check">Safety Check</option>
                                <option value="Wound Care">Wound Care</option>
                            </select>
                        </div>
                        {/* Assistance Level */}
                        <div>
                            <label className="block text-sm font-medium text-black" htmlFor="assistanceLevel">Assistance Level</label>
                            <select
                                id="assistanceLevel"
                                name="assistanceLevel"
                                value={formData.assistanceLevel}
                                onChange={handleInputChange}
                                className="retro-input w-full">
                                <option value="">Select Level</option>
                                <option value="Independent">Independent</option>
                                <option value="Supervision">Independent</option>
                                <option value="Standby Assist">Standby Assist</option>
                                <option value="Contact Guard">Contact Guard</option>
                                <option value="Minimal Assist">Minimal Assist</option>
                                <option value="Moderate Assist">Moderate Assist</option>
                                <option value="Maximal Assist">Maximal Assist</option>
                                <option value="Total Care">Total Assist</option>
                            </select>
                        </div>
                        {/* Frequency */}
                        <div>
                            <label className="block text-sm font-medium text-black" htmlFor="frequency">Frequency *</label>
                            <select
                                id="frequency"
                                name="frequency"
                                value={formData.frequency}
                                onChange={handleInputChange}
                                className="retro-input w-full">
                                <option value="Daily">Daily</option>
                                <option value="Each Shift">Each Shift</option>
                                <option value="Custome Times">Custome Times</option>
                                <option value="Specific Days">Specific Days</option>
                            </select>
                        </div>
                        {/* Times of Day */}
                        <div>
                            <label className="block text-sm font-medium text-black">Times of Day</label>
                            <div className="flex flex-wrap gap-2 mt-2">
                                <label className="flex items-center text-black">
                                    <input
                                        type="checkbox"
                                        name="morning"
                                        checked={formData.timesOfDay.morning}
                                        onChange={handleInputChange}
                                        className="h-4 w-4 text-indigo-600 rounded-none border-2 border-black"
                                    />
                                    <span className="ml-2">Morning</span>
                                </label>
                                <label className="flex items-center text-black">
                                    <input
                                        type="checkbox"
                                        name="noon"
                                        checked={formData.timesOfDay.noon}
                                        onChange={handleInputChange}
                                        className="h-4 w-4 text-indigo-600 rounded-none border-2 border-black"
                                    />
                                    <span className="ml-2">Noon</span>
                                </label>
                                <label className="flex items-center text-black">
                                    <input
                                        type="checkbox"
                                        name="evening"
                                        checked={formData.timesOfDay.evening}
                                        onChange={handleInputChange}
                                        className="h-4 w-4 text-indigo-600 rounded-none border-2 border-black"
                                    />
                                    <span className="ml-2">Evening</span>
                                </label>
                                <label className="flex items-center text-black">
                                    <input
                                        type="checkbox"
                                        name="night"
                                        checked={formData.timesOfDay.night}
                                        onChange={handleInputChange}
                                        className="h-4 w-4 text-indigo-600 rounded-none border-2 border-black"
                                    />
                                    <span className="ml-2">Night</span>
                                </label>
                            </div>
                        </div>
                        {/* Custom Time */}
                        <div>
                            <label className="block text-sm font-medium text-black" htmlFor="customTime">Custom Time (HH:MM)</label>
                            <input
                                type="time"
                                id="customTime"
                                name="customTime"
                                value={formData.customTime}
                                onChange={handleInputChange}
                                className="retro-input w-full"
                            />
                        </div>
                        {/* Start Date */}
                        <div>
                            <label className="block text-sm font-medium text-black" htmlFor="startDate">Start Date *</label>
                            <input
                                type="date"
                                id="startDate"
                                name="startDate"
                                value={formData.startDate}
                                onChange={handleInputChange}
                                className="retro-input w-full"
                            />
                        </div>
                        {/* End Date */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-black" htmlFor="endDate">End Date</label>
                            <input
                                type="date"
                                id="endDate"
                                name="endDate"
                                value={formData.endDate}
                                onChange={handleInputChange}
                                className="retro-input w-full"
                            />
                        </div>
                        {/* Instructions */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-black" htmlFor="instructions">Instructions</label>
                            <textarea
                                id="instructions"
                                name="instructions"
                                rows="3"
                                value={formData.instructions}
                                onChange={handleInputChange}
                                className="retro-input w-full"
                            ></textarea>
                        </div>
                    </div>
                </div>
            </RetroModal>
        </>
    );
};

export const RecordTodaysAdls = ({ showModal, setShowModal, activity, onAddTask}) => {
    const {clientId} = useParams();
    const [showAlert, setShowAlert] = useState();
    const [alertTitle, setAlertTitle] = useState();
    const [alertMessage, setAlertMessage] = useState();
    const [status, setStatus] = useState(activity.status || 'Done');
    const [time, setTime] = useState('');
    const [notes, setNotes] = useState('');
    const [errors, setErrors] = useState({});

    const AdlResponse = {
        clientADLId:activity.clientADLId, 
        status, 
        time:new Date()
    }
    useEffect(() => {
        if (showModal) {
            const now = new Date();
            const localTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(11, 16);
            setTime(localTime);
            setStatus('Done');
            setNotes('');
            setErrors({});
        }
    }, [showModal]);

    const handleSave = async () => {
        try{            
            const validationErrors = {};
            if (!status) validationErrors.status = 'Status is required.';
            if (!time) validationErrors.time = 'Time is required.';
            if (Object.keys(validationErrors).length > 0) {
                setErrors(validationErrors);
                return;
            };

            const now = new Date();
            const formattedTime = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
                now.getDate()
            ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(
                now.getSeconds()
            ).padStart(2, '0')}.${String(now.getMilliseconds()).padStart(3, '0')}`;
            const payload = { 
                clientADLStatus:status, 
                time: formattedTime,
                notes,
                clientADL: {
                    clientADLId: activity.clientADLId
                }
            };

            const response = await axios.post('https://api.clockincare.com/ClientRecordADL',payload,{
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })
            if (response) {
                onAddTask(AdlResponse);
                setShowAlert(true);
                setAlertTitle("ADLS!");
                setAlertMessage("Adl Info Recoded successfully!");
                setShowModal(false);
            }
        }catch(error){
            console.log('Error recoding Adl',error);
            setShowAlert(true);
            setAlertTitle("ADLS!");
            setAlertMessage("Unable to create Adl record at the moment!");
            setShowModal(false);
        }
    };

    return (
        <>
            {showAlert && <ToastModal
                title={alertTitle}
                message={alertMessage}
                onClose={() => setShowAlert(false)}
            />}
            <RetroModal open={showModal} onClose={() => setShowModal(false)} onSave={handleSave} title="Record ADL">
                <div className="p-2 rounded-lg">
                    {activity && (
                        <div className="mb-4 text-sm text-black">
                            <p className="font-bold text-gray-900">{activity.label} • {activity.category}</p>
                            <p>{new Date().toLocaleDateString('en-US')} @ {activity.time}</p>
                        </div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {/* Status */}
                        <div>
                            <label className="block text-sm font-medium text-black" htmlFor="status">Status</label>
                            <select
                                id="status"
                                value={status}
                                onChange={(e) => {
                                    setStatus(e.target.value);
                                    if (errors.status) {
                                        setErrors(prev => {
                                            const newErrors = { ...prev };
                                            delete newErrors.status;
                                            return newErrors;
                                        });
                                    }
                                }}
                                className={`retro-input w-full p-2 ${errors.status ? 'border-red-500' : ''}`}>
                                <option value="Done">Done</option>
                                <option value="PartiallyDone">Partial</option>
                                <option value="Refused">Refused</option>
                                <option value="Missed">Missed</option>
                            </select>
                            {errors.status && <p className="mt-1 text-xs text-red-500">{errors.status}</p>}
                        </div>

                        {/* Time */}
                        <div>
                            <label className="block text-sm font-medium text-black" htmlFor="time">Time</label>
                            <input
                                type="time"
                                id="time"
                                readOnly
                                value={time}
                                onChange={(e) => {
                                    setTime(e.target.value);
                                    if (errors.time) {
                                        setErrors(prev => {
                                            const newErrors = { ...prev };
                                            delete newErrors.time;
                                            return newErrors;
                                        });
                                    }
                                }}
                                className={`retro-input w-full p-2 ${errors.time ? 'border-red-500' : ''}`}
                            />
                            {errors.time && <p className="mt-1 text-xs text-red-500">{errors.time}</p>}
                        </div>
                    </div>

                    {/* Notes */}
                    <div className="mt-4">
                        <label className="block text-sm font-medium text-black" htmlFor="notes">Notes</label>
                        <textarea
                            id="notes"
                            rows="3"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            className="retro-input w-full p-2"
                            placeholder="Outcome, safety issues, tolerance, BM, intake, etc."
                        ></textarea>
                    </div>
                </div>
            </RetroModal>
        </>
    );
};


//OBSERVATION MODAL
export const NewGoalModal = ({ showModal, setShowModal, categories, statuses }) => {
    const [patient, setPatient] = useState('');
    const [category, setCategory] = useState('');
    const [smartGoal, setSmartGoal] = useState('');
    const [baselineValue, setBaselineValue] = useState('');
    const [unit, setUnit] = useState('');
    const [targetValue, setTargetValue] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [status, setStatus] = useState('In Progress');
    const [initialInterventions, setInitialInterventions] = useState('');

    const [errors, setErrors] = useState({});

    const validateFields = () => {
        const newErrors = {};
        if (!patient) newErrors.patient = 'Patient is required.';
        if (!category) newErrors.category = 'Category is required.';
        if (!smartGoal.trim()) newErrors.smartGoal = 'SMART Goal is required.';
        if (!dueDate) newErrors.dueDate = 'Due Date is required.';
        return newErrors;
    };

    const handleSave = () => {
        const validationErrors = validateFields();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        const payload ={
            patient,
            category,
            smartGoal,
            baselineValue,
            unit,
            targetValue,
            dueDate,
            status,
            initialInterventions
        };
        console.log('New goal payload', JSON.stringify(payload, null, 4));
        setShowModal(false);
        // Add logic here to submit the data to your backend or state management
    };

    const handleInputChange = (e, field) => {
        const value = e.target.value;
        const newErrors = { ...errors };

        if (newErrors[field]) {
            delete newErrors[field];
            setErrors(newErrors);
        }

        switch (field) {
            case 'patient':
                setPatient(value);
                break;
            case 'category':
                setCategory(value);
                break;
            case 'smartGoal':
                setSmartGoal(value);
                break;
            case 'baselineValue':
                setBaselineValue(value);
                break;
            case 'unit':
                setUnit(value);
                break;
            case 'targetValue':
                setTargetValue(value);
                break;
            case 'dueDate':
                setDueDate(value);
                break;
            case 'status':
                setStatus(value);
                break;
            case 'initialInterventions':
                setInitialInterventions(value);
                break;
            default:
                break;
        }
    };

    return (
        <RetroModal open={showModal} onClose={() => setShowModal(false)} onSave={handleSave} title="New Goal" large={true}>
            <div className="p-2 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Patient */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="patient">Patient *</label>
                        <select
                            id="patient"
                            value={patient}
                            onChange={(e) => handleInputChange(e, 'patient')}
                            className={`retro-input w-full ${errors.patient ? 'border-red-500' : ''}`}>
                            <option  value="">Select</option>
                            <option selected value="John Doe">John Doe</option>
                        </select>
                        {errors.patient && <p className="mt-1 text-xs text-red-500">{errors.patient}</p>}
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="category">Category *</label>
                        <select
                            id="category"
                            value={category}
                            onChange={(e) => handleInputChange(e, 'category')}
                            className={`retro-input w-full ${errors.category ? 'border-red-500' : ''}`}>
                            {categories.map((item, index) => (<option key={index} value={item}>{item}</option>))}
                        </select>
                        {errors.category && <p className="mt-1 text-xs text-red-500">{errors.category}</p>}
                    </div>
                </div>

                {/* SMART Goal */}
                <div className="mt-4">
                    <label className="block text-sm font-medium text-black" htmlFor="smartGoal">SMART Goal *</label>
                    <input
                        type="text"
                        id="smartGoal"
                        value={smartGoal}
                        onChange={(e) => handleInputChange(e, 'smartGoal')}
                        className={`retro-input w-full ${errors.smartGoal ? 'border-red-500' : ''}`}
                        placeholder="e.g., Ambulate 50m with cane by 9/30 without dizziness"
                    />
                    {errors.smartGoal && <p className="mt-1 text-xs text-red-500">{errors.smartGoal}</p>}
                </div>

                {/* Baseline and Target Value */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mt-4">
                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-black" htmlFor="baselineValue">Baseline value</label>
                        <input
                            type="text"
                            id="baselineValue"
                            value={baselineValue}
                            onChange={(e) => handleInputChange(e, 'baselineValue')}
                            className="retro-input w-full"
                            placeholder="e.g., 10"
                        />
                    </div>
                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-black" htmlFor="unit_placeholder">&nbsp;</label>
                        <input
                            type="text"
                            id="unit"
                            value={unit}
                            onChange={(e) => handleInputChange(e, 'unit')}
                            className="retro-input w-full"
                            placeholder="m / min / %"
                        />
                    </div>
                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-black" htmlFor="targetValue">Target value</label>
                        <input
                            type="text"
                            id="targetValue"
                            value={targetValue}
                            onChange={(e) => handleInputChange(e, 'targetValue')}
                            className="retro-input w-full"
                            placeholder="e.g., 50"
                        />
                    </div>
                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-black" htmlFor="unit_placeholder_2">&nbsp;</label>
                        <input
                            type="text"
                            id="unit"
                            value={unit}
                            onChange={(e) => handleInputChange(e, 'unit')}
                            className="retro-input w-full"
                            placeholder="unit"
                        />
                    </div>
                </div>

                {/* Due By and Status */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="dueDate">Due by *</label>
                        <input
                            type="date"
                            id="dueDate"
                            value={dueDate}
                            onChange={(e) => handleInputChange(e, 'dueDate')}
                            className={`retro-input w-full ${errors.dueDate ? 'border-red-500' : ''}`}
                        />
                        {errors.dueDate && <p className="mt-1 text-xs text-red-500">{errors.dueDate}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="status">Status</label>
                        <select
                            id="status"
                            value={status}
                            onChange={(e) => handleInputChange(e, 'status')}
                            className="retro-input w-full">
                            {statuses.map((item, index) => (<option key={index} value={item}>{item}</option>))}
                        </select>
                    </div>
                </div>

                {/* Initial Interventions */}
                <div className="mt-4">
                    <label className="block text-sm font-medium text-black" htmlFor="initialInterventions">Initial Interventions (optional)</label>
                    <textarea
                        id="initialInterventions"
                        rows="3"
                        value={initialInterventions}
                        onChange={(e) => handleInputChange(e, 'initialInterventions')}
                        className="retro-input w-full"
                        placeholder="One per line, e.g., Gait training 15min BID; Educate on cane safety"
                    ></textarea>
                </div>
            </div>
        </RetroModal>
    );
};

export const RecordProgressModal = ({ showModal, setShowModal, currentGoal }) => {
    const [metricValue, setMetricValue] = useState('');
    const [unit, setUnit] = useState('');
    const [note, setNote] = useState('');
    const [containsPhi, setContainsPhi] = useState(false);

    const [errors, setErrors] = useState({});

    const validateFields = () => {
        const newErrors = {};
        // Add any required field validation here
        return newErrors;
    };

    const handleSave = () => {
        const validationErrors = validateFields();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        const payload = {
            metricValue,
            unit,
            note,
            containsPhi
        };
        console.log('Record progres payload', JSON.stringify(payload, null, 4))
        setShowModal(false);
        // Add logic here to submit the data to your backend or state management
    };

    const handleInputChange = (e, field) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        const newErrors = { ...errors };

        if (newErrors[field]) {
            delete newErrors[field];
            setErrors(newErrors);
        }

        switch (field) {
            case 'metricValue':
                setMetricValue(value);
                break;
            case 'unit':
                setUnit(value);
                break;
            case 'note':
                setNote(value);
                break;
            case 'containsPhi':
                setContainsPhi(value);
                break;
            default:
                break;
        }
    };

    return (
        <RetroModal open={showModal} onClose={() => setShowModal(false)} onSave={handleSave} title="Record Progress">
            <div className="p-2 rounded-lg">
                {/* Goal Info */}
                <div className="mb-4 text-sm text-black">
                    <p className="font-bold text-gray-900">Goal: {currentGoal}</p>
                </div>

                {/* Metric Value and Unit */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="metricValue">Metric value</label>
                        <input
                            type="text"
                            id="metricValue"
                            value={metricValue}
                            onChange={(e) => handleInputChange(e, 'metricValue')}
                            className="retro-input w-full"
                            placeholder="e.g., 50"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="unit">Unit</label>
                        <input
                            type="text"
                            id="unit"
                            value={unit}
                            onChange={(e) => handleInputChange(e, 'unit')}
                            className="retro-input w-full"
                            placeholder="cm²"
                        />
                    </div>
                </div>

                {/* Note */}
                <div className="mt-4">
                    <label className="block text-sm font-medium text-black" htmlFor="note">Note (SOAP optional)</label>
                    <textarea
                        id="note"
                        rows="5"
                        value={note}
                        onChange={(e) => handleInputChange(e, 'note')}
                        className="retro-input w-full"
                        placeholder="S: ...\nO: ...\nA: ...\nP: ..."
                    ></textarea>
                </div>

                {/* Checkbox for PHI */}
                <div className="mt-4 flex items-center">
                    <input
                        type="checkbox"
                        id="containsPhi"
                        checked={containsPhi}
                        onChange={(e) => handleInputChange(e, 'containsPhi')}
                        className="form-checkbox h-4 w-4 text-blue-600 rounded"
                    />
                    <label className="ml-2 block text-sm text-black" htmlFor="containsPhi">Contains PHI beyond minimum necessary</label>
                </div>
            </div>
        </RetroModal>
    );
};

export const AddInterventionModal = ({ showModal, setShowModal }) => {
    const [description, setDescription] = useState('');
    const [frequency, setFrequency] = useState('');
    const [timesOfDay, setTimesOfDay] = useState('');
    const [assignedRole, setAssignedRole] = useState('');
    const [status, setStatus] = useState('Active');

    const [errors, setErrors] = useState({});

    const validateFields = () => {
        const newErrors = {};
        if (!description.trim()) newErrors.description = 'Description is required.';
        if (!frequency) newErrors.frequency = 'Frequency is required.';
        if (!assignedRole) newErrors.assignedRole = 'Assigned Role is required.';
        return newErrors;
    };

    const handleSave = () => {
        const validationErrors = validateFields();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        const payload = {
            description,
            frequency,
            timesOfDay,
            assignedRole,
            status
        };
        console.log('progress payload', JSON.stringify(payload, null, 4));
        setShowModal(false);
    };

    const handleInputChange = (e, field) => {
        const value = e.target.value;
        const newErrors = { ...errors };

        if (newErrors[field]) {
            delete newErrors[field];
            setErrors(newErrors);
        }

        switch (field) {
            case 'description':
                setDescription(value);
                break;
            case 'frequency':
                setFrequency(value);
                break;
            case 'timesOfDay':
                setTimesOfDay(value);
                break;
            case 'assignedRole':
                setAssignedRole(value);
                break;
            case 'status':
                setStatus(value);
                break;
            default:
                break;
        }
    };

    return (
        <RetroModal open={showModal} onClose={() => setShowModal(false)} onSave={handleSave} title="Add Intervention">
            <div className="p-2 rounded-lg">
                {/* Description */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-black" htmlFor="description">Description *</label>
                    <textarea
                        id="description"
                        rows="3"
                        value={description}
                        onChange={(e) => handleInputChange(e, 'description')}
                        className={`retro-input w-full ${errors.description ? 'border-red-500' : ''}`}
                        placeholder="e.g., Gait training 15min BID"
                    ></textarea>
                    {errors.description && <p className="mt-1 text-xs text-red-500">{errors.description}</p>}
                </div>

                {/* Frequency and Times of Day */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="frequency">Frequency *</label>
                        <input
                            type="text"
                            id="frequency"
                            value={frequency}
                            onChange={(e) => handleInputChange(e, 'frequency')}
                            className={`retro-input w-full ${errors.frequency ? 'border-red-500' : ''}`}
                            placeholder="BID"
                        />
                        {errors.frequency && <p className="mt-1 text-xs text-red-500">{errors.frequency}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="timesOfDay">Times of day</label>
                        <input
                            type="text"
                            id="timesOfDay"
                            value={timesOfDay}
                            onChange={(e) => handleInputChange(e, 'timesOfDay')}
                            className="retro-input w-full"
                            placeholder="AM, PM"
                        />
                    </div>
                </div>

                {/* Assigned Role and Status */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="assignedRole">Assigned role *</label>
                        <select
                            id="assignedRole"
                            value={assignedRole}
                            onChange={(e) => handleInputChange(e, 'assignedRole')}
                            className={`retro-input w-full ${errors.assignedRole ? 'border-red-500' : ''}`}
                        >
                            {['CNA', 'PRN', 'PT', 'OT'].map((item, index) => (
                                <option value={item} key={index}>{item}</option>
                            ))}
                        </select>
                        {errors.assignedRole && <p className="mt-1 text-xs text-red-500">{errors.assignedRole}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="status">Status</label>
                        <select
                            id="status"
                            value={status}
                            onChange={(e) => handleInputChange(e, 'status')}
                            className="retro-input w-full">
                            {['Active', 'Paused', 'Completed'].map((item, index) => (
                                <option value={item} key={index}>{item}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>
        </RetroModal>
    );
};

export const ReviewSignModal = ({ showModal, setShowModal, goalData }) => {
    const [signatureData, setSignatureData] = useState("");
    const [isDrawing, setIsDrawing] = useState(false);
    const canvasRef = useRef(null);
    const contextRef = useRef(null);

    // Setup canvas
    useEffect(() => {
        if (!showModal) return;

        const canvas = canvasRef.current;
        if (canvas) {
            const context = canvas.getContext("2d");
            const width = canvas.offsetWidth;
            const height = canvas.offsetHeight;
            canvas.width = width;
            canvas.height = height;

            context.lineCap = "round";
            context.strokeStyle = "black";
            context.lineWidth = 2;
            contextRef.current = context;
        }
    }, [showModal]);

    const startDrawing = (e) => {
        if (!contextRef.current) return;

        const { x, y } = getPosition(e);
        contextRef.current.beginPath();
        contextRef.current.moveTo(x, y);
        setIsDrawing(true);
        e.preventDefault();
    };

    const draw = (e) => {
        if (!isDrawing || !contextRef.current) return;

        const { x, y } = getPosition(e);
        contextRef.current.lineTo(x, y);
        contextRef.current.stroke();
        e.preventDefault();
    };

    const stopDrawing = (e) => {
        if (!isDrawing || !contextRef.current) return;
        contextRef.current.closePath();
        setIsDrawing(false);

        const canvas = canvasRef.current;
        setSignatureData(canvas.toDataURL("image/png"));
        if (e) e.preventDefault();
    };

    const getPosition = (e) => {
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();

        if (e.touches) {
            return {
                x: e.touches[0].clientX - rect.left,
                y: e.touches[0].clientY - rect.top,
            };
        } else {
            return {
                x: e.nativeEvent.offsetX,
                y: e.nativeEvent.offsetY,
            };
        }
    };

    const clearSignature = () => {
        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");
        context.clearRect(0, 0, canvas.width, canvas.height);
        setSignatureData("");
    };

    const handleSave = () => {
        if (signatureData) {
            const signedGoal = {
                ...goalData,
                signature: signatureData,
                signedAt: new Date().toISOString(),
            };
            console.log("Signed goal:", JSON.stringify(signedGoal, null, 4));
            setShowModal(false);

        } else {
            alert("Signature is required before saving.");
        }
    };

    return (
        <RetroModal
            open={showModal}
            onClose={() => setShowModal(false)}
            onSave={handleSave}
            title="Review & Sign">
            <div className="p-2 rounded-lg">
                {/* Goal Review Section */}
                <div className="mb-4 text-sm text-black space-y-1">
                    <p className="font-bold text-gray-900">{goalData?.title || "Goal Title"}</p>
                    <p>{goalData?.details || "Baseline: — · Target: — · Due: —"}</p>
                    <p>Status: {goalData?.status || "—"}</p>
                    <p>
                        Progress: {goalData?.progress ?? 0}% · {goalData?.lastProgress || "Last: —"}
                    </p>
                    <p>Category: {goalData?.category || "—"}</p>
                    <p>
                        Created By: {goalData?.createdBy || "—"} · {goalData?.createdAt || "—"}
                    </p>
                </div>

                {/* Signature Section */}
                <div className="mt-4">
                    <label className="block text-sm font-medium text-black mb-2">Signature</label>
                    <div className="border border-gray-300 rounded-md p-1 bg-white">
                        <canvas
                            ref={canvasRef}
                            className="w-full h-40 border border-dashed border-gray-400 rounded-md cursor-crosshair"
                            onMouseDown={startDrawing}
                            onMouseMove={draw}
                            onMouseUp={stopDrawing}
                            onMouseLeave={stopDrawing}
                            onTouchStart={startDrawing}
                            onTouchMove={draw}
                            onTouchEnd={stopDrawing}
                        ></canvas>
                    </div>
                    <div className="flex justify-end mt-2">
                        <button
                            type="button"
                            onClick={clearSignature}
                            className="text-xs text-blue-600 hover:text-blue-800">
                            Clear Signature
                        </button>
                    </div>

                    {/* Signature preview */}
                    {signatureData && (
                        <div className="mt-4">
                            <p className="text-xs text-gray-500">Preview:</p>
                            <img src={signatureData} alt="Signature preview" className="border rounded-md" />
                        </div>
                    )}
                </div>
            </div>
        </RetroModal>
    );
};

export const AuditLogsModal = ({ showModal, setShowModal, auditLogsData }) => {
    // Mock data if no data is provided
    const defaultData = [
        { time: '9/11/2025, 1:49:05 PM', user: 'RN Taylor (RN)', action: 'auto_lock', goal: '—', details: '{}' },
        { time: '9/11/2025, 1:33:04 PM', user: 'RN Taylor (RN)', action: 'auto_lock', goal: '—', details: '{}' },
        { time: '9/11/2025, 1:30:10 PM', user: 'RN Taylor (RN)', action: 'privacy_on', goal: '—', details: '{}' },
        { time: '9/11/2025, 1:30:10 PM', user: 'RN Taylor (RN)', action: 'goal_sign', goal: 'g3', details: '{}' },
        { time: '9/11/2025, 1:29:16 PM', user: 'RN Taylor (RN)', action: 'auto_lock', goal: '—', details: '{}' },
        { time: '9/11/2025, 1:11:17 PM', user: 'RN Taylor (RN)', action: 'auto_lock', goal: '—', details: '{}' },
        { time: '9/11/2025, 1:00:51 PM', user: 'RN Taylor (RN)', action: 'auto_lock', goal: '—', details: '{}' },
        { time: '9/11/2025, 12:58:20 PM', user: 'RN Taylor (RN)', action: 'privacy_on', goal: '—', details: '{}' },
        { time: '9/11/2025, 12:58:01 PM', user: 'RN Taylor (RN)', action: 'intervention_add', goal: 'g3', details: '{"role":"CNA"}' },
        { time: '9/11/2025, 12:58:01 PM', user: 'RN Taylor (RN)', action: 'privacy_on', goal: '—', details: '{}' },
        { time: '9/11/2025, 12:47:21 PM', user: 'RN Taylor (RN)', action: 'auto_lock', goal: '—', details: '{}' },
        { time: '9/11/2025, 12:41:22 PM', user: 'RN Taylor (RN)', action: 'privacy_on', goal: '—', details: '{}' },
        { time: '9/11/2025, 12:41:20 PM', user: 'RN Taylor (RN)', action: 'privacy_on', goal: '—', details: '{}' },
    ];

    const logs = auditLogsData || defaultData;

    return (
        <RetroModal open={showModal} onClose={() => setShowModal(false)} title="Audit Logs">
            <div className="">
                <div className="overflow-auto border">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="sticky table-background-color  top-0">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Time
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    User
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Action
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Goal
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Details
                                </th>
                            </tr>
                        </thead>
                        <tbody className="background-color divide-y divide-gray-200 text-sm text-gray-700">
                            {logs.map((log, index) => (
                                <tr key={index}>
                                    <td className="px-6 py-4 whitespace-nowrap">{log.time}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{log.user}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{log.action}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{log.goal}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{log.details}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </RetroModal>
    );
};

//INCIDENT MODAL
export const NewIncidentModal = ({ showModal, setShowModal }) => {
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('');
    const [severity, setSeverity] = useState('');
    const [occurredAt, setOccurredAt] = useState('');
    const [location, setLocation] = useState('');
    const [client, setClient] = useState('');
    const [reporter, setReporter] = useState('');
    const [assignTo, setAssignTo] = useState('');
    const [description, setDescription] = useState('');

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (showModal) {
            setOccurredAt('2025-09-16T13:03');
        }
    }, [showModal]);

    const validateFields = () => {
        const newErrors = {};
        if (!title.trim()) newErrors.title = 'Title is required.';
        if (!category.trim()) newErrors.category = 'Category is required.';
        if (!severity.trim()) newErrors.severity = 'Severity is required.';
        if (!occurredAt) newErrors.occurredAt = 'Occurred At time is required.';
        return newErrors;
    };

    const handleSave = () => {
        const validationErrors = validateFields();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        const payLoad = {
            title,
            category,
            severity,
            occurredAt,
            location,
            client,
            reporter,
            assignTo,
            description,
        };
        console.log('IncidentPayload', JSON.stringify(payLoad, null, 4))
        setShowModal(false);
    };

    const handleInputChange = (e, field) => {
        const value = e.target.value;
        const newErrors = { ...errors };

        if (newErrors[field]) {
            delete newErrors[field];
            setErrors(newErrors);
        }

        switch (field) {
            case 'title':
                setTitle(value);
                break;
            case 'category':
                setCategory(value);
                break;
            case 'severity':
                setSeverity(value);
                break;
            case 'occurredAt':
                setOccurredAt(value);
                break;
            case 'location':
                setLocation(value);
                break;
            case 'client':
                setClient(value);
                break;
            case 'reporter':
                setReporter(value);
                break;
            case 'assignTo':
                setAssignTo(value);
                break;
            case 'description':
                setDescription(value);
                break;
            default:
                break;
        }
    };

    return (
        <RetroModal open={showModal} onClose={() => setShowModal(false)} onSave={handleSave} title="New Incident" large={true}>
            <div className="p-2 rounded-lg">
                {/* Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Title */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="title">Title</label>
                        <input
                            type="text"
                            id="title"
                            value={title}
                            onChange={(e) => handleInputChange(e, 'title')}
                            className={`retro-input w-full ${errors.title ? 'border-red-500' : ''}`}
                            placeholder="" />
                        {errors.title && <p className="mt-1 text-xs text-red-500">{errors.title}</p>}
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="category">Category</label>
                        <select
                            id="category"
                            value={category}
                            onChange={(e) => handleInputChange(e, 'category')}
                            className={`retro-input w-full ${errors.category ? 'border-red-500' : ''}`}>
                            <option value="Fall">Fall</option>
                            <option value="Medical Error">Medical Error</option>
                            <option value="Behavior">Behavior</option>
                            <option value="Pressure Injury">Pressure Injury</option>
                            <option value="Equipment">Equipment</option>
                            <option value="Others">Others</option>
                        </select>
                        {errors.category && <p className="mt-1 text-xs text-red-500">{errors.category}</p>}
                    </div>

                    {/* Severity */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="severity">Severity</label>
                        <select
                            id="severity"
                            value={severity}
                            onChange={(e) => handleInputChange(e, 'severity')}
                            className={`retro-input w-full ${errors.severity ? 'border-red-500' : ''}`}>
                            <option value="Low">Low</option>
                            <option value="Moderate">Moderate</option>
                            <option value="High">High</option>
                            <option value="Crital">Crital</option>
                        </select>
                        {errors.severity && <p className="mt-1 text-xs text-red-500">{errors.severity}</p>}
                    </div>

                    {/* Occurred At */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="occurredAt">Occurred at</label>
                        <input
                            type="datetime-local"
                            id="occurredAt"
                            value={occurredAt}
                            onChange={(e) => handleInputChange(e, 'occurredAt')}
                            className={`retro-input w-full ${errors.occurredAt ? 'border-red-500' : ''}`} />
                        {errors.occurredAt && <p className="mt-1 text-xs text-red-500">{errors.occurredAt}</p>}
                    </div>

                    {/* Location */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="location">Location</label>
                        <input
                            type="text"
                            id="location"
                            value={location}
                            onChange={(e) => handleInputChange(e, 'location')}
                            className="retro-input w-full"
                            placeholder="e.g., Room 204" />
                    </div>

                    {/* Client */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="client">Client</label>
                        <input
                            type="text"
                            id="client"
                            value={client}
                            onChange={(e) => handleInputChange(e, 'client')}
                            className="retro-input w-full"
                            placeholder="Name or ID" />
                    </div>

                    {/* Reporter */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="reporter">Reporter</label>
                        <input
                            type="text"
                            id="reporter"
                            value={reporter}
                            onChange={(e) => handleInputChange(e, 'reporter')}
                            className="retro-input w-full"
                            placeholder="Staff name" />
                    </div>

                    {/* Assign to */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="assignTo">Assign to</label>
                        <select
                            id="assignTo"
                            value={assignTo}
                            onChange={(e) => handleInputChange(e, 'assignTo')}
                            className="retro-input w-full">
                            <option value="RN Taylor">RN Taylor</option>
                        </select>
                    </div>
                </div>

                {/* Description */}
                <div className="mt-4">
                    <label className="block text-sm font-medium text-black" htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        rows="3"
                        value={description}
                        onChange={(e) => handleInputChange(e, 'description')}
                        className="retro-input w-full"
                        placeholder=""></textarea>
                </div>
            </div>
        </RetroModal>
    );
};

export const ViewIncidentModal = ({ showModal, setShowModal, incidentData, setIncidentData }) => {
    const [note, setNote] = useState('');

    const handleSaveNote = () => {
        if (note.trim()) {
            const now = new Date();
            const newTimelineItem = {
                timestamp: now.toLocaleString(),
                author: 'RN Taylor',
                note: note.trim(),
            };

            setIncidentData(prevData => {
                if (!prevData) return prevData;
                return {
                    ...prevData,
                    timeline: [...(prevData.timeline || []), newTimelineItem],
                };
            });
            setNote('');
        }
    };

    return (
        <RetroModal open={showModal} onClose={() => setShowModal(false)} title="View Incident">
            <div className="p-4 rounded-lg">
                <div className="text-sm text-gray-700 mb-4">
                    <p className="mb-2">Occurred {incidentData?.occurredAt} · Reported {incidentData?.reportedAt}</p>
                    <h2 className="text-[16px] font-semibold text-gray-900 mb-2">{incidentData?.title}</h2>

                    <div className="flex flex-row flex-wrap gap-2 mb-4">
                        {incidentData?.tags?.map((tag, index) => (
                            <span key={index} className="px-3 py-1 text-xs font-semibold rounded-full border border-gray-300 text-gray-600 bg-white shadow-sm">
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 text-sm text-gray-800">
                        <div>
                            <span className="font-semibold">Location:</span> {incidentData?.location}
                        </div>
                        <div>
                            <span className="font-semibold">Client:</span> {incidentData?.client}
                        </div>
                        <div>
                            <span className="font-semibold">Reporter:</span> {incidentData?.reporter}
                        </div>
                        <div>
                            <span className="font-semibold">Assigned:</span> {incidentData?.assigned}
                        </div>
                    </div>
                    <p className="mt-4 text-gray-900">{incidentData?.description}</p>
                    <p className="mt-4 text-sm font-semibold text-blue-600">{incidentData?.attachment}</p>
                </div>

                {/* Timeline Section */}
                <div className="mt-6 border-t pt-4 border-gray-200">
                    <h3 className="font-bold text-[16px] mb-2 text-gray-900">Timeline</h3>
                    {incidentData?.timeline?.map((item, index) => (
                        <div key={index} className="mb-2 text-sm text-gray-700">
                            <span className="">{item.timestamp} — {item.author}</span>
                            <p className="">{item.note}</p>
                        </div>
                    ))}

                    {/* Add Note to Timeline */}
                    <div className="flex mt-4 items-center gap-2">
                        <input
                            className="retro-input flex-grow"
                            rows="2"
                            placeholder="Add a note to timeline"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                        />
                        <button className="retro-btn px-4 py-1" onClick={handleSaveNote}>Add</button>
                    </div>
                </div>
            </div>
        </RetroModal>
    );
};

export const EditIncidentModal = ({ showModal, setShowModal, incidentData }) => {
    const initialFormState = {
        title: '',
        category: 'Behavior',
        severity: 'Moderate',
        occurredAt: '',
        location: '',
        client: '',
        reporter: '',
        assignTo: 'RN Taylor',
        description: ''
    };
    const [formData, setFormData] = useState(initialFormState);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (showModal && incidentData) {
            setFormData({
                title: incidentData?.title || '',
                category: incidentData?.category || 'Behavior',
                severity: incidentData?.severity || 'Moderate',
                occurredAt: incidentData?.occurredAt || '',
                location: incidentData?.location || '',
                client: incidentData?.client || '',
                reporter: incidentData?.reporter || '',
                assignTo: incidentData?.assigned || 'RN Taylor',
                description: incidentData?.description || ''
            });
        }
    }, [showModal, incidentData]);

    const validateFields = () => {
        const newErrors = {};
        if (!formData.title.trim()) newErrors.title = 'Title is required.';
        if (!formData.category.trim()) newErrors.category = 'Category is required.';
        if (!formData.severity.trim()) newErrors.severity = 'Severity is required.';
        if (!formData.occurredAt) newErrors.occurredAt = 'Occurred At time is required.';
        return newErrors;
    };

    const handleSave = () => {
        const validationErrors = validateFields();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        console.log(formData);
        setShowModal(false);
        // Add logic here to submit the updated data, for example:
        // api.updateIncident(formData);
    };

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [id]: value
        }));

        // Clear the specific error for the field being edited
        if (errors[id]) {
            setErrors(prevErrors => {
                const newErrors = { ...prevErrors };
                delete newErrors[id];
                return newErrors;
            });
        }
    };

    return (
        <RetroModal open={showModal} onClose={() => setShowModal(false)} onSave={handleSave} title="Edit Incident" large={true}>
            <div className="p-2 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {/* Title */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="title">Title</label>
                        <input
                            type="text"
                            id="title"
                            value={formData.title}
                            onChange={handleInputChange}
                            className={`retro-input w-full ${errors.title ? 'border-red-500' : ''}`}
                        />
                        {errors.title && <p className="mt-1 text-xs text-red-500">{errors.title}</p>}
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="category">Category</label>
                        <select
                            id="category"
                            value={formData.category}
                            onChange={handleInputChange}
                            className={`retro-input w-full ${errors.category ? 'border-red-500' : ''}`}
                        >
                            <option value="Behavior">Behavior</option>
                            <option value="Fall">Fall</option>
                        </select>
                        {errors.category && <p className="mt-1 text-xs text-red-500">{errors.category}</p>}
                    </div>

                    {/* Severity */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="severity">Severity</label>
                        <select
                            id="severity"
                            value={formData.severity}
                            onChange={handleInputChange}
                            className={`retro-input w-full ${errors.severity ? 'border-red-500' : ''}`}
                        >
                            <option value="Moderate">Moderate</option>
                            <option value="High">High</option>
                        </select>
                        {errors.severity && <p className="mt-1 text-xs text-red-500">{errors.severity}</p>}
                    </div>

                    {/* Occurred At */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="occurredAt">Occurred at</label>
                        <input
                            type="datetime-local"
                            id="occurredAt"
                            value={formData.occurredAt}
                            onChange={handleInputChange}
                            className={`retro-input w-full ${errors.occurredAt ? 'border-red-500' : ''}`}
                        />
                        {errors.occurredAt && <p className="mt-1 text-xs text-red-500">{errors.occurredAt}</p>}
                    </div>

                    {/* Location */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="location">Location</label>
                        <input
                            type="text"
                            id="location"
                            value={formData.location}
                            onChange={handleInputChange}
                            className="retro-input w-full"
                        />
                    </div>

                    {/* Client */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="client">Client</label>
                        <input
                            type="text"
                            id="client"
                            value={formData.client}
                            onChange={handleInputChange}
                            className="retro-input w-full"
                        />
                    </div>

                    {/* Reporter */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="reporter">Reporter</label>
                        <input
                            type="text"
                            id="reporter"
                            value={formData.reporter}
                            onChange={handleInputChange}
                            className="retro-input w-full"
                        />
                    </div>

                    {/* Assign to */}
                    <div>
                        <label className="block text-sm font-medium text-black" htmlFor="assignTo">Assign to</label>
                        <select
                            id="assignTo"
                            value={formData.assignTo}
                            onChange={handleInputChange}
                            className="retro-input w-full"
                        >
                            <option value="RN Taylor">RN Taylor</option>
                        </select>
                    </div>
                </div>

                {/* Description */}
                <div className="mt-4">
                    <label className="block text-sm font-medium text-black" htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        rows="3"
                        value={formData.description}
                        onChange={handleInputChange}
                        className="retro-input w-full"
                    ></textarea>
                </div>
            </div>
        </RetroModal>
    );
};

export const ResolveIncidentModal = ({ showModal, setShowModal, incidentData }) => {
    // Define the initial state for the form, including a default for the resolvedAt time
    const initialFormState = {
        rootCause: '',
        correctiveActions: '',
        resolutionSummary: '',
        resolvedAt: new Date().toISOString().slice(0, 16),
    };

    const [formData, setFormData] = useState(initialFormState);
    const [errors, setErrors] = useState({});

    // This useEffect is not strictly necessary for this modal but is included
    // for consistency with the EditIncidentModal and for future-proofing.
    // It would be useful if you wanted to pre-populate data from the incident.
    useEffect(() => {
        if (showModal) {
            // Reset form data to initial state each time the modal is opened
            setFormData(initialFormState);
            setErrors({});
        }
    }, [showModal]);

    const validateFields = () => {
        const newErrors = {};
        if (!formData.resolvedAt) newErrors.resolvedAt = 'Resolved At time is required.';
        if (!formData.resolutionSummary.trim()) newErrors.resolutionSummary = 'Resolution Summary is required.';
        return newErrors;
    };

    const handleSave = () => {
        const validationErrors = validateFields();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        const payload = {
            ...formData,
            incidentId: incidentData?.id, 
        };

        console.log('Resolve payload', JSON.stringify(payload, null, 4));

        setShowModal(false);
    };

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [id]: value
        }));

        if (errors[id]) {
            setErrors(prevErrors => {
                const newErrors = { ...prevErrors };
                delete newErrors[id];
                return newErrors;
            });
        }
    };

    return (
        <RetroModal open={showModal} onClose={() => setShowModal(false)} onSave={handleSave} title="Resolve Incident" large={true}>
            <div className="p-2 rounded-lg">
                {/* Root Cause */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-black" htmlFor="rootCause">Root cause (optional)</label>
                    <input
                        type="text"
                        id="rootCause"
                        placeholder="e.g., Wet floor not flagged"
                        value={formData.rootCause}
                        onChange={handleInputChange}
                        className="retro-input w-full"
                    />
                </div>

                {/* Corrective Actions */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-black" htmlFor="correctiveActions">Corrective actions</label>
                    <textarea
                        id="correctiveActions"
                        rows="3"
                        placeholder="One per line"
                        value={formData.correctiveActions}
                        onChange={handleInputChange}
                        className="retro-input w-full"
                    ></textarea>
                </div>

                {/* Resolution Summary */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-black" htmlFor="resolutionSummary">Resolution summary</label>
                    <textarea
                        id="resolutionSummary"
                        rows="3"
                        placeholder="Outcome, follow-up, notifications"
                        value={formData.resolutionSummary}
                        onChange={handleInputChange}
                        className={`retro-input w-full ${errors.resolutionSummary ? 'border-red-500' : ''}`}
                    ></textarea>
                    {errors.resolutionSummary && <p className="mt-1 text-xs text-red-500">{errors.resolutionSummary}</p>}
                </div>

                {/* Resolved At */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-black" htmlFor="resolvedAt">Resolved at</label>
                    <input
                        type="datetime-local"
                        id="resolvedAt"
                        value={formData.resolvedAt}
                        onChange={handleInputChange}
                        className={`retro-input w-full ${errors.resolvedAt ? 'border-red-500' : ''}`}
                    />
                    {errors.resolvedAt && <p className="mt-1 text-xs text-red-500">{errors.resolvedAt}</p>}
                </div>
            </div>
        </RetroModal>
    );
};

//NOTES MODAL
export const ViewNotesModal = ({ showModal, setShowModal, noteData }) => {

    if (!noteData) return null;

    return (
        <RetroModal open={showModal} onClose={() => setShowModal(false)} title="View Notes">
            <div className="p-4 rounded-lg text-gray-700">
                <div className="text-sm mb-4">
                    <p className="mb-2">
                        Created {noteData.time} · Updated {noteData.updated} · {noteData.author}
                    </p>
                    <div className="flex flex-row flex-wrap gap-2 mb-4">
                        <span className="px-3 py-1 text-xs font-semibold rounded-full border border-gray-300 text-gray-600 bg-white shadow-sm">
                            {noteData.tag}
                        </span>
                        <span className="px-3 py-1 text-xs font-semibold rounded-full border border-gray-300 text-gray-600 bg-white shadow-sm">
                            {noteData.status}
                        </span>
                        <span className="px-3 py-1 text-xs font-semibold rounded-full border border-gray-300 text-gray-600 bg-white shadow-sm">
                            Signed
                        </span>
                    </div>
                    <p className="text-gray-900 font-semibold text-[16px] mb-2">Patient: {noteData.patient}</p>
                    <p className="text-gray-900 font-semibold text-[16px] mb-2">{noteData.title}</p>
                    <p className="mt-4 text-gray-900">{noteData.summary}</p>
                </div>

                <div className="mt-6 p-4 border">
                    <h3 className="font-semibold text-gray-900 mb-2">Addenda</h3>
                    {noteData.addenda && noteData.addenda.length > 0 ? (
                        noteData.addenda.map((item, index) => (
                            <div key={index} className="mb-2 text-sm">
                                <span className="font-semibold">{item.timestamp} — {item.author}</span>
                                <p className="">{item.text}</p>
                            </div>
                        ))
                    ) : (
                        <p className="text-sm italic text-gray-500">No addenda have been added yet.</p>
                    )}
                </div>
            </div>
        </RetroModal>
    );
};

export const NewNotesModal = ({ showModal, setShowModal }) => {
    const [note, setNote] = useState({
        patient: '',
        type: 'eMAR',
        title: '',
        summary: '',
        tags: '',
    });
    const [showPreview, setShowPreview] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNote(prevNote => ({ ...prevNote, [name]: value }));
    };

    const handleSave = () => {
            const newNote = {
                ...note,
                time: new Date().toLocaleString(),
                updated: new Date().toLocaleString(),
                author: 'RN Taylor', 
                status: 'Draft',
                addenda: [],
            };
            console.log('notes pyaload', JSON.stringify(newNote, null, 4));
            setShowModal(false);
            setNote({ patient: '', type: 'eMAR', title: '', summary: '', tags: '' }); // Reset form
    };

    const noteTypes = ['eMAR', 'ADL', 'Progress (SOAP)', 'Incident'];

    return (
        <RetroModal open={showModal} onClose={() => setShowModal(false)} onSave={handleSave} large={true} title="New Note">
            <div className="p-4 rounded-lg">
                <div className="mb-4">
                    {/* Type Field */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Type</label>
                        <select
                            name="type"
                            value={note.type}
                            onChange={handleInputChange}
                            className="retro-input py-[6px] w-full mt-1">
                            {noteTypes.map((type) => (
                                <option key={type} value={type}>{type}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Title Field */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700">Title</label>
                    <input
                        type="text"
                        name="title"
                        value={note.title}
                        onChange={handleInputChange}
                        className="retro-input w-full mt-1"/>
                </div>

                {/* Note and Preview Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Note</label>
                        <textarea
                            name="summary"
                            value={note.summary}
                            onChange={handleInputChange}
                            className="retro-input w-full h-40 mt-1"
                        ></textarea>
                    </div>
                    <div>
                        <div className="flex gap-5 justify-end items-center">
                            <label className="block text-sm font-medium text-gray-700">Preview</label>
                            <div className="flex items-center text-xs text-gray-500">
                                <input
                                    type="checkbox"
                                    checked={showPreview}
                                    onChange={(e) => setShowPreview(e.target.checked)}
                                    className="mr-1"
                                />
                                Preview
                            </div>
                        </div>
                        <div className="retro-input w-full h-40 mt-1 p-2 bg-gray-50 overflow-auto">
                            {note.summary || 'Your note preview will appear here.'}
                        </div>
                    </div>
                </div>

                {/* Tags Field */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700">Tags (comma separated)</label>
                    <input
                        type="text"
                        name="tags"
                        value={note.tags}
                        onChange={handleInputChange}
                        className="retro-input w-full mt-1"/>
                </div>
            </div>
        </RetroModal>
    );
};

export const AddendumModal = ({ showModal, setShowModal }) => {
    const [addendumText, setAddendumText] = useState('');

    const handleSave = () => {
        console.log('addendumText payload', JSON.stringify(addendumText, null, 4))
    }
    

    return (
        <RetroModal open={showModal} onClose={() => setShowModal(false)} onSave={handleSave} title="Add Addendum">
            <div className="p-4 rounded-lg">
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Addendum</label>
                    <textarea
                        className="retro-input w-full h-40"
                        value={addendumText}
                        onChange={(e) => setAddendumText(e.target.value)}
                        placeholder="Enter your addendum here..."
                    ></textarea>
                </div>
            </div>
        </RetroModal>
    );
};

export const SignNotesModal = ({ showModal, setShowModal }) => {
    const [signatureData, setSignatureData] = useState("");
    const [isDrawing, setIsDrawing] = useState(false);
    const canvasRef = useRef(null);
    const contextRef = useRef(null);

    // Setup canvas
    useEffect(() => {
        if (!showModal) return;

        const canvas = canvasRef.current;
        if (canvas) {
            const context = canvas.getContext("2d");
            const width = canvas.offsetWidth;
            const height = canvas.offsetHeight;
            canvas.width = width;
            canvas.height = height;

            context.lineCap = "round";
            context.strokeStyle = "black";
            context.lineWidth = 2;
            contextRef.current = context;
        }
    }, [showModal]);

    const startDrawing = (e) => {
        if (!contextRef.current) return;

        const { x, y } = getPosition(e);
        contextRef.current.beginPath();
        contextRef.current.moveTo(x, y);
        setIsDrawing(true);
        e.preventDefault();
    };

    const draw = (e) => {
        if (!isDrawing || !contextRef.current) return;

        const { x, y } = getPosition(e);
        contextRef.current.lineTo(x, y);
        contextRef.current.stroke();
        e.preventDefault();
    };

    const stopDrawing = (e) => {
        if (!isDrawing || !contextRef.current) return;
        contextRef.current.closePath();
        setIsDrawing(false);

        const canvas = canvasRef.current;
        setSignatureData(canvas.toDataURL("image/png"));
        if (e) e.preventDefault();
    };

    const getPosition = (e) => {
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();

        if (e.touches) {
            return {
                x: e.touches[0].clientX - rect.left,
                y: e.touches[0].clientY - rect.top,
            };
        } else {
            return {
                x: e.nativeEvent.offsetX,
                y: e.nativeEvent.offsetY,
            };
        }
    };

    const clearSignature = () => {
        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");
        context.clearRect(0, 0, canvas.width, canvas.height);
        setSignatureData("");
    };

    const handleSave = () => {
        if (signatureData) {
            const signedGoal = {
                ...goalData,
                signature: signatureData,
                signedAt: new Date().toISOString(),
            };
            console.log("Signed goal:", signedGoal);
            setShowModal(false);

        } else {
            alert("Signature is required before saving.");
        }
    };

    return (
        <RetroModal
            open={showModal}
            onClose={() => setShowModal(false)}
            onSave={handleSave}
            title="Sign Notes">
            <div className="p-2 rounded-lg">
                {/* Signature Section */}
                <div className="mt-4">
                    <label className="block text-sm font-medium text-black mb-2">Signature</label>
                    <div className="border border-gray-300 rounded-md p-1 bg-white">
                        <canvas
                            ref={canvasRef}
                            className="w-full h-40 border border-dashed border-gray-400 rounded-md cursor-crosshair"
                            onMouseDown={startDrawing}
                            onMouseMove={draw}
                            onMouseUp={stopDrawing}
                            onMouseLeave={stopDrawing}
                            onTouchStart={startDrawing}
                            onTouchMove={draw}
                            onTouchEnd={stopDrawing}
                        ></canvas>
                    </div>
                    <div className="flex justify-end mt-2">
                        <button
                            type="button"
                            onClick={clearSignature}
                            className="text-xs text-blue-600 hover:text-blue-800">
                            Clear Signature
                        </button>
                    </div>

                    {/* Signature preview */}
                    {signatureData && (
                        <div className="mt-4">
                            <p className="text-xs text-gray-500">Preview:</p>
                            <img src={signatureData} alt="Signature preview" className="border rounded-md" />
                        </div>
                    )}
                </div>
            </div>
        </RetroModal>
    );
};

export const ActivityLogsModal = ({ showModal, setShowModal }) => {
    // Mock data if no data is provided
    const defaultData = [
        { time: '9/11/2025, 1:49:05 PM', user: 'RN Taylor (RN)', action: 'auto_lock', goal: '—', details: '{}' },
        { time: '9/11/2025, 1:33:04 PM', user: 'RN Taylor (RN)', action: 'auto_lock', goal: '—', details: '{}' },
        { time: '9/11/2025, 1:30:10 PM', user: 'RN Taylor (RN)', action: 'privacy_on', goal: '—', details: '{}' },
        { time: '9/11/2025, 1:30:10 PM', user: 'RN Taylor (RN)', action: 'goal_sign', goal: 'g3', details: '{}' },
        { time: '9/11/2025, 1:29:16 PM', user: 'RN Taylor (RN)', action: 'auto_lock', goal: '—', details: '{}' },
        { time: '9/11/2025, 1:11:17 PM', user: 'RN Taylor (RN)', action: 'auto_lock', goal: '—', details: '{}' },
        { time: '9/11/2025, 1:00:51 PM', user: 'RN Taylor (RN)', action: 'auto_lock', goal: '—', details: '{}' },
        { time: '9/11/2025, 12:58:20 PM', user: 'RN Taylor (RN)', action: 'privacy_on', goal: '—', details: '{}' },
        { time: '9/11/2025, 12:58:01 PM', user: 'RN Taylor (RN)', action: 'intervention_add', goal: 'g3', details: '{"role":"CNA"}' },
        { time: '9/11/2025, 12:58:01 PM', user: 'RN Taylor (RN)', action: 'privacy_on', goal: '—', details: '{}' },
        { time: '9/11/2025, 12:47:21 PM', user: 'RN Taylor (RN)', action: 'auto_lock', goal: '—', details: '{}' },
        { time: '9/11/2025, 12:41:22 PM', user: 'RN Taylor (RN)', action: 'privacy_on', goal: '—', details: '{}' },
        { time: '9/11/2025, 12:41:20 PM', user: 'RN Taylor (RN)', action: 'privacy_on', goal: '—', details: '{}' },
    ];

    const logs = defaultData;

    return (
        <RetroModal open={showModal} onClose={() => setShowModal(false)} title="Activity Logs">
            <div className="">
                <div className="overflow-auto border">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="sticky table-background-color  top-0">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Time
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    User
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Action
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Goal
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Details
                                </th>
                            </tr>
                        </thead>
                        <tbody className="background-color divide-y divide-gray-200 text-sm text-gray-700">
                            {logs.map((log, index) => (
                                <tr key={index}>
                                    <td className="px-6 py-4 whitespace-nowrap">{log.time}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{log.user}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{log.action}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{log.goal}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{log.details}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </RetroModal>
    );
};

//Vital Modal

export const NewPocVitalsModal = ({ showModal, setShowModal,setReload,reload }) => {
    // State variables for each vital sign and other form data
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [bloodPressure, setBloodPressure] = useState('');
    const [pulse, setPulse] = useState('');
    const [temperature, setTemperature] = useState('');
    const [o2, setO2] = useState('');
    const [painScale, setPainScale] = useState('');
    const [bloodSuger, setBloodSuger] = useState('');
    const [errors, setErrors] = useState({});
    const {clientId} = useParams();

    // Autofill date and time on modal open
    useEffect(() => {
        if (showModal) {
            const now = new Date();
            const today = now.toISOString().slice(0, 10); // YYYY-MM-DD
            const currentTime = now.toTimeString().slice(0, 5); // HH:MM
            setDate(today);
            setTime(currentTime);
        }
    }, [showModal]);

    // Simple validation
    const validateFields = () => {
        const newErrors = {};
        if (!bloodPressure.trim()) newErrors.bloodPressure = 'Blood Pressure is required.';
        if (!pulse.trim()) newErrors.pulse = 'Pulse is required.';
        if (!temperature.trim()) newErrors.temperature = 'Temperature is required.';
        if (!o2.trim()) newErrors.o2 = 'O2 Saturation is required.';
        const painNumber = Number(painScale);
        if (painScale.trim() === '' || isNaN(painNumber) || painNumber < 0 || painNumber > 10) {
            newErrors.painScale = 'Pain Scale must be a number between 0 and 10.';
        }
        return newErrors;
    };
    const [loading, setLoading] = useState(false);
    const[showPopUp, setShowPopUp] = useState(false);
    const[popUpTitle, setPopUpTitle] = useState('');
    const[popUpMessage, setPopUpMessage] = useState('');
    const handleSave = async () => {
        try{
            setLoading(true);
            const validationErrors = validateFields();
            if (Object.keys(validationErrors).length > 0) {
                setErrors(validationErrors);
                return;
            }
            const payload = { date, time, bloodPressure, pulse, temperature, o2, painScale }
            const requestBody ={
                clientVitals: [payload],
            }
            console.log('requestBody:', JSON.stringify(requestBody, null, 4));
            const response = await axios.patch(`https://api.clockincare.com/Client/${clientId}`,requestBody, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            if(response){
                setShowPopUp(true);
                setPopUpTitle('Client Form');
                setPopUpMessage('Client vitals updated successfully!');
                setReload(!reload);
                setShowModal(false);
            }
        }catch(error){
            console.log('error updating client',error);
            setShowPopUp(true);
            setPopUpTitle('Client Form');
            setPopUpMessage('Unable to update client vitals!');
        }finally{
            setLoading(false);
        }
    };

    // Generic input change handler to clear errors and update state
    const handleInputChange = (e, field) => {
        const value = e.target.value;
        const newErrors = { ...errors };

        if (newErrors[field]) {
            delete newErrors[field];
            setErrors(newErrors);
        }

        switch (field) {
            case 'bloodPressure':
                setBloodPressure(value);
                break;
            case 'pulse':
                setPulse(value);
                break;
            case 'temperature':
                setTemperature(value);
                break;
            case 'o2':
                setO2(value);
            case 'bloodSuger':
                setBloodSuger(value);
                break;
            case 'painScale':
                setPainScale(value);
                break;
            default:
                break;
        }
    };

    return (
        <>
            {showPopUp &&<ToastModal 
                title={popUpTitle}
                message={popUpMessage}
                onClose={() => setShowPopUp(false)}
            />}
            <RetroModal open={showModal} onClose={() => setShowModal(false)} onSave={handleSave} title="New Vitals" loading={loading}>
                <div className="p-2 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Date Field */}
                        <div>
                            <label className="block text-sm font-medium text-black" htmlFor="date">Date</label>
                            <input
                                type="date"
                                id="date"
                                value={date}
                                readOnly
                                className="retro-input w-full bg-gray-100 cursor-not-allowed"
                            />
                        </div>

                        {/* Time Field */}
                        <div>
                            <label className="block text-sm font-medium text-black" htmlFor="time">Time</label>
                            <input
                                type="time"
                                id="time"
                                value={time}
                                readOnly
                                className="retro-input w-full bg-gray-100 cursor-not-allowed"
                            />
                        </div>

                        {/* Blood Pressure */}
                        <div>
                            <label className="block text-sm font-medium text-black" htmlFor="bloodPressure">Blood Pressure *</label>
                            <input
                                type="text"
                                id="bloodPressure"
                                value={bloodPressure}
                                onChange={(e) => handleInputChange(e, 'bloodPressure')}
                                className={`retro-input w-full ${errors.bloodPressure ? 'border-red-500' : ''}`}
                                placeholder="e.g., 120/80"
                            />
                            {errors.bloodPressure && <p className="mt-1 text-xs text-red-500">{errors.bloodPressure}</p>}
                        </div>

                        {/* Pulse */}
                        <div>
                            <label className="block text-sm font-medium text-black" htmlFor="pulse">Pulse *</label>
                            <input
                                type="number"
                                id="pulse"
                                value={pulse}
                                onChange={(e) => handleInputChange(e, 'pulse')}
                                className={`retro-input w-full ${errors.pulse ? 'border-red-500' : ''}`}
                                placeholder="e.g., 72"
                            />
                            {errors.pulse && <p className="mt-1 text-xs text-red-500">{errors.pulse}</p>}
                        </div>

                        {/* Temperature */}
                        <div>
                            <label className="block text-sm font-medium text-black" htmlFor="temperature">Temperature *</label>
                            <input
                                type="number"
                                id="temperature"
                                value={temperature}
                                onChange={(e) => handleInputChange(e, 'temperature')}
                                className={`retro-input w-full ${errors.temperature ? 'border-red-500' : ''}`}
                                placeholder="e.g., 98.6"
                            />
                            {errors.temperature && <p className="mt-1 text-xs text-red-500">{errors.temperature}</p>}
                        </div>

                        {/* O2 Saturation */}
                        <div>
                            <label className="block text-sm font-medium text-black" htmlFor="o2">O2 Saturation *</label>
                            <input
                                type="number"
                                id="o2"
                                value={o2}
                                onChange={(e) => handleInputChange(e, 'o2')}
                                className={`retro-input w-full ${errors.o2 ? 'border-red-500' : ''}`}
                                placeholder="e.g., 99"
                            />
                            {errors.o2 && <p className="mt-1 text-xs text-red-500">{errors.o2}</p>}
                        </div>
                        
                        {/* Pain Scale */}
                        <div className="">
                            <label className="block text-sm font-medium text-black" htmlFor="painScale">Pain Scale (out of 10) *</label>
                            <input
                                type="number"
                                id="painScale"
                                value={painScale}
                                onChange={(e) => handleInputChange(e, 'painScale')}
                                className={`retro-input w-full ${errors.painScale ? 'border-red-500' : ''}`}
                                min="0"
                                max="10"
                                placeholder="e.g., 5"
                            />
                            {errors.painScale && <p className="mt-1 text-xs text-red-500">{errors.painScale}</p>}
                        </div>

                        <div className="">
                            <label className="block text-sm font-medium text-black" htmlFor="painScale">bloodSuger</label>
                            <input
                                type="number"
                                id="bloodSuger"
                                value={bloodSuger}
                                onChange={(e) => handleInputChange(e, 'bloodSuger')}
                                className={`retro-input w-full ${errors.bloodSuger ? 'border-red-500' : ''}`}
                                min="0"
                                max="100"
                                placeholder="e.g., 35"
                            />
                            {errors.bloodSuger && <p className="mt-1 text-xs text-red-500">{errors.bloodSuger}</p>}
                        </div>

                    </div>
                </div>
            </RetroModal>
        </>
    );
};


//EMAR
export const Emar = ({ selectedDateStr }) => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'Overdue':
                return 'bg-red-500 text-white';
            case 'Due':
                return 'bg-blue-500 text-white';
            case 'Reminder':
                return 'bg-yellow-400 text-gray-800';
            case 'PRN':
                return 'bg-blue-400 text-white';
            case 'Given':
                return 'bg-green-500 text-white';
            case 'Not Given':
                return 'bg-gray-500 text-white';
            case 'Follow Up':
                return 'bg-purple-500 text-white';
            default:
                return 'bg-gray-300';
        }
    };

    const initialMedications = [
        {
            id: 1,
            medication: 'Lisinopril',
            strength: '10 mg',
            form: 'Tab',
            route: 'Oral Pill',
            shift: 'Day',
            status: 'Given',
            dueStatus: 'Completed',
            notes: 'RN Demo at 10:31 AM',
            medicationNotes: 'Hold if SBP < 100',
            allergies: 'Penicillin',
            isPrn: false,
            instructions: 'Administer orally in the morning with or without food. Monitor blood pressure before giving. Hold if systolic BP is below 100.',
            reminderTime: null,
            startDateTime: '2025-09-15, 12:30PM',
            endDateTime: '2025-10-15, 12:30PM',
            dueTime: '10:00 AM'
        },
        {
            id: 2,
            medication: 'Lisinopril',
            strength: '10 mg',
            form: 'Tab',
            route: 'Oral Pill',
            shift: 'Evening',
            status: 'Reminder',
            dueStatus: 'Due Soon',
            notes: 'Reminder at 11:12 AM',
            medicationNotes: 'Hold if SBP < 100',
            allergies: 'Penicillin',
            isPrn: false,
            instructions: 'Administer orally in the evening with or without food. Monitor blood pressure before giving. Hold if systolic BP is below 100.',
            reminderTime: new Date(new Date().getTime() + 5 * 60000).toISOString(),
            startDateTime: '2025-09-15, 12:30PM',
            endDateTime: '2025-10-15, 12:30PM',
            dueTime: '6:00 PM'
        },
        {
            id: 3,
            medication: 'Atorvastatin',
            strength: '20 mg',
            form: 'Tab',
            route: 'Oral Pill',
            shift: 'Night',
            status: 'Reminder',
            dueStatus: 'Due Soon',
            notes: 'Reminder at 11:53 AM',
            medicationNotes: null,
            allergies: 'Penicillin',
            isPrn: false,
            instructions: 'Give orally once daily in the evening. Can be taken with or without food. Monitor for muscle pain or weakness.',
            reminderTime: new Date(new Date().getTime() + 10 * 60000).toISOString(),
            startDateTime: '2025-09-15, 12:30PM',
            endDateTime: '2025-10-15, 12:30PM',
            dueTime: '9:00 PM'
        },
        {
            id: 4,
            medication: 'Insulin Lispro',
            strength: '6 units',
            form: 'Inj',
            route: 'SC',
            shift: 'Day',
            status: 'Reminder',
            dueStatus: 'Due',
            notes: 'Reminder at 11:13 AM',
            medicationNotes: null,
            allergies: 'None',
            isPrn: false,
            instructions: 'Inject subcutaneously before breakfast. Check blood glucose prior to administration. Use a different injection site from the previous dose.',
            reminderTime: null,
            startDateTime: '2025-09-15, 12:30PM',
            endDateTime: '2025-10-15, 12:30PM',
            dueTime: '8:00 AM'
        },
        {
            id: 5,
            medication: 'Insulin Lispro',
            strength: '6 units',
            form: 'Inj',
            route: 'SC',
            shift: 'Evening',
            status: 'Reminder',
            dueStatus: 'Due',
            notes: 'Reminder at 11:13 AM',
            medicationNotes: null,
            allergies: 'None',
            isPrn: false,
            instructions: 'Inject subcutaneously before lunch. Confirm blood glucose level before administration. Rotate injection site.',
            reminderTime: null,
            startDateTime: '2025-09-15, 12:30PM',
            endDateTime: '2025-10-15, 12:30PM',
            dueTime: '12:00 PM'
        },
        {
            id: 6,
            medication: 'Insulin Lispro',
            strength: '6 units',
            form: 'Inj',
            route: 'SC',
            shift: 'Evening',
            status: 'Overdue',
            dueStatus: 'Past Due',
            notes: null,
            medicationNotes: null,
            allergies: 'None',
            isPrn: false,
            instructions: 'Inject subcutaneously before dinner. Check blood glucose prior to giving. Rotate injection site to avoid lipodystrophy.',
            reminderTime: null,
            startDateTime: '2025-09-15, 12:30PM',
            endDateTime: '2025-10-15, 12:30PM',
            dueTime: '6:00 PM'
        },
        {
            id: 7,
            medication: 'Heparin',
            strength: '5000 units',
            form: 'Inj',
            route: 'SC',
            shift: 'Day',
            status: 'Overdue',
            dueStatus: 'Past Due',
            notes: null,
            medicationNotes: 'Rotate sites',
            allergies: 'None',
            isPrn: false,
            instructions: 'Administer subcutaneously into the abdomen. Do not aspirate or massage site. Rotate injection sites to reduce irritation.',
            reminderTime: null,
            startDateTime: '2025-09-15, 12:30PM',
            endDateTime: '2025-10-15, 12:30PM',
            dueTime: '10:00 AM'
        },
        {
            id: 8,
            medication: 'Tylenol',
            strength: '500 mg',
            form: 'Tab',
            route: 'Oral Pill',
            shift: 'PRN',
            status: 'PRN',
            dueStatus: 'As Needed',
            notes: null,
            medicationNotes: 'For mild to moderate pain (1-6) on the pain scale',
            allergies: 'None',
            isPrn: true,
            instructions: 'Administer orally as needed for mild to moderate pain (pain scale 1–6). Do not exceed 3000 mg in 24 hours. May give with food to reduce stomach upset.',
            reminderTime: null,
            startDateTime: '2025-09-15, 12:30PM',
            endDateTime: '2025-10-15, 12:30PM',
            dueTime: 'As needed'
        },
        {
            id: 9,
            medication: 'Metformin',
            strength: '500 mg',
            form: 'Tab',
            route: 'Oral Pill',
            shift: 'Morning',
            status: 'Reminder',
            dueStatus: 'Due Soon',
            notes: 'Reminder at 8:00 AM',
            medicationNotes: 'Take with food to minimize GI upset',
            allergies: 'None',
            isPrn: false,
            instructions: 'Give orally twice daily with meals. Monitor blood glucose regularly.',
            reminderTime: new Date(new Date().getTime() + 60 * 60000).toISOString(),
            startDateTime: '2025-09-15, 12:30PM',
            endDateTime: '2025-10-15, 12:30PM',
            dueTime: '8:00 AM'
        },
        {
            id: 10,
            medication: 'Furosemide',
            strength: '40 mg',
            form: 'Tab',
            route: 'Oral Pill',
            shift: 'Morning',
            status: 'Given',
            dueStatus: 'Completed',
            notes: 'Administered at 9:15 AM',
            medicationNotes: 'Monitor urine output and electrolytes',
            allergies: 'Sulfa drugs',
            isPrn: false,
            instructions: 'Administer orally in the morning to avoid nighttime urination. Monitor potassium levels.',
            reminderTime: null,
            startDateTime: '2025-09-15, 12:30PM',
            endDateTime: '2025-10-15, 12:30PM',
            dueTime: '9:00 AM'
        }
    ];

    const { clientId } = useParams();
    const [isLoading, setIsLoading] = useState(false);
    const [shiftFilter, setShiftFilter] = useState('all');
    const [showFilter, setShowFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [currentTime, setCurrentTime] = useState(new Date());
    const [medications, setMedications] = useState(initialMedications);
    const [expandedRows, setExpandedRows] = useState([]);
    const [currentMedication, setCurrentMedication] = useState({});
    const [recentHistory, setRecentHistory] = useState([]);
    const [selectedMedications, setSelectedMedications] = useState([]);

    // Modals
    const [showGiveModal, setShowGiveModal] = useState(false);
    const [showFollowUpModal, setShowFollowUpModal] = useState(false);
    const [showNotAdministeredModal, setShowNotAdministeredModal] = useState(false);
    const [showVerifyModal, setShowVerifyModal] = useState(false);
    const [showSettingsModal, setShowSettingsModal] = useState(false);


    const audioRef = useRef(null);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const intervalId = setInterval(() => {
            const now = new Date();

            setMedications(prevMeds =>
            prevMeds.map(med => {
                if (
                med.status === "Reminder" &&
                med.reminderTime &&
                new Date(med.reminderTime) <= now &&
                !med.notified // 👈 only if not already played
                ) {
                // Play sound once
                if (audioRef.current) {
                    audioRef.current.currentTime = 0;
                    audioRef.current.play();
                }

                // Mark as notified
                return {
                    ...med,
                    notified: true,
                    notes: `Reminder at ${now.toLocaleString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                    })}`,
                };
                }
                return med;
            })
            );
        }, 1000);

        return () => clearInterval(intervalId);
    }, [medications]);


    const formattedDateTime = currentTime.toLocaleString('en-US', {
        month: 'numeric',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
    });

    const getShiftTimeRange = (shift) => {
        switch (shift) {
            case 'Day':
                return ' (07:00 AM - 03:00 PM)';
            case 'Evening':
                return ' (03:00 PM - 11:00 PM)';
            case 'Night':
                return ' (11:00 PM - 07:00 AM)';
            default:
                return '';
        }
    };

    const filteredMedications = medications.filter(med => {
        const matchesShift = shiftFilter === 'all' || med.shift === shiftFilter;
        const matchesShow = showFilter === 'all' || med.status.toLowerCase() === showFilter.toLowerCase();
        const matchesSearch = searchTerm === '' ||
            (med.medication && med.medication.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (med.medicationNotes && med.medicationNotes.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (med.notes && med.notes.toLowerCase().includes(searchTerm.toLowerCase()));
        return matchesShift && matchesShow && matchesSearch;
    });

    const handleSelectAll = (e) => {
        if (e.target.checked) {
            const allMedicationIds = filteredMedications.map(med => med.id);
            setSelectedMedications(allMedicationIds);
        } else {
            setSelectedMedications([]);
        }
    };

    const handleSelectMedication = (id) => {
        setSelectedMedications(prevSelected => {
            if (prevSelected.includes(id)) {
                return prevSelected.filter(medId => medId !== id);
            } else {
                return [...prevSelected, id];
            }
        });
    };

    const handleGive = (medicationId) => {
        handleSetRecentHistory(medicationId, { action: "Given", time: Date.now()});
        setMedications(prevMeds => prevMeds.map(med => {
            if (med.id === medicationId && med.status !== 'Given') {
                if (med.isPrn) {
                    setShowGiveModal(true)
                    return { ...med, status: 'Follow Up' };
                }
                setShowGiveModal(true)
            }
            return med;
        }));
    };

    const handleSnooze = (medicationId, duration) => {
    handleSetRecentHistory(medicationId, { action: "Snooze", time: Date.now() });

    setMedications(prevMeds =>
        prevMeds.map(med => {
        if (med.id === medicationId && med.status !== "Given") {
            const snoozeTime = new Date();
            snoozeTime.setMinutes(
            snoozeTime.getMinutes() + parseInt(duration, 10)
            );
            return {
            ...med,
            status: "Reminder",
            notes: `Reminder at ${snoozeTime.toLocaleString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
            })}`,
            reminderTime: snoozeTime.toISOString(),
            notified: false, // 👈 reset so sound can play again
            };
        }
        return med;
        })
    );
    };


    const handleNotGiven = (medicationId) => {
        handleSetRecentHistory(medicationId, { action: "NotGiven", time: Date.now()});
        setMedications(prevMeds => prevMeds.map(med => {
            if (med.id === medicationId && med.status !== 'Given') {
                return { ...med, status: 'Not Given', notes: `Not Administered at ${new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}` };
            }
            return med;
        }));
    };

    // New function to handle follow-up completion
    const handleFollowUp = (medicationId) => {
        setMedications(prevMeds => prevMeds.map(med => {
            if (med.id === medicationId) {
                return { ...med, status: 'Given' };
            }
            return med;
        }));
    };

    const handleBulkAction = (actionType) => {
        const medsToUpdate = filteredMedications.filter(med => selectedMedications.includes(med.id));
        if (actionType === 'give') {
            setCurrentMedication({ type: 'bulk', items: medsToUpdate });
            setShowGiveModal(true);
        } else if (actionType === 'not given') {
            setCurrentMedication({ type: 'bulk', items: medsToUpdate });
            setShowNotAdministeredModal(true);
        } else if (actionType === 'snooze') {
            medsToUpdate.forEach(med => handleSnooze(med.id));
            setSelectedMedications([]);
        }
    };

    const handleClearSelection = () => {
        setSelectedMedications([]);
    };

    const exportToExcel = () => {
        const data = JSON.stringify(filteredMedications, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'medication_data.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handlePrint = () => {
        const printContent = document.getElementById('medication-table-to-print').outerHTML;
        const originalContent = document.body.innerHTML;
        document.body.innerHTML = printContent;
        window.print();
        document.body.innerHTML = originalContent;
        window.location.reload();
    };

    const isAllSelected = selectedMedications.length === filteredMedications.length && filteredMedications.length > 0;
    const isIndeterminate = selectedMedications.length > 0 && selectedMedications.length < filteredMedications.length;
    const toggleRow = (id) => {
        setExpandedRows(prevExpanded =>
            prevExpanded.includes(id)
                ? prevExpanded.filter(rowId => rowId !== id)
                : [...prevExpanded, id]
        );
    };

    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const sortedItems = [...filteredMedications].sort((a, b) => {
        if (!sortConfig.key) return 0;
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];
        if (aValue < bValue) return sortConfig.direction === 'ascending' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'ascending' ? 1 : -1;
        return 0;
    });

    const toggleSort = (config, key) => {
        let direction = 'ascending';
        if (config.key === key && config.direction === 'ascending') {
            direction = 'descending';
        }
        return { key, direction };
    };

    const requestSort = (key) => {
        setSortConfig(toggleSort(sortConfig, key));
    };

    const handleSetRecentHistory = (med, history) => {
        setRecentHistory(prev => {
        if (prev[med]) {
        return {
            ...prev,
            [med]: [...prev[med], history]
        };
        }
        return {
        ...prev,
        [med]: [history]
        };
    })}

    return (
        <div className="p-2 font-normal text-sm">
            <audio ref={audioRef} src={notification} preload="auto" />

            {/* Top Bar: Date/Time, Scan, Settings, Export, Import */}
            <div className="flex justify-between items-center p-2 background-color border border-black mb-4">
                <span className='text-[16px] hidden lg:flex'>Medication Administration</span>
                <div className="flex items-center space-x-2">
                    <button className="retro-btn hidden lg:flex items-center space-x-1 py-1 px-3 text-sm">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        <span>{formattedDateTime}</span>
                    </button>
                    <button className="retro-btn py-1 px-4 2ext-sm" onClick={exportToExcel}>Export</button>
                    <button className="retro-btn py-1 px-4 2ext-sm" onClick={handlePrint}>Print</button>
                    <button className="retro-btn py-1 px-4 2ext-sm" onClick={() => setShowSettingsModal(true)}>Settings</button>
                </div>
            </div>

            {/* Dashboard Header */}
            <div className="flex justify-between items-center p-2 background-color border border-black mb-2">
                <div className="flex space-x-2 overflow-auto items-center">
                    <span className="text-base font-bold">Shift</span>
                    <select
                        className="retro-input text-sm"
                        value={shiftFilter}
                        onChange={(e) => setShiftFilter(e.target.value)}>
                        <option value="all">All</option>
                        <option value="Day">DAY{getShiftTimeRange('Day')}</option>
                        <option value="Evening">EVE{getShiftTimeRange('Evening')}</option>
                        <option value="Night">NOC{getShiftTimeRange('Night')}</option>
                        <option value="PRN">PRN</option>
                    </select>
                    <span className="text-base font-bold">Show</span>
                    <select
                        className="retro-input text-sm"
                        value={showFilter}
                        onChange={(e) => setShowFilter(e.target.value)}>
                        <option value="all">All</option>
                        <option value="due">Due Now</option>
                        <option value="overdue">Overdue</option>
                        <option value="reminder">Reminder</option>
                        <option value="given">Given</option>
                        <option value="prn">PRN</option>
                        <option value="follow up">Follow Up</option>
                    </select>
                    <input
                        type="text"
                        className="retro-input text-sm"
                        placeholder="Search medication or notes..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)} />
                </div>
                <div className="hidden lg:flex space-x-2">
                    <div className="text-center p-1 retro-shadow">
                        <p className="text-xs font-normal">Overdue</p>
                        <p className="font-bold text-red-500">{filteredMedications.filter(m => m.status === 'Overdue').length}</p>
                    </div>
                    <div className="text-center p-1 retro-shadow">
                        <p className="text-xs font-normal">Due Now</p>
                        <p className="font-bold dark-blue-text">{filteredMedications.filter(m => m.status === 'Due').length}</p>
                    </div>
                    <div className="text-center p-1 retro-shadow">
                        <p className="text-xs font-normal">Reminders</p>
                        <p className="font-bold dark-blue-text">{filteredMedications.filter(m => m.status === 'Reminder').length}</p>
                    </div>
                    <div className="text-center p-1 retro-shadow">
                        <p className="text-xs font-normal">PRN Orders</p>
                        <p className="font-bold dark-blue-text">{filteredMedications.filter(m => m.isPrn).length}</p>
                    </div>
                </div>
            </div>

            {/* Bulk Action Bar (Conditional) */}
            {selectedMedications.length > 0 && (
                <div className="p-2 blackground-color border border-black shadow-[inset_-1px_-1px_0_0_#000,inset_1px_1px_0_0_#fff,inset_-2px_-2px_0_0_#808080,inset_2px_2px_0_0_#dfdfdf] mb-2 flex md:items-center space-x-2 flex-col md:flex-row ">
                    <span className="text-sm font-bold">Bulk action({selectedMedications.length} items)</span>
                    <div className='flex flex-row overflow-auto flex-noWrap items-center gap-2'>
                        <button className="retro-btn text-xs" onClick={() => handleBulkAction('give')}>Give</button>
                        <button className="retro-btn text-xs" onClick={() => handleBulkAction('not given')}>Not Given...</button>
                        <button className="retro-btn text-xs" onClick={() => handleBulkAction('snooze')}>Snooze</button>
                        <button className="retro-btn text-xs" onClick={handleClearSelection}>Clear Selection</button>
                    </div>
                </div>
            )}

            {/* Medication List as a Table */}
            <div id="medication-table-to-print" className="mt-2 blackground-color overflow-x-auto w-full border border-black shadow-[inset_-1px_-1px_0_0_#000,inset_1px_1px_0_0_#fff,inset_-2px_-2px_0_0_#808080,inset_2px_2px_0_0_#dfdfdf]">
                <table className="min-w-full text-[14px] px-2 table-fixed">
                    <thead className="border-b table-background-color border-black">
                        <tr>
                            <th className="p-1 text-left w-[3%]">
                                <input
                                    type="checkbox"
                                    className="w-3 h-3"
                                    onChange={handleSelectAll}
                                    checked={isAllSelected}
                                    ref={el => el && (el.indeterminate = isIndeterminate)} />
                            </th>
                            <th className="p-1 text-left w-[20%]">
                                <div className='flex gap-2 items-center'>
                                    Medication
                                    <ArrowDownUp size={12} onClick={() => requestSort('medication')} />
                                </div>
                            </th>
                            <th className="p-1 text-left w-[15%]">
                                <div className='flex gap-2 items-center'>
                                    Route
                                    <ArrowDownUp size={12} onClick={() => requestSort('route')} />
                                </div>
                            </th>
                            <th className="p-1 text-left w-[10%]">
                                <div className='flex gap-2 items-center'>
                                    Due
                                    <ArrowDownUp size={12} onClick={() => requestSort('due')} />
                                </div>
                            </th>
                            <th className="p-1 text-left w-[10%]">
                                <div className='flex gap-2 items-center'>
                                    Status
                                    <ArrowDownUp size={12} onClick={() => requestSort('status')} />
                                </div>
                            </th>
                            <th className="p-1 text-left w-[20%]">
                                <div className='flex gap-2 items-center'>
                                    Notes
                                    <ArrowDownUp size={12} onClick={() => requestSort('notes')} />
                                </div>
                            </th>
                            <th className="p-1 text-left w-[22%]">Actions</th>
                        </tr>
                    </thead>
                    <tbody className='background-color'>
                        {isLoading ? (
                            <tr>
                                <td colSpan="8" className="text-center p-2">Loading medications...</td>
                            </tr>
                        ) : (
                            sortedItems.map((med) => (
                                <>
                                <tr key={med.id} className={`border-gray-400 last:border-b-0 ${expandedRows.includes(med.id) ? 'border-b-none' : ' border-b'}`}>
                                    <td className="p-1 text-left">
                                        <div className="flex items-center space-x-2">
                                            <input
                                                type="checkbox"
                                                className="w-3 h-3"
                                                checked={selectedMedications.includes(med.id)}
                                                onChange={() => handleSelectMedication(med.id)} />
                                                <span onClick={() => toggleRow(med.id)} className="text-xs cursor-pointer">
                                                    {expandedRows.includes(med.id) ? <FaChevronDown /> : <FaChevronRight />}
                                                </span>
                                        </div>
                                    </td>
                                    <td className="p-1 text-left font-bold">
                                        <div className="flex flex-col">
                                            <span>{`${med.medication} (${med.route}) — ${med.strength} ${med.form}`}</span>
                                            <span className='font-normal text-[12px]'>Allergies: {med.allergies}</span>
                                        </div>
                                    </td>
                                    <td className="p-1 text-left" title={`${med.route}`}>
                                        <div className='flex flex-col'>
                                            <span>{med.route}</span>
                                        </div>
                                    </td>
                                    <td className="p-1 text-left" title={med.due}>{med.dueTime}</td>
                                    <td className="p-1 text-left">
                                        <span className={`px-1 py-0.5 text-xs rounded ${getStatusColor(med.status)}`}>
                                            {med.status}
                                        </span>
                                    </td>
                                    <td className="p-1 text-left" title={med.notes}>{med.notes}</td>
                                    <td className="p-1 text-left">
                                        <div className="flex space-x-1">
                                            <button
                                                onClick={() => {
                                                    setCurrentMedication(med);
                                                    if (med.status === 'Follow Up') {
                                                        setShowFollowUpModal(true);
                                                    } else {
                                                        handleGive(med.id);
                                                    }
                                                }}
                                                className="retro-btn text-xs"
                                                disabled={med.status === 'Given'}>
                                                {med.status === 'Follow Up' ? 'Follow Up' : 'Give'}
                                            </button>
                                            <button
                                                className="retro-btn text-xs"
                                                onClick={() => {
                                                    setCurrentMedication(med);
                                                    handleNotGiven(med.id);
                                                    setShowNotAdministeredModal(true);
                                                }}
                                                disabled={med.status === 'Given'}>
                                                Not Given...
                                            </button>
                                            <button
                                                className="retro-btn text-xs"
                                                onClick={() => handleSnooze(med.id, '15')}
                                                disabled={med.status === 'Given'}>
                                                Snooze
                                            </button>
                                            <button
                                                className="retro-btn text-xs"
                                                onClick={() => {
                                                    setShowVerifyModal(true);
                                                    setCurrentMedication(med);
                                                }}>
                                                Verify
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                                {expandedRows.includes(med.id) && (
                                    <tr className="border-b background-color border-gray-400">
                                        <td></td>
                                        <td colSpan="7" className="p-2 text-left ">
                                            <div className="flex flex-col space-y-1">
                                                <p className="font-bold">Instructions:</p>
                                                <p className="italic">{med.instructions}</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                                </>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modals */}
            <GiveEmarModal showModal={showGiveModal} setShowModal={setShowGiveModal} currentMedication={currentMedication} date={selectedDateStr} />
            <FollowUpEmarModal showModal={showFollowUpModal} setShowModal={setShowFollowUpModal} currentMedication={currentMedication} onSave={() => handleFollowUp(currentMedication.id)} />
            <NotAdministeredEmar showModal={showNotAdministeredModal} setShowModal={setShowNotAdministeredModal} currentMedication={currentMedication} date={selectedDateStr} handleSnooze={handleSnooze}/>
            <VerifyEmarModal showModal={showVerifyModal} setShowModal={setShowVerifyModal} currentMedication={currentMedication} date={selectedDateStr} recentHistory={recentHistory} />
            <SettingEmarModal showModal={showSettingsModal} setShowModal={setShowSettingsModal} />
        </div>
    );
};


export const PocVitals = () => {
    // Sample data to display in the table
    const [vitalsEntries, setVitalsEntries] = useState([]);

    const { clientId } = useParams();
    const { fetchClientDetails, loading } = useContext(VisitsContext);
    const [reload, setReload] = useState(false);

    useEffect(() => {
        fetchClientDetails();
    },[clientId,reload])

    const allClientDetails = getGlobalClientDetails();

    const [selectedClient, setSelectedClient] = useState({});

    useEffect(() => {
        const Client = allClientDetails?.find(
            (c) => String(c.clientId) === String(clientId)
        );

        if (Client?.clientVitals) {
            const formattedVitals = Client?.clientVitals.map((vital, index) => ({
                id: index + 1,
                date: vital.date || 'N/A',  
                time: vital.time || 'N/A',
                bloodPressure: vital.bloodPressure ? `${vital.bloodPressure}` : 'N/A',
                pulse: vital.pulse || vital.heartRate || 'N/A',
                temp: vital.temperature ? `${vital.temperature}°F` : 'N/A',
                o2: vital.o2 ? `${vital.o2}%` : 'N/A',
                pain: vital.pain ? `${vital.pain}/10` : 'N/A', 
                bloodSuger: vital.bloodSuger || vital.weight || 'N/A' 
            }));

            setVitalsEntries(formattedVitals);
        } else {
            setVitalsEntries([]);
        }

        setSelectedClient(Client || {});
    }, [clientId, allClientDetails, reload]);


    console.log('selectedClient',JSON.stringify(selectedClient, null, 4));

    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
    const [showModal, setShowModal] = useState(false);

    const sortedItems = sortData(vitalsEntries, sortConfig);

    const requestSort = (key) => {
        setSortConfig(toggleSort(sortConfig, key));
    };

    return (
        <>  
            {loading ? <div className="w-full h-[70vh] flex items-center justify-between">
                <Loader />
            </div>:
            <div className="bg-gray-100 p-2 font-sans antialiased">
                <div className="mx-auto">
                    {/* Recent Vitals Table */}
                    <div className="border border-gray-200 ">
                        <div className="flex justify-between items-center p-2 background-color border border-black mb-4">
                            <h2 className="text-[16px] font-bold text-gray-800">Recent Vitals</h2>
                            <button onClick={() => setShowModal(true)} className="retro-btn">New Vitals</button>
                        </div>
                        <div className="overflow-x-auto border border-gray-200">
                            <table className="min-w-full border border-black divide-y divide-black">
                                <thead className="table-background-color">
                                    <tr>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
                                            <div className='flex gap-2 items-center'>
                                                Date/Time
                                                <ArrowDownUp size={12} onClick={() => requestSort('time')} />
                                            </div>
                                        </th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
                                            <div className='flex gap-2 items-center'>
                                                BP
                                                <ArrowDownUp size={12} onClick={() => requestSort('bloodPressure')} />
                                            </div>
                                        </th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
                                            <div className='flex gap-2 items-center'>
                                                Pulse
                                                <ArrowDownUp size={12} onClick={() => requestSort('pulse')} />
                                            </div>
                                        </th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
                                            <div className='flex gap-2 items-center'>
                                                Temp
                                                <ArrowDownUp size={12} onClick={() => requestSort('temp')} />
                                            </div>
                                        </th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
                                            <div className='flex gap-2 items-center'>
                                                O₂
                                                <ArrowDownUp size={12} onClick={() => requestSort('o2')} />
                                            </div>
                                        </th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
                                            <div className='flex gap-2 items-center'>
                                                Pain
                                                <ArrowDownUp size={12} onClick={() => requestSort('pain')} />
                                            </div>
                                        </th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
                                            <div className='flex gap-2 items-center'>
                                                bloodSuger
                                                <ArrowDownUp size={12} onClick={() => requestSort('bloodSuger')} />
                                            </div>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="background-color divide-y divide-gray-400">
                                    {sortedItems.map(entry => (
                                        <tr key={entry.id}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm dark-blue-text">{entry.date}, {entry.time}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-black">{entry.bloodPressure}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-black">{entry.pulse}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-black">{entry.temp}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-black">{entry.o2}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-black">{entry.pain}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-black">{entry.bloodSuger}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                <NewPocVitalsModal showModal={showModal} setShowModal={setShowModal} setReload={setReload} reload={reload}/>
            </div>}
        </>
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

            <div className="grid grid-cols-3 gap-2" id='adls-table-to-print'>
                {items.map((item) => {
                    const status = Boolean(item.value);
                    return (
                        <div key={item.label} className="flex items-center justify-between p-2 rounded-xl shadow-md border border-gray-200 hover:shadow-md transition">
                            <div className="flex items-center">
                                <div className="mr-4 text-2xl">{item.icon}</div>
                                <div>
                                    <div className="text-sm text-black">{item.label}</div>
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
            <div className="w-full mx-auto p-2 rounded-xl shadow-md border border-gray-200 bg-white text-center text-black">
                Loading medications...
            </div>
        );
    }

    if (filteredMedications.length === 0) {
        return (
            <div className="w-full mx-auto p-2 rounded-xl shadow-md border border-gray-200 bg-white text-center text-black">
                No active medications with a prescription found for the selected date.
            </div>
        );
    }

    return (
        <div className="w-full mx-auto">
            <div className='flex flex-row flex-wrap gap-5 items-center pb-5'>
                <div className='flex flex-row gap-2 items-center'>
                    <div className='w-5 h-5 rounded-md bg-green-300'></div>
                    <span className='text-black font-normal text-[16px] capitalize'>administered</span>
                </div>
                <div className='flex flex-row gap-2 items-center'>
                    <div className='w-5 h-5 rounded-md bg-yellow-400'></div>
                    <span className='text-black font-normal text-[16px] capitalize'>waiting</span>
                </div>
                <div className='flex flex-row gap-2 items-center'>
                    <div className='w-5 h-5 rounded-md bg-red-300'></div>
                    <span className='text-black font-normal text-[16px] capitalize'>overdued</span>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                {filteredMedications.map((med, index) => {
                    const status = 'waiting';
                    const cardColor = status === 'administered' ? 'bg-green-300' : status === 'waiting' ? 'bg-yellow-400' : 'bg-red-300';
                    return (
                        <div onClick={() => handleAdministerMedication(med)} key={index} className={`${cardColor} flex flex-col p-2 rounded-xl shadow-md border border-gray-200 hover:shadow-md transition space-y-2 cursor-pointer`}>
                            <div className="flex items-center text-lg font-semibold text-gray-800">
                                <MedicationIcon style={{ color: '#3b82f6' }} className="mr-2" />
                                {med.medicationName}
                            </div>
                            <div className="text-sm text-black flex items-center">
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

export const PocObservations = () => {
    const allGoals = [
        {
            patient: 'Patient',
            category: 'Wound Care',
            status: 'Not Started',
            title: 'Reduce wound size by 50% within 4 weeks',
            details: 'Baseline: 4 cm² - Target: 2 cm² - Due: 10/2/2025',
            progress: 0,
            lastProgress: 'Last: —',
            createdBy: 'RN Taylor',
            createdAt: '2025-09-06'
        },
        {
            patient: 'Patient',
            category: 'Medication Adherence',
            status: 'In Progress',
            signed: 'Signed',
            title: 'Take insulin as ordered before meals for 14 consecutive days',
            details: 'Baseline: 60 % - Target: 100 % - Due: 9/20/2025',
            progress: 50,
            lastProgress: 'Last: 85%',
            createdBy: 'RN Drew',
            createdAt: '2025-09-03'
        },
        {
            patient: 'Patient',
            category: 'Mobility',
            status: 'In Progress',
            signed: 'Signed',
            title: 'Ambulate 50m with cane without dizziness by 09/30',
            details: 'Baseline: 10 m - Target: 50 m - Due: 9/30/2025',
            progress: 75,
            lastProgress: 'Last: 30 m',
            createdBy: 'RN Taylor',
            createdAt: '2025-09-01'
        }
    ];

    const categories = ['All', 'Mobility', 'Medication Adherence', 'ADL Indipendence', 'Wound Care', 'Cognition'];
    const statuses = ['All', 'Not Started', 'In Progress', 'Met', 'Discontinued'];

    const [filteredGoals, setFilteredGoals] = useState(allGoals);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedStatus, setSelectedStatus] = useState('All');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const [currentGoal, setCurrentGoal] = useState('');
    const [goalData, setGoalData] = useState(null);

    //modals states
    const [newGoalModal, setNewGoalModal] = useState(false);
    const [recordGoalModal, setRecordGoalModal] = useState(false);
    const [addInterventionModal, setAddInterventionModal] = useState(false);
    const [reviewSignModal, setReviewSignModal] = useState(false);
    const [auditLogsModal, setAuditLogsModal] = useState(false);


    const applyFilters = () => {
        let tempGoals = allGoals;

        if (selectedCategory !== 'All') {
            tempGoals = tempGoals.filter(goal => goal.category === selectedCategory);
        }

        if (selectedStatus !== 'All') {
            tempGoals = tempGoals.filter(goal => goal.status === selectedStatus);
        }
        if (startDate && endDate) {
            const start = new Date(startDate);
            const end = new Date(endDate);
            tempGoals = tempGoals.filter(goal => {
                const goalDate = new Date(goal.createdAt);
                return goalDate >= start && goalDate <= end;
            });
        }

        setFilteredGoals(tempGoals);
    };

    const resetFilters = () => {
        setSelectedCategory('All');
        setSelectedStatus('All');
        setStartDate('');
        setEndDate('');
        setFilteredGoals(allGoals);
    };

    const exportToCsv = (filteredGoals) => {
        const csvData = filteredGoals.map(goal => ({
            Patient: goal.patient || "",
            Category: goal.category || "",
            Status: goal.status || "",
            Title: goal.title || "",
            Details: goal.details || "",
            Progress: goal.progress ?? "",
            LastProgress: goal.lastProgress ?? "",
            CreatedBy: goal.createdBy || "",
            CreatedAt: goal.createdAt || ""
        }));

        try {
            const worksheet = XLSX.utils.json_to_sheet(csvData);
            const workbook = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(workbook, worksheet, "Goals");
            XLSX.writeFile(workbook, "poc_observations.csv", { bookType: "csv" });
        } catch (error) {
            console.error("CSV export failed:", error);
        }
    };

    useEffect(() => {
        applyFilters();
    }, [selectedCategory, selectedStatus, startDate, endDate]);

    return (
        <div className="p-2 font-sans">
            <div>
                {/* Filters */}
                <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between p-2 mb-6 border background-color">
                    <div className="flex flex-wrap gap-4 items-center mb-4 md:mb-0">
                        <div>
                            <label className="text-sm font-medium text-black block">Category</label>
                            <div className="relative ">
                                <select
                                    className="retro-input w-40 h-8"
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}>
                                    {categories.map((item, index) => (<option value={item} key={item}>{item}</option>))}
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-black block">Status</label>
                            <div className="relative">
                                <select
                                    className="retro-input w-40 h-8"
                                    value={selectedStatus}
                                    onChange={(e) => setSelectedStatus(e.target.value)}>
                                    {statuses.map((item, index) => (<option value={item} key={item}>{item}</option>))}
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-black block">From</label>
                            <input
                                type="date"
                                placeholder="dd/mm/yyyy"
                                className="retro-input w-40 h-8"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)} />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-black block">To</label>
                            <input
                                type="date"
                                placeholder="dd/mm/yyyy"
                                className="retro-input w-40 h-8"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="flex flex-row gap-4 items-center text-[12px]">
                        <button className="flex items-center retro-btn" onClick={() => exportToCsv(filteredGoals)}>
                            <ArrowDownTrayIcon className="h-4 w-4 mr-2" />
                            Export CSV
                        </button>
                        <button className="flex items-center retro-btn text-[12px]" onClick={resetFilters}>
                            <ArrowPathIcon className="h-4 w-4 mr-1" />
                            Reset
                        </button>
                        <button onClick={() => setNewGoalModal(true)} className="flex items-center retro-btn back-color text-white text-[12px]">
                            <PlusIcon className="h-4 w-4 mr-1" />
                            New Goal
                        </button>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="flex flex-wrap gap-4 mb-6 w-full">
                    <div className="flex items-center gap-2 p-2 background-color border-t-4 border-t-blue-500">
                        <span className="text-xs font-medium text-gray-500">Goals In Progress:</span>
                        <span className="text-sm font-bold text-gray-900">
                            {allGoals.filter(goal => goal.status === "In Progress").length}
                        </span>
                    </div>

                    <div className="flex items-center gap-2 p-2 background-color border-t-4 border-t-green-500">
                        <span className="text-xs font-medium text-gray-500">Goals Met (30d):</span>
                        <span className="text-sm font-bold text-gray-900">0</span>
                    </div>

                    <div className="flex items-center gap-2 p-2 background-color border-t-4 border-t-red-500">
                        <span className="text-xs font-medium text-gray-500">Interventions Due Today:</span>
                        <span className="text-sm font-bold text-gray-900">
                            {allGoals.filter(goal => goal.status === "In Progress").length}
                        </span>
                    </div>
                </div>



                {/* Goal Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredGoals.length > 0 ? (
                        filteredGoals.map((goal, index) => {
                            const progress = Math.max(0, Math.min(goal.progress, 100));
                            const y2 = 40 - (progress * 0.4);
                            const strokeColor = progress === 0 ? "#9CA3AF" : "#3B82F6";

                            return (
                                <div key={index} className="border bg-slate-200 hover:shadow-md transition-shadow">
                                    {/* Header */}
                                    <div className="p-3 border-b border-gray-200">
                                        <div className="flex justify-between items-center text-sm text-gray-500">
                                            <span className="font-semibold text-gray-900">{goal.patient}</span>
                                            <span>{goal.status}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-xs mt-1">
                                            <span>Category: {goal.category}</span>
                                            {goal.signed && (
                                                <span className="text-xs font-semibold text-green-600">Signed</span>
                                            )}
                                        </div>
                                        <h3 className="mt-2 text-sm font-semibold text-gray-800">{goal.title}</h3>
                                        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{goal.details}</p>
                                    </div>

                                    {/* Dynamic Line Chart */}
                                    <div className="p-3">
                                        <div className="relative h-16 w-full">
                                            <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="w-full h-full">
                                                <line
                                                    x1="0" y1="40"
                                                    x2="100" y2={y2}
                                                    stroke={strokeColor}
                                                    strokeWidth="2" />
                                            </svg>
                                        </div>

                                        {/* Progress Bar */}
                                        <div className="mt-2">
                                            <div className="flex justify-between text-xs text-gray-500 mb-1">
                                                <span>{progress}% towards target</span>
                                                <span>{goal.lastProgress}</span>
                                            </div>
                                            <div className="w-full h-2 bg-white rounded-full">
                                                <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${progress}%` }}></div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="p-3 flex space-x-2 text-xs flex-wrap gap-2">
                                        <button
                                            onClick={() => {
                                                setCurrentGoal(goal.title);
                                                setRecordGoalModal(true);
                                            }}
                                            className="retro-btn bg-white">Record</button>
                                        <button
                                            onClick={() => setAddInterventionModal(true)}
                                            className="retro-btn bg-white">Intervene</button>
                                        <button
                                            onClick={() => {
                                                setReviewSignModal(true)
                                                setGoalData(goal)
                                            }}
                                            className="retro-btn bg-white">Sign</button>
                                        <button
                                            onClick={() => setAuditLogsModal(true)}
                                            className="retro-btn back-color text-white">Audit</button>
                                    </div>

                                    {/* Footer */}
                                    <div className="px-3 pb-3 text-xs text-gray-500">
                                        <p>
                                            <span>Created {goal.createdAt} by {goal.createdBy}</span>
                                        </p>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center p-8 bg-slate-200">
                            <p className="text-gray-500">No goals found matching the selected filters.</p>
                        </div>
                    )}
                </div>

                {/** Modals */}
                <NewGoalModal showModal={newGoalModal} setShowModal={setNewGoalModal} categories={categories} statuses={statuses} />
                <RecordProgressModal showModal={recordGoalModal} setShowModal={setRecordGoalModal} currentGoal={currentGoal} />
                <AddInterventionModal showModal={addInterventionModal} setShowModal={setAddInterventionModal} />
                <ReviewSignModal showModal={reviewSignModal} setShowModal={setReviewSignModal} goalData={goalData} />
                <AuditLogsModal showModal={auditLogsModal} setShowModal={setAuditLogsModal} />
            </div>
        </div>
    );
};

export const PocHandOff = () => {
    const mockNotes = [
        {
            time: '9/9/2025, 10:02:00 PM',
            updated: '9/9/2025, 10:02:00 PM',
            author: 'RN Drew',
            patient: 'John Smith',
            tag: 'ADLs',
            status: 'Draft',
            title: 'Insulin admin',
            summary: 'Insulin lispro 6u prior to meal. BG 146 mg/dL.',
            addenda: [],
        },
        {
            time: '9/9/2025, 7:20:00 PM',
            updated: '9/10/2025, 08:30:00 AM',
            author: 'CNA Kyle',
            patient: 'Maria Lopez',
            tag: 'MORNING',
            status: 'Signed',
            title: 'Grooming assistance',
            summary: 'Assisted with bathing and hair care. Skin intact. Lotion applied to elbows.',
            addenda: [
                {
                    timestamp: '9/9/2025, 8:05:00 PM',
                    author: 'CNA Kyle',
                    text: 'Prefers unscented soap.',
                },
            ],
        },
        {
            time: '9/9/2025, 6:05:00 PM',
            updated: '9/9/2025, 6:05:00 PM',
            author: 'Nurse Joy',
            patient: 'David Rodriguez',
            tag: 'MEDS',
            status: 'Draft',
            title: 'Morning meds',
            summary: 'Administered Metformin 500mg with water. Patient tolerated well.',
            addenda: [],
        },
        {
            time: '9/9/2025, 12:10:00 AM',
            updated: '9/11/2025, 02:00:00 PM',
            author: 'PT Alex',
            patient: 'Sarah Chen',
            tag: 'ADLs',
            status: 'Signed',
            title: 'PT session',
            summary: 'Gait training with cane for 15 minutes. No dizziness reported.',
            addenda: [
                {
                    timestamp: '9/11/2025, 02:05:00 PM',
                    author: 'PT Alex',
                    text: 'Patient expressed confidence in using the cane on uneven surfaces.',
                },
            ],
        },
    ];

    const [filteredNotes, setFilteredNotes] = useState(mockNotes);
    const [selectedStatus, setSelectedStatus] = useState('All');
    const [selectedTag, setSelectedTag] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const statuses = ['All', ...new Set(mockNotes.map(note => note.status))];
    const allTags = ['All', ...new Set(mockNotes.map(note => note.tag))];

    //modals state
    const [viewNotes, setViewNotes] = useState(false);
    const [addNotes, setAddNotes] = useState(false);
    const [addAddendumModal, setAddAddendumModal] = useState(false);
    const [signModal, setSignModal] = useState(false);
    const [auditLogsModal, setAuditLogsModal] = useState(false);
    const [selectedNotes, setSelectedNotes] = useState(null)

    const resetFilters = () => {
        setSelectedStatus('All');
        setSelectedTag('All');
        setSearchQuery('');
        setStartDate('');
        setEndDate('');
    };

    const exportToCsv = (data) => {
        const header = ["time", "updated", "type", "title", "summary", "author", "status", "tag"];
        const rows = data.map(note => header.map(fieldName => {
            const value = note[fieldName];
            if (Array.isArray(value)) {
                return `"${value.join(', ')}"`;
            }
            return `"${value}"`;
        }).join(',')).join('\n');

        const csvContent = "data:text/csv;charset=utf-8," + header.join(',') + '\n' + rows;
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "notes_export.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleView = (note) => {
        setSelectedNotes(note);
        setViewNotes(true);
    };

    const handleAddendum = (note) => {
        setAddAddendumModal(true);
    };

    const handleSign = (note) => {
        setSignModal(true);
    };

    const handleActivity = (note) => {
        setAuditLogsModal(true);
    };

    useEffect(() => {
        let tempNotes = [...mockNotes];
        if (selectedStatus !== 'All') {
            tempNotes = tempNotes.filter(note => note.status === selectedStatus);
        }
        if (selectedTag !== 'All') {
            tempNotes = tempNotes.filter(note => note.tag === selectedTag);
        }
        if (searchQuery) {
            const lowercasedQuery = searchQuery.toLowerCase();
            tempNotes = tempNotes.filter(note =>
                Object.values(note).some(value =>
                    typeof value === 'string' && value.toLowerCase().includes(lowercasedQuery)
                )
            );
        }
        if (startDate) {
            tempNotes = tempNotes.filter(note => new Date(note.time) >= new Date(startDate));
        }
        if (endDate) {
            tempNotes = tempNotes.filter(note => {
                const noteDate = new Date(note.time);
                const endDateTime = new Date(endDate);
                endDateTime.setHours(23, 59, 59, 999);
                return noteDate <= endDateTime;
            });
        }

        setFilteredNotes(tempNotes);
    }, [selectedStatus, selectedTag, searchQuery, startDate, endDate]);

    return (
        <div className="flex flex-col items-center p-2 ">
            <div className="w-full">
                {/* Header and Filters Section */}
                <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between p-2 mb-6 border background-color">
                    <div className="flex flex-wrap gap-4 items-center mb-4 md:mb-0">
                        {/* Search Input */}
                        <div>
                            <label className="text-[12px] font-medium text-black block">Search</label>
                            <input
                                type="text"
                                placeholder="Search all notes..."
                                className="retro-input w-35 text-[12px]"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)} />
                        </div>
                        {/* Status Filter */}
                        <div>
                            <label className="text-[12px] font-medium text-black block">Status</label>
                            <select
                                className="retro-input w-35 text-[12px]"
                                value={selectedStatus}
                                onChange={(e) => setSelectedStatus(e.target.value)}>
                                {statuses.map((item) => (<option value={item} key={item}>{item}</option>))}
                            </select>
                        </div>
                        {/* Tag Filter */}
                        <div>
                            <label className="text-[12px] font-medium text-black block">Tags</label>
                            <select
                                className="retro-input w-35 text-[12px]"
                                value={selectedTag}
                                onChange={(e) => setSelectedTag(e.target.value)}>
                                {allTags.map((tag) => (<option value={tag} key={tag}>{tag}</option>))}
                            </select>
                        </div>
                        {/* Date Filters */}
                        <div>
                            <label className="text-[12px] font-medium text-black block">From</label>
                            <input
                                type="date"
                                className="retro-input w-35 text-[12px]"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)} />
                        </div>
                        <div>
                            <label className="text-[12px] font-medium text-black block">To</label>
                            <input
                                type="date"
                                className="retro-input w-35 text-[12px]"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)} />
                        </div>
                    </div>
                    <div className="flex flex-row gap-4 items-center mt-4 md:mt-0">
                        <button className="flex items-center retro-btn text-[12px]" onClick={() => exportToCsv(filteredNotes)}>
                            <ArrowDownTrayIcon className="h-4 w-4 mr-2" />
                            Export CSV
                        </button>
                        <button className="flex items-center retro-btn text-[12px]" onClick={resetFilters}>
                            <ArrowPathIcon className="h-4 w-4 mr-1" />
                            Reset
                        </button>
                        <button onClick={() => setAddNotes(true)} className="flex items-center retro-btn text-[12px] back-color text-white">
                            <PlusIcon className="h-4 w-4 mr-1" />
                            New Note
                        </button>
                    </div>
                </div>

                {/* Main Table Section */}
                <div className="overflow-hidden">
                    <table className="min-w-full border divide-y divide-black table-fixed"> {/* Added table-fixed */}
                        <thead className="table-background-color ">
                            <tr>
                                <th scope="col" className=" py-2 text-left text-[12px] px-2 text-black uppercase">Time</th>
                                <th scope="col" className=" py-2 text-left text-[12px] px-2 text-black uppercase">Title / Summary</th>
                                <th scope="col" className=" py-2 text-left text-[12px] px-2 text-black uppercase">Tag</th>
                                <th scope="col" className=" py-2 text-left text-[12px] px-2 text-black uppercase">Author</th>
                                <th scope="col" className=" py-2 text-left text-[12px] px-2 text-black uppercase">Status</th>
                                <th scope="col" className=" py-2 text-left text-[12px] px-2 text-black uppercase">Updated</th>
                                <th scope="col" className=" py-2 text-left text-[12px] px-2 text-black uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="background-color divide-y divide-black">
                            {filteredNotes.length > 0 ? (
                                filteredNotes.map((note, index) => (
                                    <tr key={index} className="transition-colors">
                                        <td className="px-2 text-[12px] dark-blue-text">
                                            {note.time}
                                        </td>
                                        <td className="px-2 py-4 text-[12px]">
                                            <p className="font-semibold text-black">{note.title}</p>
                                            <p className="mt-1 text-black">{note.summary}</p>
                                        </td>
                                        {/* Styled Tag column */}
                                        <td className="px-2 py-4 text-[12px] font-semibold">
                                            <span className="bg-[#ffffff65] text-black lowercase rounded-full px-2 py-1">{note.tag}</span>
                                        </td>
                                        <td className="px-2 py-4 text-sm text-black">
                                            {note.author}
                                        </td>
                                        <td className="px-2 py-4 text-[12px] font-semibold">
                                            <span className={`px-2 py-1 rounded-[2px] ${note.status === 'Signed' ? 'bg-lime-400 text-green-700' : 'bg-yellow-400 text-yellow-700'}`}>
                                                {note.status}
                                            </span>
                                        </td>
                                        {/* Updated column before actions */}
                                        <td className="px-2 text-[12px] text-black">
                                            {note.updated}
                                        </td>
                                        <td className="px-2 py-2 text-[12px] font-medium space-y-2">
                                            <div className="flex space-x-2">
                                                <button className="retro-btn" onClick={() => handleView(note)}>View</button>
                                                <button className="retro-btn" onClick={() => handleAddendum(note)}>Addendum</button>
                                                <button className="retro-btn" onClick={() => handleSign(note)}>Sign</button>
                                                <button className="retro-btn" onClick={() => handleActivity(note)}>Activity</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8" className="px-6 py-4 text-center text-gray-500">
                                        No notes found matching the selected filters.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <ViewNotesModal showModal={viewNotes} setShowModal={setViewNotes} noteData={selectedNotes} updateNoteData={mockNotes} />
            <NewNotesModal showModal={addNotes} setShowModal={setAddNotes} />
            <AddendumModal showModal={addAddendumModal} setShowModal={setAddAddendumModal} />
            <SignNotesModal showModal={signModal} setShowModal={setSignModal} />
            <ActivityLogsModal showModal={auditLogsModal} setShowModal={setAuditLogsModal} />
        </div>
    );
};

export const PocIncidents = () => {
    const mockIncidents = [
        {
            id: 1,
            occurredAt: '2025-09-09T07:35',
            reportedAt: '2025-09-09T07:50',
            title: 'Unwitnessed fall near bathroom',
            category: 'Fall',
            severity: 'High',
            status: 'Open',
            assigned: 'RN Taylor',
            location: 'Room 204',
            client: 'John Doe',
            reporter: 'CNA Kyle',
            description: 'Client found sitting on floor by bathroom door. No head strike. Vitals stable. Assisted back to bed.',
            tags: ['Fall', 'High', 'Open'],
            attachment: 'photo_204.jpg',
            timeline: [{
                timestamp: '9/9/2025, 7:55:00 AM',
                author: 'RN Taylor',
                note: 'Assessed client; no visible injury.',
            },],
        },
        {
            id: 2,
            occurredAt: '2025-09-08T12:30',
            reportedAt: '2025-09-08T12:45',
            title: 'Missed noon dose',
            category: 'Medication Error',
            severity: 'Moderate',
            status: 'Under Review',
            assigned: 'RN Taylor',
            location: 'Medication Room',
            client: 'Jane Smith',
            reporter: 'RN Sarah',
            description: 'Medication "A" was not administered at 12:00 PM as scheduled.',
            tags: ['Medication Error', 'Moderate', 'Under Review'],
            attachment: 'log_entry.pdf',
            timeline: [{
                timestamp: '9/8/2025, 12:45:00 PM',
                author: 'RN Sarah',
                note: 'Reported missed dose to supervisor.',
            },],
        },
        {
            id: 3,
            occurredAt: '2025-09-07T18:40',
            reportedAt: '2025-09-07T18:50',
            title: 'Aggressive behavior toward staff',
            category: 'Behavior',
            severity: 'Critical',
            status: 'Open',
            assigned: 'Admin Dana',
            location: 'Day Room',
            client: 'Peter Jones',
            reporter: 'Caregiver Ben',
            description: 'Client became agitated and yelled at staff during activity time.',
            tags: ['Behavior', 'Critical', 'Open'],
            attachment: 'cctv_footage.mp4',
            timeline: [{
                timestamp: '9/7/2025, 6:50:00 PM',
                author: 'Caregiver Ben',
                note: 'De-escalated situation successfully.',
            },],
        },
        {
            id: 4,
            occurredAt: '2025-09-06T11:00',
            reportedAt: '2025-09-06T11:15',
            title: 'Resident left unattended',
            category: 'Elopement',
            severity: 'High',
            status: 'Resolved',
            assigned: 'RN Taylor',
            location: 'Lobby',
            client: 'Mary Williams',
            reporter: 'Security Tom',
            description: 'Resident was found wandering in the lobby unattended.',
            tags: ['Elopement', 'High', 'Resolved'],
            attachment: 'incident_report_1.doc',
            timeline: [{
                timestamp: '9/6/2025, 11:15:00 AM',
                author: 'Security Tom',
                note: 'Resident escorted back to room.',
            },],
        },
        {
            id: 5,
            occurredAt: '2025-09-05T09:00',
            reportedAt: '2025-09-05T09:15',
            title: 'Allergic reaction to new medication',
            category: 'Medication Error',
            severity: 'Critical',
            status: 'Overdue',
            assigned: 'Admin Dana',
            location: 'Room 301',
            client: 'Alice Johnson',
            reporter: 'RN Sarah',
            description: 'Client developed a rash after receiving a new medication.',
            tags: ['Medication Error', 'Critical', 'Overdue'],
            attachment: 'medical_report_301.pdf',
            timeline: [{
                timestamp: '9/5/2025, 9:15:00 AM',
                author: 'RN Sarah',
                note: 'Administered antihistamine and notified doctor.',
            },],
        },
    ];

    const [incidents, setIncidents] = useState(mockIncidents);
    const [filteredIncidents, setFilteredIncidents] = useState(mockIncidents);
    const [selectedStatus, setSelectedStatus] = useState('All');
    const [selectedSeverity, setSelectedSeverity] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const severities = ['All', ...new Set(incidents.map(incident => incident.severity))];
    const statuses = ['All', ...new Set(incidents.map(incident => incident.status))];

    const resetFilters = () => {
        setSelectedStatus('All');
        setSelectedSeverity('All');
        setSearchQuery('');
        setStartDate('');
        setEndDate('');
    };

    //modal state
    const [showNewIncidentModal, setShowIncidentNewModal] = useState(false);
    const [showViewIncidentModal, setShowIncidentViewModal] = useState(false);
    const [showEditIncidentModal, setShowIncidentEditModal] = useState(false);
    const [showResolveIncidentModal, setShowIncidentResolveModal] = useState(false);
    const [selectedIncident, setSelectedIncident] = useState(null);

    const exportToCsv = (data) => {
        const header = ["id", "title", "description", "category", "severity", "status", "assigned", "occurredAt", "reportedAt", "location", "client", "reporter",];
        const rows = data.map(incident => header.map(fieldName => {
            const value = incident[fieldName];
            if (Array.isArray(value)) {
                return `"${value.join(', ')}"`;
            }
            return `"${value}"`;
        }).join(',')).join('\n');

        const csvContent = "data:text/csv;charset=utf-8," + header.join(',') + '\n' + rows;
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "incidents_export.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleView = (incident) => {
        setSelectedIncident(incident);
        setShowIncidentViewModal(true);
    };

    const handleEdit = (incident) => {
        setSelectedIncident(incident);
        setShowIncidentEditModal(true);
    };

    const handleResolve = (incident) => {
        setSelectedIncident(incident);
        setShowIncidentResolveModal(true);
    };

    const handleReview = (incidentId) => {
        setIncidents(prevIncidents => prevIncidents.map(incident =>
            incident.id === incidentId ? { ...incident, status: 'Under Review' } : incident
        ));
    };

    const handleDelete = (incident) => {
        console.log("Deleting incident:", incident);
        // Implement your delete logic here
    };

    useEffect(() => {
        let tempIncidents = [...incidents];

        if (selectedStatus !== 'All') {
            tempIncidents = tempIncidents.filter(incident => incident.status === selectedStatus);
        }
        if (selectedSeverity !== 'All') {
            tempIncidents = tempIncidents.filter(incident => incident.severity === selectedSeverity);
        }
        if (searchQuery) {
            const lowercasedQuery = searchQuery.toLowerCase();
            tempIncidents = tempIncidents.filter(incident =>
                Object.values(incident).some(value =>
                    typeof value === 'string' && value.toLowerCase().includes(lowercasedQuery)
                )
            );
        }
        if (startDate) {
            tempIncidents = tempIncidents.filter(incident => new Date(incident.occurredAt) >= new Date(startDate));
        }
        if (endDate) {
            tempIncidents = tempIncidents.filter(incident => {
                const incidentDate = new Date(incident.occurredAt);
                const endDateTime = new Date(endDate);
                endDateTime.setHours(23, 59, 59, 999);
                return incidentDate <= endDateTime;
            });
        }

        setFilteredIncidents(tempIncidents);
    }, [incidents, selectedStatus, selectedSeverity, searchQuery, startDate, endDate]);

    const openIncidentsCount = incidents.filter(incident => incident.status === 'Open').length;
    const highCriticalCount = incidents.filter(incident => incident.severity === 'High' || incident.severity === 'Critical').length;
    const overdueCount = incidents.filter(incident => incident.status === 'Overdue').length;

    return (
        <div className="flex flex-col items-center p-2">
            <div className="w-full">
                {/* Header and Filters Section */}
                <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between p-2 mb-6 border background-color">
                    <div className="flex flex-wrap gap-4 items-center mb-4 md:mb-0">
                        {/* Search Input */}
                        <div>
                            <label className="text-[12px] font-medium text-gray-700 block">Search</label>
                            <input
                                type="text"
                                placeholder="Search all incidents..."
                                className="w-48 retro-input"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)} />
                        </div>
                        {/* Status Filter */}
                        <div>
                            <label className="text-[12px] font-medium text-gray-700 block">Status</label>
                            <select
                                className="w-36 retro-input py-[6px]"
                                value={selectedStatus}
                                onChange={(e) => setSelectedStatus(e.target.value)}>
                                {statuses.map((item) => (<option value={item} key={item}>{item}</option>))}
                            </select>
                        </div>
                        {/* Severity Filter */}
                        <div>
                            <label className="text-[12px] font-medium text-gray-700 block">Severity</label>
                            <select
                                className="w-36 retro-input py-[6px]"
                                value={selectedSeverity}
                                onChange={(e) => setSelectedSeverity(e.target.value)}>
                                {severities.map((item) => (<option value={item} key={item}>{item}</option>))}
                            </select>
                        </div>
                        {/* Date Filters */}
                        <div>
                            <label className="text-[12px] font-medium text-gray-700 block">From</label>
                            <input
                                type="date"
                                className="w-36 retro-input"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)} />
                        </div>
                        <div>
                            <label className="text-[12px] font-medium text-gray-700 block">To</label>
                            <input
                                type="date"
                                className="w-36 retro-input"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)} />
                        </div>
                    </div>
                    <div className="flex flex-row gap-2 items-center mt-4 md:mt-0">
                        <button className="text-[12px] flex flex-row items-center gap-1 py-2 retro-btn" onClick={() => exportToCsv(filteredIncidents)}>
                            <ArrowDownTrayIcon className="h-4 w-4 mr-1" />
                            Export CSV
                        </button>
                        <button className="text-[12px] flex flex-row items-center gap-1 py-2 retro-btn" onClick={resetFilters}>
                            <ArrowPathIcon className="h-4 w-4 mr-1" />
                            Reset
                        </button>
                        <button onClick={() => setShowIncidentNewModal(true)} className="text-[12px] flex flex-row items-center gap-1 py-2 retro-btn">
                            <PlusIcon className="h-4 w-4 mr-1" />
                            New Incident
                        </button>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="flex flex-wrap gap-4 mb-6 w-full">
                    <div className="flex items-center gap-2 p-2 background-color border-t-4 border-t-blue-500">
                        <span className="text-xs font-medium text-gray-500">Open Incidents:</span>
                        <span className="text-sm font-bold text-gray-900">
                            {highCriticalCount}
                        </span>
                    </div>

                    <div className="flex items-center gap-2 p-2 background-color border-t-4 border-t-green-500">
                        <span className="text-xs font-medium text-gray-500">High/Critical:</span>
                        <span className="text-sm font-bold text-gray-900">0</span>
                    </div>

                    <div className="flex items-center gap-2 p-2 background-color border-t-4 border-t-red-500">
                        <span className="text-xs font-medium text-gray-500">Overdue:</span>
                        <span className="text-sm font-bold text-gray-900">
                            {overdueCount}
                        </span>
                    </div>
                </div>
                {/* Main Table Section */}
                <div className="overflow-hidden border">
                    <table className="min-w-full divide-y divide-gray-black">
                        <thead className="table-background-color ">
                            <tr>
                                <th scope="col" className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Occurred</th>
                                <th scope="col" className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider">ID / Title</th>
                                <th scope="col" className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                                <th scope="col" className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Severity</th>
                                <th scope="col" className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                <th scope="col" className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Assigned</th>
                                <th scope="col" className="px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="background-color divide-y divide-gray-black">
                            {filteredIncidents.length > 0 ? (
                                filteredIncidents.map((incident) => (
                                    <tr key={incident.id}>
                                        <td className="px-4 py-4 whitespace-nowrap text-sm font-medium dark-blue-text">
                                            {new Date(incident.occurredAt).toLocaleString()}
                                        </td>
                                        <td className="px-4 py-4">
                                            <p className="font-semibold text-gray-900 text-sm">{incident.title}</p>
                                            <p className="mt-1 text-gray-500 text-xs">ID: {incident.id}</p>
                                        </td>
                                        <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                                            <span className="text-gray-800 lowercase rounded-full px-2 py-1 text-xs">
                                                {incident.category}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4 whitespace-nowrap text-sm font-semibold">
                                            <span className={`px-2 py-1 rounded-[2px] text-xs
                                                ${incident.severity === 'Critical' ? 'bg-red-900 text-white' :
                                                    incident.severity === 'High' ? 'bg-orange-600 text-white' :
                                                        'bg-yellow-700 text-white'}`}>
                                                {incident.severity}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4 whitespace-nowrap text-sm font-semibold">
                                            <span className={`px-2 py-1 rounded-[2px] text-xs
                                                ${incident.status === 'Overdue' ? 'bg-red-900 text-white' :
                                                    incident.status === 'Open' ? 'bg-blue-700 text-white' :
                                                        incident.status === 'Under Review' ? 'bg-yellow-700 text-white' :
                                                            'bg-green-600 text-text'}`}>
                                                {incident.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {incident.assigned}
                                        </td>
                                        <td className="px-4 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                                            <button className="dark-blue-text retro-btn" onClick={() => handleView(incident)}>View</button>
                                            <button className="dark-blue-text retro-btn" onClick={() => handleEdit(incident)}>Edit</button>
                                            {incident.status !== 'Under Review' && incident.status !== 'Resolved' && (
                                                <button className="dark-blue-text retro-btn" onClick={() => handleReview(incident.id)}>Review</button>
                                            )}
                                            {incident.status === 'Under Review' && (
                                                <button className="dark-blue-text retro-btn" onClick={() => handleResolve(incident)}>Resolve</button>
                                            )}
                                            <button className="dark-blue-text retro-btn" onClick={() => handleDelete(incident)}>Delete</button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="px-6 py-4 text-center text-gray-500">
                                        No incidents found matching the selected filters.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <NewIncidentModal showModal={showNewIncidentModal} setShowModal={setShowIncidentNewModal} />
            <ViewIncidentModal showModal={showViewIncidentModal} setShowModal={setShowIncidentViewModal} incidentData={selectedIncident} setIncidentData={setSelectedIncident} />
            <EditIncidentModal showModal={showEditIncidentModal} setShowModal={setShowIncidentEditModal} incidentData={selectedIncident} />
            <ResolveIncidentModal showModal={showResolveIncidentModal} setShowModal={setShowIncidentResolveModal} incidentData={selectedIncident} />
        </div>
    );
};


export const TodaysADLs = ({ selectedDateStr, todayStr,setSelectedDate ,selectedDate}) => {
    const {clientId} = useParams()
    const [tasks, setTasks] = useState([]);

    const onAddTask = (adlResponse) => {
        if (adlResponse && adlResponse.clientADLId && Object.keys(adlResponse).length <= 3) {
            const { clientADLId, status, time } = adlResponse;

            setTasks((prevTasks) =>
                prevTasks.map((task) =>
                    task.clientADLId === clientADLId
                        ? {
                            ...task,
                            status: status || task.status,
                            completionTime: time
                                ? new Date(time).toISOString().split("T")[1].slice(0, 5) 
                                : task.completionTime,
                        }
                        : task
                )
            );
            return;
        }

        const {clientADLId,taskName,category,assistanceLevel,frequency,customTime,startDate,endDate,instructions,clientADLTimesOfDay,client} = adlResponse;

        const timesOfDay = [];
        if (clientADLTimesOfDay?.morning) timesOfDay.push("Morning");
        if (clientADLTimesOfDay?.noon) timesOfDay.push("Noon");
        if (clientADLTimesOfDay?.evening) timesOfDay.push("Evening");
        if (clientADLTimesOfDay?.night) timesOfDay.push("Night");

        if (timesOfDay.length === 0 && customTime) {
            timesOfDay.push("Custom");
        }

        const timesLabel = timesOfDay.join(" / ");
        const label = timesLabel ? `${timesLabel} ${taskName}` : taskName;

        const time = customTime || (timesOfDay.length ? getDefaultTimeFor(timesOfDay[0]) : "");

        const generatedTask = {
            id: clientADLId,     
            type: taskName,
            label,    
            time,
            status: 'pending',
            category: category || (timesOfDay[0] || ""),
            details: assistanceLevel,
            completionTime: '',
            clientId: client?.clientId || null,
            startDate,
            endDate,
            frequency,
            instructions,
            clientADLId,
            clientADLTimesOfDay
        };

        setTasks((prevTasks) => {
            const index = prevTasks.findIndex(task => task.clientADLId === clientADLId);
            if (index !== -1) {
                const updatedTasks = [...prevTasks];
                updatedTasks[index] = { ...updatedTasks[index], ...generatedTask };
                return updatedTasks;
            }
            return [...prevTasks, generatedTask];
        });
    };

    const handleFetchAlds = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem("token");
            const domain = "https://api.clockincare.com";

            //Fetch all ADLs
            const adlResponse = await axios.get(
                `${domain}/SYS/sys?clientId=${clientId}&desc=fetchingADLOfAClient&token=bEec35emIXU%2Bgo%2BcTGLw0i62eA1AleqUUcj%2BxPoTOFLLgCWE%2BteFxkGGixfLdUBTk9bL7sO0d%2FjQx1OTdeX2NcJ3eHJ%2B%2B0%2BVDbrQ05H1F4QFJxRsinEbVPnENbMBRnf9DamQb6R24IWFhKGCrNulB1XUrbzNKaS%2BY9e%2FHCyNcqt%2FgYzFOrs1Mg1vcwZJvb2Aj738IOR%2BXLW9EwqQvI%2Fo2k0bWL8PeIIJ5DiFpF%2F1KOYm4bXIIVGXAe65qBH6PwrRJCrjbHW%2F5NbJ6TL%2BzqccMwLoW7%2FPyMdaNzZRfnBkhyel7DN4c4kIYHHG9QhiC53E5f7eijL%2BPqs2C6JilsjD6kCKQgQMOTJGsXz%2BAfkYjhBeBM6EhDOIpRYnJV7pgvr8WnUd8%2B7R0A4Mm7gNBeVadULPoYN3C6Bj%2BEXtJEsGGunxvRR8tOsOD4%2BKuDollsel74LJdQQi52RBsYb9KaLx%2BHAWRLf2mk6967xcX%2FnAfKBxLMuNf0k3fgYbSBXMR3bhxzwIv0RQV%2FvRI4KMnK82LemGtwiMxsvg7RCBnlySogrLtv5UdIDilX42FMImmaGL`,
                { headers: { Authorization: `Bearer ${token}` } }
            );

            const adlData = adlResponse.data || [];
            if (!Array.isArray(adlData) || adlData.length === 0) {
                console.warn("No ADL data found for client.");
                setTasks([]);
                return;
            }

            const firstClient = adlData[0];
            const adls = firstClient.clientADLs || [];

            //Fetch ADL statuses for today
            const statusResponse = await axios.get(
                `${domain}/SYS/sys?clientId=${clientId}&time=TODAY&desc=gettingClientRecordADLs&token=bUmpMvpbM6Y%2BxRQWaj0SqbRYwArNso%2BbrreTJDaQ2AwZ5O3%2Fv4TNlsGHiPyffS3Ky9WEG0neIgOKslGArrUN42XbENY7WbQ7uLKi3t93JpknXwbO01ovSi%2F0A7hozk02TCJMUXvrzXkuZ8AJ4ZGqi6AmzXdBY4aIaSJv3qJcekH5TGgmkISJOTalwcJ5IMQiyQw9VlDqLnyPZ8JUNnJQxlNvFSgN1BxLOrJvvjZYCEGTuyW5BGUkdCgWVZCxfBLRF9ghSQzkp7ZFKPdgjH%2FuzKmqwNvTK8SyKyeLfzr7Zvv3bBmxdGhQLyTNV6XCZ1q02jGYX2WWknFvt6dzvdzzshYBgT0nNCDiiORApB%2BrdQ06qLY8pBEpSxzWEI8S%2BC9v0huOs0ElQF1lpuACUzwjpy0kHknCwBvvcEBErEPDYjEmIAvgEKw7i4Xm9kSlegMOjgdH86cEXqG6l8zEesmmJJVxwIW17pPfBhckE0mttP8te196KOUuKgY6Wo0OBfqZzlIwGQ%3D%3D`,
                { headers: { Authorization: `Bearer ${token}` } }
            );

            const statusItems = statusResponse.data?.[0]?.clientRecordADLs || [];
            const selectedDateStr = new Date().toISOString().split('T')[0];

            // Merge ADLs with their statuses
            const formattedTasks = adls.map((adl, index) => {
                const {
                    clientADLId,
                    taskName,
                    category,
                    assistanceLevel,
                    frequency,
                    customTime,
                    startDate,
                    endDate,
                    instructions,
                    clientADLTimesOfDay
                } = adl;

                // Build times of day array
                const timesOfDay = [];
                if (clientADLTimesOfDay?.morning) timesOfDay.push("Morning");
                if (clientADLTimesOfDay?.noon) timesOfDay.push("Noon");
                if (clientADLTimesOfDay?.evening) timesOfDay.push("Evening");
                if (clientADLTimesOfDay?.night) timesOfDay.push("Night");
                if (timesOfDay.length === 0 && customTime) timesOfDay.push("Custom");

                const primarySlot = timesOfDay[0] || "Custom";
                const time = customTime || getDefaultTimeFor(primarySlot);
                const label = `${timesOfDay.join(" / ")} ${taskName}`.trim();

                // Find a matching status record by ADL ID and same date
                const matchedStatus = statusItems.find(status => {
                    const statusDate = new Date(status.time).toISOString().split("T")[0];
                    const adlIdMatch = status.clientADL?.clientADLId === clientADLId;
                    return adlIdMatch && statusDate === selectedDateStr;
                });

                // Merge ADL with status
                return {
                    id: clientADLId || `${index + 1}`,
                    type: taskName,
                    label,
                    time,
                    status: matchedStatus?.clientADLStatus || "pending",
                    category: category || primarySlot,
                    details: assistanceLevel,
                    completionTime: matchedStatus?.time ? new Date(matchedStatus.time).toTimeString().slice(0, 5) : "",
                    clientId: firstClient.clientId,
                    startDate,
                    endDate,
                    frequency,
                    instructions,
                    clientADLId,
                    clientADLTimesOfDay,
                    reason: matchedStatus?.notes || "",
                };
            });

            // Remove duplicates
            const uniqueTasks = Array.from(
                new Map(formattedTasks.map(task => [task.clientADLId, task])).values()
            );

            setTasks(uniqueTasks);
            console.log("Final merged ADLs with statuses:", JSON.stringify(uniqueTasks, null, 4));

        } catch (error) {
            console.error("Error fetching ADLs or statuses:", error);
        } finally {
            setLoading(false);
        }
    };

    // Helper: default fallback times
    const getDefaultTimeFor = (timeOfDay) => {
        if (!timeOfDay) return "";
        switch (timeOfDay.toLowerCase()) {
            case "morning": return "08:00";
            case "noon": return "12:00";
            case "evening": return "18:00";
            case "night": return "21:00";
            default: return "";
        }
    };



    useEffect(() => {
        handleFetchAlds();
    }, [clientId]);


    const [showEditTodaysAdls, setShowEditTodaysAdls] = useState(false);
    const [showAddTodaysAdls, setShowAddTodaysAdls] = useState(false);
    const [showRecordTodaysAdls, setShowRecordTodaysAdls] = useState(false);
    const [activity, setActivity] = useState({});
    const [currentTime, setCurrentTime] = useState(new Date());
    const [showCompleted, setShowCompleted] = useState(true);
    const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);

    const [showAlert, setShowAlert] = useState(false);
    const [alertTitle, setAlertTitle] = useState(false);
    const [alertMessage, setAlertMessage] = useState(false);

    const [loading, setLoading] = useState(false);
    const [showSettingsModal, setShowSettingsModal] = useState(false);


    const filteredTasks = tasks
    .filter((t) => {
        const start = new Date(t.startDate);
        const end = new Date(t.endDate);
        const selected = new Date(selectedDateStr);
        return selected >= start && selected <= end;
    })
    .filter((t) => (showCompleted ? true : t.status !== "Done"));


    const groupedByType = filteredTasks.reduce((acc, task) => {
        if (!acc[task.type]) {
            acc[task.type] = [];
        }
        acc[task.type].push(task);
        return acc;
    }, {});

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'Done').length;
    const dueTasks = tasks.filter(t => t.status === 'Missed').length;
    const refusedTasks = tasks.filter(t => t.status === 'Refused').length;
    const pendingTasks = tasks.filter(t => t.status === 'Pending').length;
    const completionPercentage = totalTasks > 0 ? ((completedTasks / totalTasks) * 100).toFixed(0) : 0;

    const handleMarkAllAsDone = () => {
        setTasks(prevTasks =>
            prevTasks.map(task => ({
                ...task,
                status: task.status === 'Missed' ? 'Done' : task.status,
                completionTime: task.status === 'Missed' ? new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }) : task.completionTime
            }))
        );
    };

    const handleRecord = (task) => {
        setActivity(task);
        setShowRecordTodaysAdls(true);
    };

    const handleEdit = (task) => {
        setActivity(task);
        setShowEditTodaysAdls(true);
    };

    const handleAddTask = () => {
        setShowAddTodaysAdls(true);
    };

    const handleStatusChange = (taskId, newStatus) => {
        setTasks(prevTasks =>
            prevTasks.map(task =>
                task.id === taskId
                    ? { ...task, status: newStatus, completionTime: newStatus === 'completed' ? new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }) : '' }
                    : task
            )
        );
    };

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formattedDateTime = currentTime.toLocaleString('en-US', {
        month: 'numeric',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
    });


    const exportToExcel = () => {
        const data = JSON.stringify(tasks, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'adls.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handlePrint = () => {
        const printContent = document.getElementById('adls-table-to-print').outerHTML;
        const originalContent = document.body.innerHTML;
        document.body.innerHTML = printContent;
        window.print();
        document.body.innerHTML = originalContent;
        window.location.reload();
    };

    const [selectTaskId, setSelectTaskId] = useState('');
    const handleDeleteTask = async() => {
        try{
            const response = await axios.delete(
                `https://api.clockincare.com/ClientADL/${selectTaskId}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            if(response){
                setTasks(prevTasks => prevTasks.filter(task => task.id !== selectTaskId));
                setShowAlert(true);
                setShowDeleteConfirmation(false);
                setAlertTitle('Delete Task');
                setAlertMessage('Task was deleted sucessfully!')
            }
        }catch(error){
            setShowAlert(true);
            setShowDeleteConfirmation(false);
            setAlertTitle('Delete Task');
            setAlertMessage('Task was deleted unsucessfull!')
        }
    }

    return (
        <>
            {showDeleteConfirmation &&<ConfirmationModal 
                title='Delete Task'
                message='Are you sure you want to delete the selected task!'
                onClose={() => setShowDeleteConfirmation(false)}
                onSave={handleDeleteTask}/>}
            {showAlert && <ToastModal 
                title={alertTitle}
                message={alertMessage}
                onClose={() => setShowAlert(false)}/>}
            {loading ? <div className='h-[60vh] w-full flex justify-center items-center'>
                    <Loader type="blue"/>
                </div>:
                <div className="p-2 font-sans antialiased bg-gray-100 min-h-screen">
                    <div className="mx-auto space-y-8 ">
                        {/* Top Bar: Date/Time, Scan, Settings, Export, Import */}
                        <div className="flex justify-between items-center p-2 background-color border border-black mb-4">
                            <span className='text-[16px] hidden lg:flex'>ADLS</span>
                            <div className="flex items-center space-x-2">
                                <button className="retro-btn hidden lg:flex items-center space-x-1 py-1 px-3 text-xs">
                                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                    <span>{formattedDateTime}</span>
                                </button>
                                <button className="retro-btn py-1 px-4 text-xs" onClick={() => setShowSettingsModal(true)}>Settings</button>
                                <button className="retro-btn py-1 px-4 text-xs" onClick={exportToExcel}>Export</button>
                                <button className="retro-btn py-1 px-4 text-xs" onClick={handlePrint}>Print</button>
                                <DateFilter selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
                            </div>
                        </div>
                        {/* Summary Cards and Action Buttons */}
                        <div className="flex flex-col md:flex-row justify-between items-center mb-6 space-y-4 md:space-y-0">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 w-full md:w-auto">
                                <div className="bg-white p-2 rounded-none shadow border border-black text-center">
                                    <div className="text-xl font-bold text-blue-600">{completionPercentage}%</div>
                                    <div className="text-xs text-black">Completion</div>
                                </div>
                                <div className="bg-white p-2 rounded-none shadow border border-black text-center">
                                    <div className="text-xl font-bold text-green-600">{completedTasks}</div>
                                    <div className="text-xs text-black">Completed</div>
                                </div>
                                <div className="bg-white p-2 rounded-none shadow border border-black text-center">
                                    <div className="text-xl font-bold text-yellow-600">{dueTasks}</div>
                                    <div className="text-xs text-black">Due This Shift</div>
                                </div>
                                <div className="bg-white p-2 rounded-none shadow border border-black text-center">
                                    <div className="text-xl font-bold text-red-600">{refusedTasks}</div>
                                    <div className="text-xs text-black">Refused</div>
                                </div>

                            </div>
                            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-2 w-full md:w-auto">
                                <button onClick={handleAddTask} className="retro-btn back-color text-white border border-black">
                                    <AddTaskIcon className="mr-2 text-white" /> Add Task
                                </button>
                                <button onClick={handleMarkAllAsDone} className="retro-btn text-white border border-black">
                                    Mark All as Done
                                </button>
                                <div className="flex items-center w-full md:w-auto justify-center">
                                    <input
                                        type="checkbox"
                                        id="showCompleted"
                                        checked={showCompleted}
                                        onChange={(e) => setShowCompleted(e.target.checked)}
                                        className="mr-2 h-4 w-4 text-blue-600 rounded-none" />
                                    <label htmlFor="showCompleted" className="text-black text-sm">Show Completed</label>
                                </div>
                            </div>
                        </div>

                        {/* Conditional rendering for no incidents */}
                        {filteredTasks.length === 0 &&  (
                            <div className="w-full mx-auto p-2 rounded-none shadow border border-black bg-white text-center text-black">
                                No tasks for These date.
                            </div>
                        )}

                        {/* Task Tables - arranged in a 2-column grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id='adls-table-to-print'>
                            {Object.keys(groupedByType).map(type => (
                                <div key={type} className="background-color rounded-none shadow border border-black">
                                    <h3 className="text-lg font-semibold p-2 text-gray-800 mb-4">{type}</h3>
                                    <div className="overflow-x-auto">
                                        <table className="min-w-full divide-y p-2 divide-black">
                                            <thead className="border-t  table-background-color">
                                                <tr>

                                                    <th scope="col" className="px-2 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">Time</th>
                                                    <th scope="col" className="px-2 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">Details</th>
                                                    <th scope="col" className="px-2 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">Status</th>
                                                    <th scope="col" className="relative px-2 py-3">
                                                        <span className="sr-only">Actions</span>
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody className=" divide-y divide-black">
                                                {groupedByType[type].map(task => (
                                                    <tr key={task.id} className={task.status === 'completed' ? 'bg-inherit' : ''}>
                                                        <td className="px-2 py-4 whitespace-nowrap text-sm text-black">{task.time}</td>
                                                        <td className="px-2 py-4 text-sm text-black">
                                                            <div>{task.details}</div>
                                                            {task.status === 'Done' && task.completionTime && (
                                                                <div className="text-xs text-black mt-1">Completed @ {task.completionTime}</div>
                                                            )}
                                                        </td>
                                                        <td className="px-2 py-4 whitespace-nowrap text-sm">
                                                            <span className={`inline-flex px-2 text-xs font-semibold leading-5 rounded-full ${task.status === 'Done' ? 'bg-green-600 text-green-100' :
                                                                task.status === 'Missed' ? 'bg-yellow-600 text-yellow-100' :
                                                                    'bg-red-100 text-red-800'
                                                                }`}>
                                                                {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                                                            </span>
                                                        </td>
                                                        <td className="px-2 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                                            <div className="flex flex-row items-center gap-2">
                                                                <button onClick={() => handleEdit(task)} className="text-nowrap retro-btn text-white border border-black">
                                                                    <PencilIcon className="h-4 w-4 inline-block text-white mr-2" />
                                                                    Edit
                                                                </button>
                                                                <button onClick={() => handleRecord(task)} className="text-nowrap retro-btn back-color text-white border border-black">
                                                                    Record
                                                                </button>
                                                                <button onClick={() => {
                                                                        setShowDeleteConfirmation(true);
                                                                        setSelectTaskId(task.id)
                                                                    }} className="text-nowrap retro-btn bg-red-800 text-white border border-black">
                                                                    Delete
                                                                </button>
                                                                {task.status === 'due' && (
                                                                    <>
                                                                        <button onClick={() => handleStatusChange(task.id, 'completed')} className="text-green-600 hover:text-green-900">
                                                                            <CheckCircleIcon fontSize="small" />
                                                                        </button>
                                                                        <button onClick={() => handleStatusChange(task.id, 'refused')} className="text-red-600 hover:text-red-900">
                                                                            <CancelIcon fontSize="small" />
                                                                        </button>
                                                                    </>
                                                                )}
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Modals */}
                        <EditTodaysPocAdls showModal={showEditTodaysAdls} setShowModal={setShowEditTodaysAdls} activity={activity} onAddTask={onAddTask} />
                        <AddTodaysPocAdls showModal={showAddTodaysAdls} setShowModal={setShowAddTodaysAdls} onAddTask={onAddTask} />
                        <RecordTodaysAdls showModal={showRecordTodaysAdls} setShowModal={setShowRecordTodaysAdls} activity={activity} onAddTask={onAddTask}/>
                        <SettingAdlModal showModal={showSettingsModal} setShowModal={setShowSettingsModal}  />
                    </div>
                </div>}
        </>
    );
};
