import React, { useState } from 'react';
import {
  CalendarMonth as CalendarMonthIcon,
  LocalHospital as LocalHospitalIcon,
  Medication as MedicationIcon,
  Vaccines as VaccinesIcon,
  Description as DescriptionIcon,
  Assignment as AssignmentIcon,
  Info as InfoIcon,
  Search as SearchIcon,
} from '@mui/icons-material';
import AddHealthCare from './clientsDetails/popUps/NewHealthCare';

const Healthcare = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const healthcareData = [
        { id: 1, date: '2025-03-01', chronicConditions: 'Diabetes', recentDiagnosis: 'Hypertension', prescribedMedications: 'Metformin', vaccinationStatus: 'Up to date', labReports: 'Normal', doctorRecommendations: 'Maintain diet', medicalHistoryOverview: 'Stable condition' },
        { id: 2, date: '2025-03-02', chronicConditions: 'Asthma', recentDiagnosis: 'Bronchitis', prescribedMedications: 'Albuterol', vaccinationStatus: 'Needs flu shot', labReports: 'Mild inflammation', doctorRecommendations: 'Use inhaler as needed', medicalHistoryOverview: 'Mild respiratory issues' },
        { id: 3, date: '2025-03-03', chronicConditions: 'Arthritis', recentDiagnosis: 'Osteoarthritis', prescribedMedications: 'Ibuprofen', vaccinationStatus: 'Pending booster', labReports: 'Joint degeneration', doctorRecommendations: 'Physical therapy', medicalHistoryOverview: 'Chronic joint pain' },
        { id: 4, date: '2025-03-04', chronicConditions: 'Heart Disease', recentDiagnosis: 'Arrhythmia', prescribedMedications: 'Beta blockers', vaccinationStatus: 'Up to date', labReports: 'ECG abnormal', doctorRecommendations: 'Regular checkups', medicalHistoryOverview: 'Monitored heart condition' },
        { id: 5, date: '2025-03-05', chronicConditions: 'None', recentDiagnosis: 'Seasonal Allergy', prescribedMedications: 'Antihistamines', vaccinationStatus: 'Needs update', labReports: 'Normal', doctorRecommendations: 'Avoid allergens', medicalHistoryOverview: 'Generally healthy' }
    ];

    const handleFetchClientHealthCare = async (clientId) => {
        try {
            //setIsLoading(true);
            const response = await axios.get(`https://api.clockincare.com/ClientMedication/Size1/ByPath/${clientId}/list?path=Client.clientId`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            //setMedicationsData(response.data);

        } catch (error) {
            console.log(error);
        } finally {
            //setIsLoading(false);
        }
    }

    const filteredData = healthcareData.filter((entry) =>
        Object.values(entry)
        .some((value) =>
            typeof value === 'string' &&
            value.toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    const [showAddHealthCare, setShowAddHealthCare] = useState(false);

    return (
        <div className="px-8 py-4">
            {/* Search Input aligned right */}
            <div className="flex justify-between mb-6">
                <span>Health care</span>
                <div className="flex items-center gap-2 border border-gray-200 rounded-full px-3 py-1 shadow-sm">
                    <SearchIcon className="text-gray-700" fontSize="small" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="text-sm outline-none border-none bg-transparent"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}/>
                    <button
                        onClick={() => setShowAddHealthCare(true)}
                        className="ml-2 px-3 py-1 bg-blue-600 text-white rounded-full text-sm hover:bg-blue-700">
                        + New
                    </button>
                </div>
            </div>

            {/* Card List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4 shadow-md max-h-[62vh] overflow-auto">
                {filteredData.map((entry) => (
                <div key={entry.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition">
                    <div className="space-y-3 text-sm text-gray-700">
                    <div className="flex items-center gap-3">
                        <CalendarMonthIcon className="text-blue-600" />
                        <span className="font-medium">Date:</span>
                        <span>{entry.date}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <InfoIcon className="text-rose-600" />
                        <span className="font-medium">Chronic Conditions:</span>
                        <span>{entry.chronicConditions}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <LocalHospitalIcon className="text-indigo-600" />
                        <span className="font-medium">Recent Diagnosis:</span>
                        <span>{entry.recentDiagnosis}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <MedicationIcon className="text-emerald-600" />
                        <span className="font-medium">Prescribed Meds:</span>
                        <span>{entry.prescribedMedications}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <VaccinesIcon className="text-yellow-600" />
                        <span className="font-medium">Vaccination:</span>
                        <span>{entry.vaccinationStatus}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <DescriptionIcon className="text-purple-600" />
                        <span className="font-medium">Lab Reports:</span>
                        <span>{entry.labReports}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <AssignmentIcon className="text-pink-600" />
                        <span className="font-medium">Recommendations:</span>
                        <span>{entry.doctorRecommendations}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <InfoIcon className="text-cyan-600" />
                        <span className="font-medium">History:</span>
                        <span>{entry.medicalHistoryOverview}</span>
                    </div>
                    </div>
                </div>
                ))}
            </div>

            <AddHealthCare showAddHealthCare={showAddHealthCare} setShowAddHealthCare={setShowAddHealthCare} />

        </div>
    );
};

export default Healthcare;
