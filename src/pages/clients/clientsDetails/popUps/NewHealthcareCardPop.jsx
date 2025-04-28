import React, { useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';

const NewHealthcareCardPop = ({ onClose, onSave }) => {
    const [formData, setFormData] = useState({
        date: '',
        chronicConditions: '',
        recentDiagnosis: '',
        prescribedMedications: '',
        vaccinationStatus: '',
        labReports: '',
        doctorRecommendations: '',
        medicalHistoryOverview: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-800">Add New Healthcare Record</h2>
                <button 
                    onClick={onClose}
                    className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                    <CloseIcon />
                </button>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="space-y-4">
                    {/* Date */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                    {/* Chronic Conditions */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Chronic Conditions</label>
                        <input
                            type="text"
                            name="chronicConditions"
                            value={formData.chronicConditions}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="e.g., Diabetes, Asthma, None"
                        />
                    </div>

                    {/* Recent Diagnosis */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Recent Diagnosis</label>
                        <input
                            type="text"
                            name="recentDiagnosis"
                            value={formData.recentDiagnosis}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="e.g., Hypertension, Bronchitis"
                        />
                    </div>

                    {/* Prescribed Medications */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Prescribed Medications</label>
                        <input
                            type="text"
                            name="prescribedMedications"
                            value={formData.prescribedMedications}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="e.g., Metformin, Albuterol"
                        />
                    </div>

                    {/* Vaccination Status */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Vaccination Status</label>
                        <select
                            name="vaccinationStatus"
                            value={formData.vaccinationStatus}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="">Select status</option>
                            <option value="Up to date">Up to date</option>
                            <option value="Needs update">Needs update</option>
                            <option value="Pending booster">Pending booster</option>
                            <option value="Needs flu shot">Needs flu shot</option>
                        </select>
                    </div>

                    {/* Lab Reports */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Lab Reports</label>
                        <input
                            type="text"
                            name="labReports"
                            value={formData.labReports}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="e.g., Normal, Abnormal"
                        />
                    </div>

                    {/* Doctor Recommendations */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Doctor Recommendations</label>
                        <textarea
                            name="doctorRecommendations"
                            value={formData.doctorRecommendations}
                            onChange={handleChange}
                            rows="2"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="e.g., Maintain diet, Regular checkups"
                        />
                    </div>

                    {/* Medical History Overview */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Medical History Overview</label>
                        <textarea
                            name="medicalHistoryOverview"
                            value={formData.medicalHistoryOverview}
                            onChange={handleChange}
                            rows="2"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="e.g., Stable condition, Generally healthy"
                        />
                    </div>

                    {/* Form Actions */}
                    <div className="flex justify-end gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 border border-transparent rounded-md text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            Save Record
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default NewHealthcareCardPop;