import React, { useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';
import { useParams } from 'react-router-dom';
import { ToastModal } from '../../../../components/ToastModal';
import axios from 'axios';
import { RetroModal } from '../../../../components/RetroModal';

const AddIncident = ({ showAddIncident, setShowAddIncident }) => {
    const [formData, setFormData] = useState({
        incidentType: '',
        date: '',
        time: '',
        caregiverReport: '',
        actionsTaken: '',
        followUpRequired: '',
        witnessReports: '',
    });

    const [errors, setErrors] = useState({});
    const [showPopup, setShowPopup] = useState(false);
    const [popupTitle, setPopupTitle] = useState('');
    const [popupMessage, setPopupMessage] = useState('');
    const { clientId } = useParams();

    const formInputs = [
        { name: 'incidentType', label: 'Incident Type', required: true, type: 'text' },
        { name: 'date', label: 'Date', required: true, type: 'date' },
        { name: 'time', label: 'Time', required: true, type: 'time' },
        { name: 'caregiverReport', label: 'Caregiver Report', required: false, type: 'textarea' },
        { name: 'actionsTaken', label: 'Actions Taken', required: false, type: 'textarea' },
        { name: 'followUpRequired', label: 'Follow-Up Required', required: false, type: 'text' },
        { name: 'witnessReports', label: 'Witness Reports', required: false, type: 'textarea' },
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear the error for the current input
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const formatDateTime = (date, time) => {
        const d = date && time ? new Date(`${date}T${time}`) : new Date();
        const iso = d.toISOString();
        return iso.replace("Z", "") + "146362"; // Custom format as per original code
    };

    const validateForm = () => {
        const newErrors = {};
        let isValid = true;
        formInputs.forEach(input => {
            if (input.required && !formData[input.name].toString().trim()) {
                newErrors[input.name] = `${input.label} is required.`;
                isValid = false;
            }
        });
        setErrors(newErrors);
        return isValid;
    };

    const handleSave = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {
            const payload = {
                clientId: clientId ?? null,
                visitIncidentId: null,
                type: formData.incidentType ?? null,
                description: null, 
                actionsTaken: formData.actionsTaken ?? null,
                caregiverReport: formData.caregiverReport ?? null,
                followUpRequired: formData.followUpRequired ?? null,
                witnessReport: formData.witnessReports ?? null,
                notes: null, 
                dateAndTimeOccurred: formatDateTime(formData.date, formData.time),
                staffNotified: null, 
                location: null, 
                visit: null, 
            };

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
                setPopupTitle("Incident!");
                setPopupMessage("Incident was added successfully!");
                setShowAddIncident(false);
                // Reset form on successful submission
                setFormData({
                    incidentType: '',
                    date: '',
                    time: '',
                    caregiverReport: '',
                    actionsTaken: '',
                    followUpRequired: '',
                    witnessReports: '',
                });
            }

        } catch (error) {
            console.error(error);
            setShowPopup(true);
            setPopupTitle("Incident!");
            setPopupMessage("Incident was not added!");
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
            <RetroModal open={showAddIncident} onClose={() => setShowAddIncident(false)} onSave={handleSave} title="Incidents">

                    {/* Body */}
                    <form onSubmit={handleSave} className='overflow-x-hidden flex-grow'>
                        {formInputs.map((input) => (
                            <div key={input.name} className='flex flex-col gap-1 p-4'>
                                <span className='text-[12px] text-gray-700'>
                                    {input.label} {input.required && <span className='text-red-700'>*</span>}
                                </span>
                                {input.type === 'textarea' ? (
                                    <textarea
                                        name={input.name}
                                        value={formData[input.name]}
                                        onChange={handleInputChange}
                                        className={`retro-input ${errors[input.name] && 'border-red-500'}`}
                                    />
                                ) : (
                                    <input
                                        type={input.type}
                                        name={input.name}
                                        value={formData[input.name]}
                                        onChange={handleInputChange}
                                        className={`retro-input ${errors[input.name] && 'border-red-500'}`}
                                    />
                                )}
                                {errors[input.name] && <span className='text-red-500 text-xs mt-1'>{errors[input.name]}</span>}
                            </div>
                        ))}
                    </form>

            </RetroModal>
        </>
    );
};

export default AddIncident;