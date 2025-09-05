import React, { useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { ToastModal } from '../../../../components/ToastModal';
import { RetroModal } from '../../../../components/RetroModal';

const AddHealthCare = ({ showAddHealthCare, setShowAddHealthCare }) => {
    const [formData, setFormData] = useState({
        date: '',
        chronicConditions: '',
        recentDiagnosis: '',
        prescribedMedications: '',
        vaccinationStatus: '',
        labReports: '',
        doctorRecommendations: '',
        medicalHistoryOverview: '',
    });
    const [errors, setErrors] = useState({});
    const [showPopup, setShowPopup] = useState(false);
    const [popupTitle, setPopupTitle] = useState('');
    const [popupMessage, setPopupMessage] = useState('');
    const { clientId } = useParams();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear the error for the input being changed
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        let isValid = true;
        const newErrors = {};

        if (!formData.date.trim()) {
            newErrors.date = 'Date is required.';
            isValid = false;
        }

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
                clientHealthCareId: null,
                date: formData.date ?? null,
                chronicConditions: formData.chronicConditions ?? null,
                recentDiagnosis: formData.recentDiagnosis ?? null,
                prescribedMedications: formData.prescribedMedications ?? null,
                vaccinationStatus: formData.vaccinationStatus ?? null,
                labReports: formData.labReports ?? null,
                doctorRecommendations: formData.doctorRecommendations ?? null,
                medicalHistoryOverview: formData.medicalHistoryOverview ?? null,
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
                // Clear form on successful submission
                setFormData({
                    date: '',
                    chronicConditions: '',
                    recentDiagnosis: '',
                    prescribedMedications: '',
                    vaccinationStatus: '',
                    labReports: '',
                    doctorRecommendations: '',
                    medicalHistoryOverview: '',
                });
            }
        } catch (error) {
            console.error(error);
            setShowPopup(true);
            setPopupTitle("HealthCare!");
            setPopupMessage("HealthCare record was not added!");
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
            <RetroModal open={showAddHealthCare} onClose={() => setShowAddHealthCare(false)} onSave={handleSave} title="Health Care">
                <form onSubmit={handleSave} className='overflow-x-hidden flex-grow'>
                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-gray-700'>Date <span className='text-red-700'>*</span></span>
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleInputChange}
                            className={`retro-input ${errors.date && 'border-red-500'}`}
                        />
                        {errors.date && <span className='text-red-500 text-xs mt-1'>{errors.date}</span>}
                    </div>

                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-gray-700'>Chronic Conditions</span>
                        <input
                            type="text"
                            name="chronicConditions"
                            value={formData.chronicConditions}
                            onChange={handleInputChange}
                            className='retro-input'/>
                    </div>

                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-gray-700'>Recent Diagnosis</span>
                        <input
                            type="text"
                            name="recentDiagnosis"
                            value={formData.recentDiagnosis}
                            onChange={handleInputChange}
                            className='retro-input'
                        />
                    </div>

                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-gray-700'>Prescribed Medications</span>
                        <input
                            type="text"
                            name="prescribedMedications"
                            value={formData.prescribedMedications}
                            onChange={handleInputChange}
                            className='retro-input'
                        />
                    </div>

                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-gray-700'>Vaccination Status</span>
                        <input
                            type="text"
                            name="vaccinationStatus"
                            value={formData.vaccinationStatus}
                            onChange={handleInputChange}
                            className='retro-input'
                        />
                    </div>

                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-gray-700'>Lab Reports</span>
                        <input
                            type="text"
                            name="labReports"
                            value={formData.labReports}
                            onChange={handleInputChange}
                            className='retro-input'
                        />
                    </div>

                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-gray-700'>Doctor Recommendations</span>
                        <textarea
                            name="doctorRecommendations"
                            value={formData.doctorRecommendations}
                            onChange={handleInputChange}
                            className='retro-input'
                        />
                    </div>

                    <div className='flex flex-col gap-1 p-4'>
                        <span className='text-[12px] text-gray-700'>Medical History Overview</span>
                        <textarea
                            name="medicalHistoryOverview"
                            value={formData.medicalHistoryOverview}
                            onChange={handleInputChange}
                            className='retro-input'
                        />
                    </div>
                </form>
            </RetroModal>
        </>
    );
};

export default AddHealthCare;