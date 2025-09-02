import React, { useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';
import { useParams } from 'react-router-dom';
import { ToastModal } from '../../../../components/ToastModal';
import axios from 'axios';

const AddIncident = ({ showAddIncident, setShowAddIncident }) => {
    const [incidentType, setIncidentType]      = useState('');
    const [date, setDate]                      = useState('');
    const [time, setTime]                      = useState('');
    const [caregiverReport, setCaregiverReport]= useState('');
    const [actionsTaken, setActionsTaken]      = useState('');
    const [followUpRequired, setFollowUpRequired] = useState('');
    const [witnessReports, setWitnessReports]  = useState('');

    const formatDateTime = (date, time) => {
        const d = date && time ? new Date(`${date}T${time}`) : new Date();
        const iso = d.toISOString(); 
        return iso.replace("Z", "") + "146362";
    };

    const [showPopup, setShowPopup] = useState(false);
    const [popupTitle, setPopupTitle] = useState('');
    const [popupMessage, setPopupMessage] = useState('');
    const {clientId } = useParams();

    const handleSave = async (e) => {
        e.preventDefault();

        try {

            const payload = {
                clientId: clientId ?? null,
                visitIncidentId: null,
                type: incidentType ?? null,
                description: null, 
                actionsTaken: actionsTaken ?? null,
                caregiverReport: caregiverReport ?? null,
                followUpRequired: followUpRequired ?? null,
                witnessReport: witnessReports ?? null,
                notes: null,
                dateAndTimeOccurred: formatDateTime(date, time),
                staffNotified: null, 
                location: null, 
                visit: null,
            };

            const response = await axios.post(
                "https://api.clockincare.com/VisitIncident", // addall,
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
            }

        } catch (error) {
            console.error(error);
            setShowPopup(true);
            setPopupTitle("Incident!");
            setPopupMessage("Incident was not added!");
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
            <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showAddIncident ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showAddIncident ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'}`}>
                    
                    {/* Header */}
                    <div className='w-full flex gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                        <ClearIcon className='text-white cursor-pointer' onClick={() => setShowAddIncident(false)} />
                        <h6 className='text-white text-nowrap'>Add Incident</h6>
                    </div>

                    {/* Body */}
                    <div className='overflow-x-hidden'>

                        {/* Incident Type */}
                        <div className='flex flex-col gap-1 p-4'>
                            <span className='text-[12px] text-gray-700'>Incident Type <span className='text-red-700'>*</span></span>
                            <input
                                type="text"
                                value={incidentType}
                                onChange={(e) => setIncidentType(e.target.value)}
                                className='border py-2 text-[14px] text-gray-700 border-gray-200 px-2 rounded outline-none'
                            />
                        </div>

                        {/* Date */}
                        <div className='flex flex-col gap-1 p-4'>
                            <span className='text-[12px] text-gray-700'>Date <span className='text-red-700'>*</span></span>
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className='border py-2 text-[14px] text-gray-700 border-gray-200 px-2 rounded outline-none'
                            />
                        </div>

                        {/* Time */}
                        <div className='flex flex-col gap-1 p-4'>
                            <span className='text-[12px] text-gray-700'>Time <span className='text-red-700'>*</span></span>
                            <input
                                type="time"
                                value={time}
                                onChange={(e) => setTime(e.target.value)}
                                className='border py-2 text-[14px] text-gray-700 border-gray-200 px-2 rounded outline-none'
                            />
                        </div>

                        {/* Caregiver Report */}
                        <div className='flex flex-col gap-1 p-4'>
                            <span className='text-[12px] text-gray-700'>Caregiver Report</span>
                            <textarea
                                value={caregiverReport}
                                onChange={(e) => setCaregiverReport(e.target.value)}
                                className='border h-20 resize-none py-2 text-[14px] text-gray-700 border-gray-200 px-2 rounded outline-none'
                            />
                        </div>

                        {/* Actions Taken */}
                        <div className='flex flex-col gap-1 p-4'>
                            <span className='text-[12px] text-gray-700'>Actions Taken</span>
                            <textarea
                                value={actionsTaken}
                                onChange={(e) => setActionsTaken(e.target.value)}
                                className='border h-20 resize-none py-2 text-[14px] text-gray-700 border-gray-200 px-2 rounded outline-none'
                            />
                        </div>

                        {/* Follow-Up Required */}
                        <div className='flex flex-col gap-1 p-4'>
                            <span className='text-[12px] text-gray-700'>Follow-Up Required</span>
                            <input
                                type="text"
                                value={followUpRequired}
                                onChange={(e) => setFollowUpRequired(e.target.value)}
                                className='border py-2 text-[14px] text-gray-700 border-gray-200 px-2 rounded outline-none'
                            />
                        </div>

                        {/* Witness Reports */}
                        <div className='flex flex-col gap-1 p-4'>
                            <span className='text-[12px] text-gray-700'>Witness Reports</span>
                            <textarea
                                value={witnessReports}
                                onChange={(e) => setWitnessReports(e.target.value)}
                                className='border h-20 resize-none py-2 text-[14px] text-gray-700 border-gray-200 px-2 rounded outline-none'
                            />
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="w-full p-4 shadow border-t border-t-gray-200 flex items-center justify-between">
                        <button
                            onClick={() => setShowAddIncident(false)}
                            className='w-25 p-2 bg-gray-200 hover:bg-gray-100 transition-all ease-linear duration-500 rounded border-2 border-gray-300 text-[13px] text-gray-700 cursor-pointer'>
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            className='w-25 p-2 bg-gray-200 hover:bg-gray-100 transition-all ease-linear duration-500 rounded border-dotted border-2 border-gray-300 text-[13px] text-gray-700 cursor-pointer'>
                            Save
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AddIncident;
