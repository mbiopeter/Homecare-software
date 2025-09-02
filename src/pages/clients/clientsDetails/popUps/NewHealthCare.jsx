import React, { useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { ToastModal } from '../../../../components/ToastModal';

const AddHealthCare = ({ showAddHealthCare, setShowAddHealthCare }) => {
    const [date, setDate] = useState('');
    const [chronicConditions, setChronicConditions] = useState('');
    const [recentDiagnosis, setRecentDiagnosis] = useState('');
    const [prescribedMedications, setPrescribedMedications] = useState('');
    const [vaccinationStatus, setVaccinationStatus] = useState('');
    const [labReports, setLabReports] = useState('');
    const [doctorRecommendations, setDoctorRecommendations] = useState('');
    const [medicalHistoryOverview, setMedicalHistoryOverview] = useState('');


    const [showPopup, setShowPopup] = useState(false);
    const [popupTitle, setPopupTitle] = useState('');
    const [popupMessage, setPopupMessage] = useState('');
    const {clientId } = useParams();

    const handleSave = async (e) => {
        e.preventDefault();

        try {
            const payload = {
                clientId:clientId ?? null,
                clientHealthCareId: null,
                date: date ?? null,
                chronicConditions: chronicConditions ?? null,
                recentDiagnosis: recentDiagnosis ?? null,
                prescribedMedications: prescribedMedications ?? null,
                vaccinationStatus: vaccinationStatus ?? null,
                labReports: labReports ?? null,
                doctorRecommendations: doctorRecommendations ?? null,
                medicalHistoryOverview: medicalHistoryOverview ?? null,
                client: null
            };

            console.log('HealthCare Payload:', JSON.stringify(payload, null, 4));

            const response = await axios.post(
                "https://api.clockincare.com/ClientHealthCare",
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
                setPopupTitle("HealthCare!");
                setPopupMessage("HealthCare record was added successfully!");
            }
        } catch (error) {
            console.error(error);
            setShowPopup(true);
            setPopupTitle("HealthCare!");
            setPopupMessage("HealthCare record was not added!");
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
            <div className={`fixed inset-0 bg-[#ffffff09] z-9999 bg-opacity-50 flex justify-end items-start transition-opacity duration-500 ${showAddHealthCare ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                <div className={`h-full bg-white shadow-lg overflow-y-auto flex flex-col transition-all ease-linear duration-300 ${showAddHealthCare ? 'w-full sm:w-1/2 md:w-1/3' : 'w-0'}`}>
                    <div className='w-full flex flex-row gap-2 items-center p-2 bg-[#4D4D4DFF]'>
                        <ClearIcon className='text-white cursor-pointer' onClick={() => setShowAddHealthCare(false)} />
                        <h6 className='text-white text-nowrap'>Add Health Care</h6>
                    </div>

                    <div className='overflow-x-hidden'>

                        <div className='flex flex-col gap-1 p-4'>
                            <span className='text-[12px] text-gray-700'>Date <span className='text-red-700'>*</span></span>
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className='border py-2 text-[14px] text-gray-700 border-gray-200 px-2 rounded outline-none'
                            />
                        </div>

                        <div className='flex flex-col gap-1 p-4'>
                            <span className='text-[12px] text-gray-700'>Chronic Conditions</span>
                            <input
                                type="text"
                                value={chronicConditions}
                                onChange={(e) => setChronicConditions(e.target.value)}
                                className='border py-2 text-[14px] text-gray-700 border-gray-200 px-2 rounded outline-none'
                            />
                        </div>

                        <div className='flex flex-col gap-1 p-4'>
                            <span className='text-[12px] text-gray-700'>Recent Diagnosis</span>
                            <input
                                type="text"
                                value={recentDiagnosis}
                                onChange={(e) => setRecentDiagnosis(e.target.value)}
                                className='border py-2 text-[14px] text-gray-700 border-gray-200 px-2 rounded outline-none'
                            />
                        </div>

                        <div className='flex flex-col gap-1 p-4'>
                            <span className='text-[12px] text-gray-700'>Prescribed Medications</span>
                            <input
                                type="text"
                                value={prescribedMedications}
                                onChange={(e) => setPrescribedMedications(e.target.value)}
                                className='border py-2 text-[14px] text-gray-700 border-gray-200 px-2 rounded outline-none'
                            />
                        </div>

                        <div className='flex flex-col gap-1 p-4'>
                            <span className='text-[12px] text-gray-700'>Vaccination Status</span>
                            <input
                                type="text"
                                value={vaccinationStatus}
                                onChange={(e) => setVaccinationStatus(e.target.value)}
                                className='border py-2 text-[14px] text-gray-700 border-gray-200 px-2 rounded outline-none'
                            />
                        </div>

                        <div className='flex flex-col gap-1 p-4'>
                            <span className='text-[12px] text-gray-700'>Lab Reports</span>
                            <input
                                type="text"
                                value={labReports}
                                onChange={(e) => setLabReports(e.target.value)}
                                className='border py-2 text-[14px] text-gray-700 border-gray-200 px-2 rounded outline-none'
                            />
                        </div>

                        <div className='flex flex-col gap-1 p-4'>
                            <span className='text-[12px] text-gray-700'>Doctor Recommendations</span>
                            <textarea
                                value={doctorRecommendations}
                                onChange={(e) => setDoctorRecommendations(e.target.value)}
                                className='border h-20 resize-none py-2 text-[14px] text-gray-700 border-gray-200 px-2 rounded outline-none'
                            />
                        </div>

                        <div className='flex flex-col gap-1 p-4'>
                            <span className='text-[12px] text-gray-700'>Medical History Overview</span>
                            <textarea
                                value={medicalHistoryOverview}
                                onChange={(e) => setMedicalHistoryOverview(e.target.value)}
                                className='border h-20 resize-none py-2 text-[14px] text-gray-700 border-gray-200 px-2 rounded outline-none'
                            />
                        </div>

                    </div>

                    <div className="w-full p-4 shadow border-t border-t-gray-200 flex items-center justify-between">
                        <button onClick={() => setShowAddHealthCare(false)} className='w-25 p-2 bg-gray-200 hover:bg-gray-100 transition-all ease-linear duration-500 rounded border-2 border-gray-300 text-[13px] text-gray-700 cursor-pointer'>
                            Cancel
                        </button>
                        <button onClick={handleSave} className='w-25 p-2 bg-gray-200 hover:bg-gray-100 transition-all ease-linear duration-500 rounded border-dotted border-2 border-gray-300 text-[13px] text-gray-700 cursor-pointer'>
                            Save
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AddHealthCare;
